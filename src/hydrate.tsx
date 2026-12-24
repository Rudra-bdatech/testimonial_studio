import { hydrateRoot } from 'react-dom/client';
import { islands } from './islands';

/** Hydrates each section shortly before it scrolls into view, one per idle slot so no single task is long. */
export function hydrateIslands() {
  const queue: HTMLElement[] = [];
  let busy = false;
  const next = () => {
    const el = queue.shift();
    busy = !!el;
    if (!el) return;
    const Section = islands[el.dataset.island!];
    hydrateRoot(el, <Section />);
    setTimeout(next, 30);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      queue.push(e.target as HTMLElement);
    }
    if (!busy) next();
  }, { rootMargin: '70% 0px' });
  document.querySelectorAll('[data-island]').forEach((el) => io.observe(el));
}
