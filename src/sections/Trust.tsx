import { useRef } from 'react';
import { trust } from '../content';
import { useScrollProgress } from '../motion';
import { Intro } from '../ui';

/** A measuring tape pulled out by the scroll, with one promise printed on each length of it. */
export function Trust() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { mode: 'pin' });
  return (
    <section className="trust" ref={ref} aria-labelledby="trust-title">
      <div className="trust-pin">
        <Intro id="trust-title" title="Trust, built in">Visitors believe what they can check. So does Google.</Intro>
        <div className="reel-out">
          <dl>{trust.map((t) => <div key={t.term}><dt>{t.term}</dt><dd>{t.text}</dd></div>)}</dl>
          <svg className="case" viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="58" /><g><circle cx="100" cy="100" r="66" /><path d="M100 44v112M44 100h112" /><circle className="hub" cx="100" cy="100" r="22" /></g></svg>
        </div>
      </div>
    </section>
  );
}
