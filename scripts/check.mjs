// Behaviour checks against the served build. The contact API is stubbed; nothing leaves the machine.
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const url = process.env.URL ?? 'http://localhost:4174/';
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });
let failed = 0;
const ok = (name, pass, info = '') => { if (!pass) failed++; console.log(pass ? 'ok  ' : 'FAIL', name, info); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const open = async (path = '', { width = 1440, height = 900, still = false } = {}) => {
  const page = await (await browser.createBrowserContext()).newPage();
  await page.setViewport({ width, height, isMobile: width < 700 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: still ? 'reduce' : 'no-preference' }]);
  page.on('pageerror', (e) => ok('no page errors', false, e.message));
  page.on('console', (m) => m.type() === 'error' && !page.expectError && ok('no console errors', false, m.text()));
  await page.goto(url + path, { waitUntil: 'networkidle0' });
  await wait(700);
  return page;
};
const text = (p, s) => p.$eval(s, (e) => e.innerText);
const awake = (p, s) => p.waitForFunction((q) => { const el = document.querySelector(q); return !el.closest('[data-island]') || Object.keys(el).some((k) => k.startsWith('__reactFiber')); }, { timeout: 15000 }, s);
const to = async (p, s, block = 'center') => { await p.$eval(s, (e, b) => e.scrollIntoView({ behavior: 'instant', block: b }), block); await awake(p, s); await wait(900); };
const press = (p, s, label) => p.$$eval(s, (els, l) => els.find((e) => e.innerText.trim() === l || e.ariaLabel === l).click(), label);

