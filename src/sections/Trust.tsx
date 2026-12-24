import { useRef } from 'react';
import { trust } from '../content';
import { useScrollProgress } from '../motion';
import { Intro, vars } from '../ui';

const last = trust.length - 1;

/** Terms sit on a drum that turns with the scroll and rests on each one, like a picker wheel. */
export function Trust() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, {
    mode: 'pin',
    onChange: (p) => {
      const at = Math.min(p * last, last - 0.0001);
      const base = Math.floor(at);
      const turn = Math.min(1, Math.max(0, (at - base - 0.22) / 0.56));
      ref.current!.style.setProperty('--pos', (base + turn * turn * (3 - 2 * turn)).toFixed(4));
    },
  });
  return (
    <section className="trust" ref={ref} aria-labelledby="trust-title">
      <div className="trust-pin">
        <Intro id="trust-title" title="Trust, built in">Visitors believe what they can check. So does Google.</Intro>
        <dl>
          {trust.map((t, i) => (
            <div key={t.term} style={vars({ '--i': i })}><dt>{t.term}</dt><dd>{t.text}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
