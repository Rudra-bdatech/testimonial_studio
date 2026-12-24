import { useEffect, type RefObject } from 'react';
import { prefersStill } from './motion';

/**
 * Demonstrates a group of controls: a drawn pointer travels to each named button and presses it.
 * Runs only while `stage` is on screen, waits while the visitor scrolls or moves over the controls,
 * and stops for good once they press or focus a control themselves.
 */
export function useAutoplay(stage: RefObject<HTMLElement | null>, controls: RefObject<HTMLElement | null>, pointer: RefObject<Element | null>, tour: string[]) {
  useEffect(() => {
    const box = controls.current, hand = pointer.current as HTMLElement | SVGElement | null;
    if (!box || !hand || !stage.current || prefersStill()) return;
    let visible = false, over = false, holdUntil = 0, step = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const events = new AbortController();
    const pause = (ms: number) => new Promise<void>((r) => { timer = setTimeout(r, ms); });
    const hold = (ms: number) => () => { holdUntil = Math.max(holdUntil, performance.now() + ms); };
    const stop = () => {
      over = true;
      clearTimeout(timer);
      hand.classList.remove('on', 'press');
      seen.disconnect();
      events.abort();
    };
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; hand.classList.toggle('on', visible); }, { threshold: 0.6 });
    seen.observe(stage.current);
    const on = { passive: true, signal: events.signal } as const;
    addEventListener('scroll', hold(500), on);
    addEventListener('pointerdown', hold(1500), on);
    box.addEventListener('pointermove', (e) => e.pointerType === 'mouse' && hold(2500)(), on);
    box.addEventListener('pointerdown', stop, on);
    box.addEventListener('focusin', stop, on);

    const ready = async () => {
      while (!over && (!visible || document.hidden || performance.now() < holdUntil)) await pause(200);
      return !over;
    };
    const run = async () => {
      await pause(900);
      while (await ready()) {
        const name = tour[step];
        const button = [...box.querySelectorAll('button')].find((b) => (b.ariaLabel ?? b.textContent) === name);
        if (!button) return;
        // On phones a row of options scrolls sideways: bring the button into its row first.
        const row = button.parentElement!;
        if (row.scrollWidth > row.clientWidth) {
          row.scrollTo({ left: button.offsetLeft - row.offsetLeft - (row.clientWidth - button.offsetWidth) / 2, behavior: 'smooth' });
          await pause(350);
        }
        const a = box.getBoundingClientRect(), b = button.getBoundingClientRect();
        hand.style.transform = `translate(${b.left - a.left + b.width * 0.62}px, ${b.top - a.top + b.height * 0.55}px)`;
        await pause(720);
        if (!(await ready())) return;
        hand.classList.add('press');
        await pause(130);
        if (over) return;
        button.click();
        await pause(160);
        hand.classList.remove('press');
        step = (step + 1) % tour.length;
        await pause(1150);
      }
    };
    void run();
    return stop;
  }, [stage, controls, pointer, tour]);
}
