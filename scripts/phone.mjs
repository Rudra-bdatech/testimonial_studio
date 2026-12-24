// Phone and tablet contact sheets with touch emulation. Usage: node scripts/phone.mjs outDir [WxH ...]
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const [out = '.shots', ...sizes] = process.argv.slice(2);
await mkdir(out, { recursive: true });
const stops = [
  ['.hero', 0], ['.demo', 0], ['.widget', 0], ['.how-track', 0.05, 1], ['.how-track', 0.5, 1], ['.how-track', 0.97, 1],
  ['.shops', 0, 1], ['.shops', 0.5, 1], ['.shops', 0.97, 1], ['.trust', 0.02, 1], ['.trust', 0.6, 1],
  ['.inbox', 0], ['.letter', 0], ['.pricing', 0], ['.faq', 0], ['.start', 0], ['.contact', 0],
];
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });
await Promise.all((sizes.length ? sizes : ['390x664', '360x740', '768x1024']).map(async (size) => {
  const [width, height] = size.split('x').map(Number);
  const page = await (await browser.createBrowserContext()).newPage();
  await page.setViewport({ width, height, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: process.env.THEME ?? 'light' }]);
  await page.goto(process.env.URL ?? 'http://localhost:4174/', { waitUntil: 'networkidle0' });
  const shots = [];
  for (const [selector, at, pin] of stops) {
    await page.$eval(selector, (e, n, p) => scrollTo({ top: e.getBoundingClientRect().top + scrollY + (p ? n * (e.offsetHeight - innerHeight) : -64), behavior: 'instant' }), at, pin);
    await new Promise((r) => setTimeout(r, 1700));
    shots.push(await page.screenshot());
  }
  const cols = 6, gap = 12;
  for (let part = 0; part * cols < shots.length; part++) {
    const row = shots.slice(part * cols, (part + 1) * cols);
    await sharp({ create: { width: cols * (width + gap), height, channels: 3, background: '#f0f' } })
      .composite(row.map((input, i) => ({ input, left: i * (width + gap), top: 0 }))).png().toFile(`${out}/${size}-${part}.png`);
  }
}));
await browser.close();