const suites = {
  async hero() {
    const p = await open();
    const fetched = [];
    p.on('request', (r) => r.url().includes('/hydrate-') && fetched.push(r.url()));
    await p.reload({ waitUntil: 'networkidle0' });
    ok('React waits for the visitor', !(await p.$eval('#business', (e) => Object.keys(e).some((k) => k.startsWith('__react')))) && fetched.length === 1, `requests ${fetched.length}`);
    await wait(2500);
    ok('the first screen shows a review for each tool', (await p.$$eval('.hang', (els) => els.filter((e) => e.querySelector('.tool') && e.querySelector('.tag').offsetHeight).length)) === 3);
    await to(p, '#business');
    await p.click('#business', { count: 3 }); await p.type('#business', 'Rao Physiotherapy');
    ok('business name is painted on the van', (await text(p, '.van-name')) === 'Rao Physiotherapy' && (await p.$eval('.van-name', (e) => e.scrollWidth <= e.clientWidth + 1)));
    ok('business name flows into form', (await text(p, '.form-shop')) === 'Rao Physiotherapy' && (await text(p, '.consent')).includes('Rao Physiotherapy'), await text(p, '.form-shop'));
    for (const [l, t] of [['hi', 'आपका अनुभव'], ['mr', 'तुमचा अनुभव'], ['ta', 'உங்கள் கருத்து'], ['en', 'Your testimonial']]) {
      await p.click(`.langs label[lang=${l}] span`);
      ok(`language ${l}`, (await text(p, '.form-title')) === t);
    }
    await press(p, '.rate button', '3 stars');
    ok('rating', (await p.$$eval('.rate .on', (e) => e.length)) === 3);
    await p.$eval('.form-submit', (e) => e.click()); await wait(100);
    ok('submit animates', (await p.$('.form-submit.sent')) !== null);
  },
  async widget() {
    const p = await open(); await to(p, '.window');
    const state = () => p.$$eval('.dock [aria-pressed=true]', (e) => e.map((b) => b.ariaLabel ?? b.innerText).join());
    const start = await state(); const states = new Set([start]);
    for (let i = 0; i < 12; i++) { await wait(500); states.add(await state()); }
    ok('designs play by themselves', states.size >= 3 && (await p.$('.hand.on')) !== null, `${states.size} looks in 6s`);
    const spot = await p.$eval('.dock button.serif', (e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await p.mouse.click(...spot); await wait(700); const chosen = await state();
    ok('a click is honoured mid-demo', chosen.includes('Classic'), chosen);
    await wait(6000);
    ok('a click takes over for good', (await state()) === chosen && (await p.$('.hand.on')) === null);
    const still = await open('', { still: true }); await to(still, '.window'); await wait(3500);
    ok('no autoplay with reduced motion', (await still.$eval('.dock [aria-pressed=true]', (e) => e.innerText)) === 'Grid of cards' && (await still.$('.hand.on')) === null);
    for (const [d, s] of [['One quote', '.w-single'], ['Moving strip', '.w-marquee'], ['Rating badge', '.w-badge'], ['Happy customers', '.w-stack'], ['Grid of cards', '.w-grid']]) {
      await press(p, '.dock button', d); await wait(60); ok(`design ${d}`, (await p.$(s)) !== null);
    }
    await press(p, '.dock button', 'Dark'); await press(p, '.dock button', 'Classic'); await press(p, '.dock button', 'Maroon'); await wait(800);
    ok('dark + classic', (await p.$eval('.window.classic', (e) => getComputedStyle(e).backgroundColor)) === 'rgb(15, 23, 42)');
  },
  async how() {
    const p = await open();
    await p.$eval('.how-track', (e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY + 0.5 * (e.offsetHeight - innerHeight), behavior: 'instant' }));
    await awake(p, '.how-track'); await wait(1500);
    ok('step 2 active', (await text(p, '.how-count')).includes('step 2 of 3'));
    await p.click('.t-actions button'); await wait(100);
    ok('approve marks card', (await text(p, '.chip')) === 'Approved' && (await p.$('.stamp.down')) !== null);
    await wait(3600);
    ok('approve travels to website', (await text(p, '.how-count')).includes('step 3 of 3'));
  },
  async anchors() {
    const p = await open();
    for (const id of ['pricing', 'questions', 'how-it-works']) {
      await p.$eval(`.nav a[href="#${id}"]`, (a) => a.click()); await wait(2600);
      const top = await p.$eval(`#${id}`, (e) => Math.round(e.getBoundingClientRect().top));
      ok(`nav to #${id}`, Math.abs(top - 64) < 6, `top ${top}`);
    }
    const d = await open('#pricing'); await wait(900);
    const top = await d.$eval('#pricing', (e) => Math.round(e.getBoundingClientRect().top));
    ok('deep link #pricing', Math.abs(top - 64) < 6, `top ${top}`);
  },
  async closing() {
    const p = await open();
    await to(p, '.faq'); await p.click('.faq summary'); await wait(700);
    ok('faq opens', await p.$eval('.faq details p', (e) => e.getBoundingClientRect().height > 20));
    let body; let status = 200;
    await p.setRequestInterception(true);
    p.on('request', (r) => {
      if (!r.url().includes('/api/public/contact')) return r.continue();
      const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' };
      if (r.method() === 'OPTIONS') return r.respond({ status: 204, headers });
      body = r.postData(); r.respond({ status, headers, contentType: 'application/json', body: '{}' });
    });
    await to(p, '#email'); await p.type('#email', 'test@example.com'); await p.keyboard.press('Enter'); await wait(500);
    ok('contact sends', body?.includes('test@example.com') && (await text(p, '.contact [role=status]')).startsWith('Thank you'));
    status = 500; p.expectError = true;
    await p.type('#email', 'test@example.com'); await p.keyboard.press('Enter'); await wait(500);
    ok('contact failure is shown', (await text(p, '.contact [role=status]')).startsWith('Could not send'));
  },
  async theme() {
    const p = await open();
    const bg = () => p.$eval('body', (e) => getComputedStyle(e).backgroundColor);
    ok('follows system light', (await bg()) === 'rgb(255, 255, 255)');
    await p.click('[data-theme-toggle]'); await wait(900);
    ok('toggle to dark', (await bg()) === 'rgb(10, 18, 48)' && (await p.$eval('[data-theme-toggle]', (e) => e.ariaPressed)) === 'true');
    await p.reload({ waitUntil: 'networkidle0' });
    ok('choice is remembered', (await bg()) === 'rgb(10, 18, 48)');
    const s = await (await browser.createBrowserContext()).newPage();
    await s.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await s.goto(url, { waitUntil: 'networkidle0' });
    ok('follows system dark', (await s.evaluate(() => document.documentElement.dataset.theme)) === 'dark');
  },
  async prices() {
    for (const width of [1440, 390]) {
      const p = await open('', { width });
      await to(p, '.heads', 'end'); await wait(2600);
      // Narrow screens show one plan at a time: look at each in turn.
      if (width < 900) for (const v of [0, 1, 2]) {
        await p.$eval(`.plan-tabs [value="${v}"]`, (e) => e.click()); await wait(1900);
        const seen = await p.evaluate(() => [...document.querySelectorAll('.head')].filter((h) => h.offsetHeight).map((h) => ({
          want: h.querySelector('.sr').textContent, name: h.querySelector('h3').textContent, cells: [...document.querySelectorAll('.sheet td')].filter((t) => t.offsetHeight).length,
          got: [...h.querySelector('.reels').children].map((c) => { const i = c.querySelector('i'); return i ? Math.round((-new DOMMatrix(getComputedStyle(i).transform).f / i.offsetHeight) * 100) / 10 : c.textContent; }).join(''),
        })));
        ok(`plan ${v + 1} shows alone with its price at ${width}`, seen.length === 1 && seen[0].want === seen[0].got && seen[0].cells === 7, JSON.stringify(seen));
      }
      if (width < 900) continue;
      // What the eye sees: the digit each reel has actually stopped on.
      const shown = await p.$$eval('.price', (els) => els.map((el) => [el.querySelector('.sr').textContent, [...el.querySelector('.reels').children].map((c) => {
        const strip = c.querySelector('i');
        return strip ? Math.round((-new DOMMatrix(getComputedStyle(strip).transform).f / strip.offsetHeight) * 100) / 10 : c.textContent;
      }).join('')]));
      ok(`prices land exactly at ${width}`, shown.length === 3 && shown.every(([want, got]) => want === got), JSON.stringify(shown));
    }
  },
  async oneScreen() {
    // One tab, resized: opening a tab per size starves the machine.
    const p = await open();
    const total = () => p.evaluate(() => document.documentElement.scrollHeight);
    const reserved = await total();
    await p.mouse.move(300, 300); await p.waitForFunction(() => [...document.querySelectorAll('[data-island], .faq')].every((e) => e.classList.contains('released')));
    await wait(500);
    ok('reserved heights match the real ones', Math.abs((await total()) - reserved) < 200, `${reserved} vs ${await total()}`);
    for (const [width, height] of [[1366, 650], [1536, 730], [1440, 900], [1920, 1000], [1024, 700], [390, 720], [360, 660]]) {
      await p.setViewport({ width, height });
      await wait(500);
      const over = await p.evaluate((vh) => {
        const out = [];
        for (const s of document.querySelectorAll('.hero, .demo, .widget, .services, .inbox, .letter, .pricing, .faq, .start'))
          if (s.offsetHeight > vh - 63) out.push(`${s.className} +${Math.round(s.offsetHeight - vh + 64)}`);
        // Pinned scenes: their content must fit inside the pinned screen.
        for (const [pin, ...parts] of [['.n0', '.step-text', '.chat'], ['.n1', '.step-text', '.slip'], ['.n2', '.step-text', '.site'], ['.trust-pin', '.intro', 'dd']]) {
          if (getComputedStyle(document.querySelector(pin)).position === 'static') continue;
          // Each step is measured where the visitor reads it: slid fully in.
          const at = { '.n0': 0.08, '.n1': 0.5, '.n2': 0.92 }[pin];
          if (at) document.querySelector('.how-track').style.setProperty('--p', at);
          const box = document.querySelector(pin).getBoundingClientRect();
          for (const part of parts) {
            const r = document.querySelector(`${pin} ${part}`).getBoundingClientRect();
            if (r.bottom > box.bottom + 1 || r.top < box.top - 1) out.push(`${pin} ${part}`);
          }
        }
        const head = document.querySelector('.how .intro').getBoundingClientRect(), first = document.querySelector('.n0 .step-text').getBoundingClientRect();
        if (first.top < head.bottom) out.push(`how heading over step text ${Math.round(head.bottom - first.top)}`);
        return out;
      }, height);
      ok(`every section fits ${width}x${height}`, !over.length, over.join(', '));
    }
  },
  async photos() {
    const p = await open(); await to(p, '.services', 'start');
    for (const [width, height] of [[1366, 650], [1920, 910], [1024, 700], [768, 1024], [390, 720], [360, 660]]) {
      await p.setViewport({ width, height }); await wait(300);
      const bad = [];
      for (const i of [0, 1, 2]) {
        await p.evaluate((n) => { const s = document.querySelector('.services'); scrollTo({ top: s.getBoundingClientRect().top + scrollY - 64, behavior: 'instant' }); const f = document.querySelector(`.s${n}`); f.parentElement.scrollTo({ left: f.offsetLeft - 20, behavior: 'instant' }); }, i);
        await wait(1100);
        const why = await p.evaluate((n) => {
          const img = document.querySelector(`.s${n} img`), r = img.getBoundingClientRect(), c = document.querySelector(`.s${n} figcaption`).getBoundingClientRect();
          const shape = Math.abs(r.width / r.height - img.getAttribute('width') / img.getAttribute('height')) > 0.02;
          return [shape && 'cropped', (r.top < 64 || r.left < 0 || r.right > innerWidth || r.bottom > innerHeight) && 'cut off', c.bottom > innerHeight && 'caption cut', c.top < r.bottom && 'caption on photo'].filter(Boolean).join('+');
        }, i);
        if (why) bad.push(`photo ${i + 1}: ${why}`);
      }
      ok(`photos are shown whole at ${width}x${height}`, !bad.length, bad.join(', '));
    }
  },
  async phones() {
    for (const [width, height] of [[320, 568], [360, 740], [390, 664], [430, 932], [768, 1024], [844, 390]]) {
      const p = await open('', { width, height }); await p.mouse.move(5, 200); await p.mouse.move(9, 220); await to(p, '.demo', 'start'); await wait(700);
      const bad = await p.evaluate(() => {
        const out = [], text = (e) => e.innerText.trim().slice(0, 24), pad = 12;
        if (document.querySelector('.nav .btn').offsetHeight > 50) out.push('nav button wraps');
        // Words must stay inside the page margins; sideways-scrolling rows and drawings are exempt.
        for (const e of document.querySelectorAll('h1, h2, p, label, button, summary, td, th, .btn')) {
          if (e.closest('[aria-hidden=true], .w-grid, .w-marquee, .notes, .step-art, .window, .exploded, .shot, .wall, .road, .trust, .sr, .skip') || !e.offsetHeight || !text(e)) continue;
          const words = document.createRange(); words.selectNodeContents(e);
          const r = e.matches('button, .btn') ? e.getBoundingClientRect() : words.getBoundingClientRect();
          if (r.left < pad - 1 || r.right > innerWidth - pad + 1) out.push(`"${text(e)}" ${Math.round(r.left)}-${Math.round(r.right)}`);
          if (parseFloat(getComputedStyle(e).fontSize) * (e.currentCSSZoom ?? 1) < 11 && text(e)) out.push(`tiny "${text(e)}"`);
        }
        // Labels never touch the options beside them.
        for (const g of document.querySelectorAll('.dock-group')) {
          const range = document.createRange(); range.selectNodeContents(g.querySelector('p'));
          if (range.getBoundingClientRect().right > g.querySelector('button').getBoundingClientRect().left) out.push(`label overlap ${text(g.querySelector('p'))}`);
        }
        return out;
      });
      ok(`phone layout is clean at ${width}x${height}`, !bad.length, bad.slice(0, 6).join(', '));
      await p.close();
    }
  },
  async devices() {
    for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [1024, 700], [1920, 1080]]) {
      const p = await open('', { width, height });
      ok(`no sideways scroll at ${width}`, (await p.evaluate(() => { scrollTo(500, 0); return scrollX; })) === 0);
      await p.close();
    }
    const p = await open('', { still: true }); await to(p, '.inbox-grid');
    ok('reduced motion: inbox card is flat', (await p.$eval('.inbox-grid', (e) => e.style.getPropertyValue('--p'))) === '1.0000');
  },
};
// Four at a time: more than that starves the page of CPU and times animations wrongly.
const queue = Object.entries(suites);
const worker = async () => { for (let s; (s = queue.shift());) await s[1]().catch((e) => ok(s[0], false, e.message)); };
await Promise.all([1, 2, 3, 4].map(worker));
await browser.close();
console.log(failed ? `${failed} failed` : 'All passed');
process.exitCode = failed ? 1 : 0;
