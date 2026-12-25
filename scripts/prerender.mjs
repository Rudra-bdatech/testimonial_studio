// Turns the client build into one static, fully rendered page with its CSS inlined.
import { readFile, writeFile, rm, readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const { render, faqSchema } = await import(pathToFileURL('.ssr/entry-server.js').href);
let html = await readFile('dist/index.html', 'utf8');
const css = (await readdir('dist/assets')).find((f) => f.endsWith('.css'));
let styles = await readFile(`dist/assets/${css}`, 'utf8');
// Fonts go inline (32 KB in total): text paints once in its final face, with no swap or second layout.
for (const font of ['anek', 'anek-inr']) {
  const data = (await readFile(`dist/fonts/${font}.woff2`)).toString('base64');
  styles = styles.replace(new RegExp(`url\\("?/fonts/${font}\\.woff2"?\\)`), () => `url(data:font/woff2;base64,${data})`);
}
if (styles.includes('/fonts/')) throw new Error('A font was not inlined');
html = html.replace(/<link rel="preload"[^>]*as="font"[^>]*>\s*/, '');
html = html
  .replace(/<link rel="stylesheet"[^>]*>/, // Asking for the font here starts decoding before the body is laid out, so layout happens once.
    () => `<style>${styles}</style><script>document.fonts.load('400 1em Anek'),document.fonts.load('400 1em Anek','₹')</script>`)
  .replace('<!--faq-->', () => `<script type="application/ld+json">${faqSchema()}</script>`)
  .replace('<!--app-->', () => render());
// React downloads at the lowest priority and runs only once the visitor starts using the page.
const hydrate = (await readdir('dist/assets')).find((f) => f.startsWith('hydrate-'));
if (!hydrate) throw new Error('Hydration chunk not found');
html = html.replace('</head>', () => `<link rel="prefetch" as="script" crossorigin href="/assets/${hydrate}"></head>`);
// Link previews (WhatsApp and others) need the address this copy is really served from.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (site) html = html.replace(/((?:og:url|og:image|twitter:image)" content="https:\/\/)testimonials\.bdatech\.in/g, (_, start) => start + site);
if (html.includes('<!--app-->') || html.includes('rel="stylesheet"')) throw new Error('Prerender failed');
await writeFile('dist/index.html', html);
await Promise.all([rm(`dist/assets/${css}`), rm('.ssr', { recursive: true })]);
console.log(`Prerendered dist/index.html (${(html.length / 1024).toFixed(0)} KB)`);
