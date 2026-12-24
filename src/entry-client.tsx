import './styles.css';

document.documentElement.classList.add('js');

// The hero scene leans towards the pointer. Its cards sit nearer than the page, so they shift more.
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  addEventListener('pointermove', (e) => {
    const scene = (e.target as Element).closest?.('.hero')?.querySelector<HTMLElement>('.scene');
    scene?.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3));
    scene?.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3));
  }, { passive: true });
}

if (import.meta.env.DEV) {
  const [{ createRoot }, { App }] = await Promise.all([import('react-dom/client'), import('./App')]);
  createRoot(document.getElementById('root')!).render(<App />);
} else {
  const idle = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 60));
  // The first screen needs neither React nor the layout of what is below it. React is prefetched (see prerender.mjs) and both start at the first sign of use,
  // or at once if a section that needs it is already on screen.
  const wakeOnUse = () => {
    const signs = ['scroll', 'pointermove', 'pointerdown', 'touchstart', 'keydown'];
    const seen = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && wake(), { rootMargin: '-2px' });
    const wake = () => {
      signs.forEach((s) => removeEventListener(s, wake));
      seen.disconnect();
      idle(release);
    };
    signs.forEach((s) => addEventListener(s, wake, { passive: true }));
    document.querySelectorAll('[data-island]').forEach((el) => seen.observe(el));
  };
  const waiting = [...document.querySelectorAll<HTMLElement>('[data-island], .faq')];
  const release = () => {
    const el = waiting.shift();
    if (!el) return void import('./hydrate').then((m) => m.hydrateIslands());
    el.classList.add('released');
    idle(release);
  };
  const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (target) {
    // Arriving on a deep link: settle the full layout first so the jump lands exactly.
    waiting.splice(0).forEach((el) => el.classList.add('released'));
    target.scrollIntoView({ behavior: 'instant' });
  }
  wakeOnUse();
}
