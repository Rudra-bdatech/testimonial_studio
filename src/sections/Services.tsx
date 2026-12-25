import { useRef } from 'react';
import { Tool, toolNames } from '../art';
import { photos } from '../content';
import { useScrollProgress } from '../motion';

/** A belt of trade tools rolls past with the scroll. The photos keep their own shape and are never cropped. */
export function Services() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { mode: 'enter', span: 1.9, still: () => 0.5 });
  return (
    <section className="services" ref={ref} aria-labelledby="services-title">
      <div className="belt" aria-hidden="true"><div>{[...toolNames, ...toolNames].map((n, i) => <Tool key={i} name={n} />)}</div></div>
      <div className="services-body">
        <div className="services-copy">
          <h2 id="services-title">Made for service and local businesses</h2>
          <p>If your customers already praise you at the counter or on WhatsApp, this is for you. Your form works in English, Hindi, Marathi and Tamil.</p>
          <p className="aside">Photos show the kind of businesses we build for. They are not our customers.</p>
        </div>
        <div className="shots">
          {photos.map((p, i) => (
            <figure key={p.name} className={`shot s${i}`} style={{ flexGrow: p.w / p.h }}>
              <img src={`/img/${p.name}-800.avif`} srcSet={p.widths.map((w) => `/img/${p.name}-${w}.avif ${w}w`).join(', ')}
                sizes="(min-width: 641px) 24vw, 70vw" width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" />
              <figcaption><span>{p.caption}</span><a href={p.href}>Photo: {p.credit}</a></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
