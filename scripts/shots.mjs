// Visual check: contact sheets of the page at key scroll positions. node scripts/shots.mjs <outDir>
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { Launcher } from 'chrome-launcher';
import { mkdir } from 'node:fs/promises';

const out = process.argv[2] ?? '.lighthouse/shots';
const url = process.env.URL ?? 'http://localhost:4174/';
await mkdir(out, { recursive: true });
// [name, selector, 'pin' progress | 'at' offset of element top in viewports]
const stops = [
  ['hero', '#root', 'at', 0], ['try-in', '.demo', 'nav', 0.45], ['try', '.demo', 'nav', 0], ['widget', '.widget', 'nav', 0],
  ['how-0', '.how-track', 'pin', 0.08], ['how-1', '.how-track', 'pin', 0.52], ['how-2', '.how-track', 'pin', 0.95],
  ['shops-0', '.shops', 'pin', 0], ['shops-1', '.shops', 'pin', 0.68], ['shops-2', '.shops', 'pin', 0.97], ['trust', '.trust', 'pin', 0.4],
  ['inbox-in', '.inbox', 'nav', 0.4], ['inbox', '.inbox', 'nav', 0], ['letter', '.letter', 'nav', 0], ['pricing', '.pricing', 'nav', 0], ['faq', '.faq', 'nav', 0],
  ['start', '.start', 'nav', 0], ['contact', '.contact', 'nav', 0.2],
];
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });
// Two tabs per device, each taking half the stops, all running at once.
const run = async (label, width, height, cols, thumb, n) => {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width, height, isMobile: width < 700, hasTouch: width < 700 });
  page.on('pageerror', (e) => console.log(label, 'PAGE ERROR', e.message));
  page.on('console', (m) => ['error', 'warn'].includes(m.type()) && console.log(label, m.type(), m.text()));
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: process.env.THEME ?? 'light' }]);
  await page.goto(url, { waitUntil: 'networkidle0' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) console.log(label, 'horizontal overflow', overflow);
  const tiles = [];
  for (const [name, sel, mode, v] of stops.slice(n * 9, n * 9 + 9)) {
    await page.evaluate((s, m, n) => {
      const r = document.querySelector(s).getBoundingClientRect();
      scrollTo({ top: r.top + scrollY + (m === 'pin' ? n * (r.height - innerHeight) : -n * innerHeight - (m === 'nav' ? 64 : 0)), behavior: 'instant' });
    }, sel, mode, v);
    await new Promise((r) => setTimeout(r, 1500));
    const buf = await page.screenshot();
    await sharp(buf).toFile(`${out}/${label}-${name}.png`);
    tiles.push(await sharp(buf).resize({ width: thumb }).toBuffer());
  }
  const h = Math.round((thumb * height) / width);
  await sharp({ create: { width: cols * (thumb + 8), height: Math.ceil(tiles.length / cols) * (h + 8), channels: 3, background: '#f0f' } })
    .composite(tiles.map((input, i) => ({ input, left: (i % cols) * (thumb + 8), top: Math.floor(i / cols) * (h + 8) }))).png().toFile(`${out}/sheet-${label}-${n}.png`);
};
await Promise.all([0, 1].flatMap((n) => [run('desktop', 1536, 730, 3, 640, n), run('mobile', 390, 720, 5, 320, n)]));
await browser.close();
