// Audits the served build (npm run build && npm run preview first).
// Runs one at a time on purpose: parallel audits compete for CPU and skew the performance score.
import lighthouse, { desktopConfig } from 'lighthouse';
import { launch } from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';

const dark = process.env.THEME === 'dark';
const url = process.env.URL ?? 'http://localhost:4174/';
await mkdir('.lighthouse', { recursive: true });
const chrome = await launch({ chromeFlags: ['--headless=new', `--blink-settings=preferredColorScheme=${dark ? 0 : 1}`] });
const plan = [...Array(Number(process.env.RUNS ?? 3)).fill(['mobile']), ['desktop', desktopConfig]];
for (const [name, config] of plan) {
  const { lhr, report } = await lighthouse(url, { port: chrome.port, output: 'html' }, config);
  await writeFile(`.lighthouse/${dark ? 'dark' : 'light'}-${name}.html`, report);
  console.log(dark ? 'dark ' : 'light', name, Object.values(lhr.categories).map((c) => `${c.title} ${c.score === null ? 'n/a' : Math.round(c.score * 100)}`).join(' | '));
  console.log('  ', ['first-contentful-paint', 'largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index'].map((k) => `${k} ${lhr.audits[k].displayValue}`).join(' | '));
  const bad = Object.values(lhr.categories).flatMap((c) => c.auditRefs).map((r) => lhr.audits[r.id]).filter((a) => a.score !== null && a.score < 0.9);
  for (const a of new Set(bad)) console.log('   -', a.id, a.score, a.displayValue ?? '', (a.details?.items ?? []).slice(0, 4).map((i) => i.node?.snippet ?? i.url ?? i.description ?? '').join(' ; ').slice(0, 400));
}
try { chrome.kill(); } catch { /* Windows can hold the temp profile briefly */ }
