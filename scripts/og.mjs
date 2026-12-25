// Redraws public/og.jpg, the picture shown when the link is shared. Needs `npm run preview`; build again afterwards.
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
await page.goto(process.env.URL ?? 'http://localhost:4174/', { waitUntil: 'networkidle0' });
await page.addStyleTag({ content: '.nav-end, .nav nav, .actions, .fine { display: none !important; }' });
await new Promise((r) => setTimeout(r, 3000));
await page.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 86 });
await browser.close();
