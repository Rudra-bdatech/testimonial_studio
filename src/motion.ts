import { useEffect, type RefObject } from 'react';

/**
 * Tiny scroll engine. Each tracked element gets a smoothed 0..1 `--p` custom
 * property; CSS turns that into movement. One shared rAF loop, idle at rest.
 *
 * pin   0 when the element's top reaches the viewport top, 1 when its bottom reaches the viewport bottom
 * enter 0 when its top is at the viewport bottom, 1 when its top has travelled `span` viewports
 */
interface Options {
  mode: 'pin' | 'enter';
  span?: number;
  /** Positions to jump between when the visitor prefers reduced motion. Default: finished state. */
  still?: (p: number) => number;
  onChange?: (p: number) => void;
}
interface Track extends Options { el: HTMLElement; top: number; height: number; cur: number }

const tracks = new Set<Track>();
let frame = 0;
let observer: ResizeObserver | undefined;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function measure() {
  for (const t of tracks) {
    const r = t.el.getBoundingClientRect();
    t.top = r.top + scrollY;
    t.height = r.height;
  }
  wake();
}
function tick() {
  frame = 0;
  const vh = innerHeight;
  const y = scrollY;
  const still = prefersStill();
  let moving = false;
  for (const t of tracks) {
    let goal = t.mode === 'pin'
      ? clamp((y - t.top) / Math.max(1, t.height - vh))
      : clamp((y + vh - t.top) / (vh * (t.span ?? 1)));
    if (still) goal = t.still ? t.still(goal) : 1;
    if (goal === t.cur) continue;
    const next = t.cur < 0 || still || Math.abs(goal - t.cur) < 0.0006 ? goal : t.cur + (goal - t.cur) * 0.16;
    if (next !== goal) moving = true;
    t.cur = next;
    t.el.style.setProperty('--p', next.toFixed(4));
    t.onChange?.(next);
  }
  if (moving) wake();
}
function wake() { frame ||= requestAnimationFrame(tick); }

export function useScrollProgress(ref: RefObject<HTMLElement | null>, options: Options) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const t: Track = { ...options, el, top: 0, height: 0, cur: -1 };
    tracks.add(t);
    if (!observer) {
      observer = new ResizeObserver(measure); // fires once on observe, then on any page height change
      observer.observe(document.body);
      addEventListener('scroll', wake, { passive: true });
      addEventListener('resize', measure);
    } else measure();
    return () => { tracks.delete(t); };
    // Options are static per call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

/** Scrolls so that a pinned section sits at progress `p`. */
export function scrollToProgress(el: HTMLElement, p: number) {
  const top = el.getBoundingClientRect().top + scrollY;
  scrollTo({ top: top + p * (el.offsetHeight - innerHeight), behavior: prefersStill() ? 'auto' : 'smooth' });
}
