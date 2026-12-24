// Scrolls the page like a visitor on a phone, half a screen at a time. Usage: node scripts/flow.mjs outDir [WxH]
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const [out = '.shots', size = '390x844'] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
await mkdir(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });
const page = await browser.newPage();
await page.setViewport({ width, height, isMobile: true, hasTouch: true });
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: process.env.THEME ?? 'light' }]);
await page.goto(process.env.URL ?? 'http://localhost:4174/', { waitUntil: 'networkidle0' });
const shots = [], W = 300, H = Math.round((height * W) / width);
for (let y = 0, end = false; !end; y += Math.round(height * 0.6)) {
  end = await page.evaluate((t) => { scrollTo({ top: t, behavior: 'instant' }); return scrollY + innerHeight >= document.documentElement.scrollHeight - 2; }, y);
  await new Promise((r) => setTimeout(r, 1100));
  shots.push(await sharp(await page.screenshot()).resize(W).toBuffer());
}
for (let k = 0; k * 8 < shots.length; k++) {
  await sharp({ create: { width: 8 * (W + 8), height: H, channels: 3, background: '#f0f' } })
    .composite(shots.slice(k * 8, k * 8 + 8).map((input, i) => ({ input, left: i * (W + 8), top: 0 }))).png().toFile(`${out}/flow-${k}.png`);
}
console.log(`${shots.length} stops`);
await browser.close();
