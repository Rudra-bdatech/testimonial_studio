import { useRef } from 'react';
import { photos } from '../content';
import { scrollToProgress, useScrollProgress } from '../motion';
import { Intro } from '../ui';

const SHOWN_AT = [0, 0.5, 0.95]; // progress at which each photo has fully arrived

export function Shops() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { mode: 'pin' });
  // Tabbing to a credit link brings its photo on screen.
  const reveal = (i: number) => {
    if (ref.current && ref.current.offsetHeight > innerHeight * 2) scrollToProgress(ref.current, SHOWN_AT[i]);
  };
  return (
    <section className="shops" ref={ref} aria-labelledby="shops-title">
      <div className="shops-pin">
        <div className="shops-intro">
          <Intro id="shops-title" title="Made for shops and local businesses">If your customers already praise you at the counter or on WhatsApp, this is for you. Your form works in English, Hindi, Marathi and Tamil.</Intro>
          <p className="aside">Photos show the kind of businesses we build for. They are not our customers.</p>
        </div>
        {photos.map((p, i) => (
          <figure key={p.name} className={`shot s${i}`}>
            <div className="shot-img">
              <img src={`/img/${p.name}-800.avif`} srcSet={p.widths.map((w) => `/img/${p.name}-${w}.avif ${w}w`).join(', ')}
                sizes="(min-width: 900px) 62vw, 92vw" width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
            </div>
            <figcaption><span>{p.caption}</span><a href={p.href} onFocus={(e) => e.currentTarget.matches(':focus-visible') && reveal(i)}>Photo: {p.credit}</a></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
