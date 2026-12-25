import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { backgrounds, colours, designs, examples } from '../content';
import { useAutoplay } from '../autoplay';
import { prefersStill, useScrollProgress } from '../motion';
import { Initials, Intro, Stars, vars } from '../ui';

/** What the demonstration presses, in order. It ends where it began, so it can loop. */
const TOUR = ['Happy customers', 'Maroon', 'One quote', 'Dark', 'Moving strip', 'Green', 'Rating badge', 'Classic', 'White', 'Grid of cards', 'Modern', 'Blue', 'Light grey'];

type Example = (typeof examples)[number];

function Card({ e, i, morph = true }: { e: Example; i: number; morph?: boolean }) {
  return (
    <article className="w-card" data-m={morph ? i : undefined}>
      <header><Initials>{e.initials}</Initials><div><p className="w-name">{e.name}</p><p className="w-sub">{e.title}</p></div></header>
      <p className="w-row"><Stars /><span className="w-tag">Review</span></p>
      <p className="w-quote">{e.quote}</p>
    </article>
  );
}
const Faces = () => <div className="w-faces">{examples.map((e, i) => <span key={e.name} data-m={i}><Initials>{e.initials}</Initials></span>)}</div>;

function Preview({ design }: { design: (typeof designs)[number]['id'] }) {
  if (design === 'single') {
    const e = examples[0];
    return (
      <article className="w-single" data-m={0}>
        <Stars /><p className="w-big">{e.quote}</p>
        <p className="w-name">{e.name}</p><p className="w-sub">{e.title}</p>
      </article>
    );
  }
  if (design === 'marquee') {
    return (
      <div className="w-marquee"><div>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="w-lane" aria-hidden={copy > 0}>{examples.map((e, i) => <Card key={e.name} e={e} i={i} morph={copy === 0} />)}</div>
        ))}
      </div></div>
    );
  }
  if (design === 'badge') return <div className="w-badge"><Faces /><div><Stars /><p>5.0 from 3 reviews</p></div></div>;
  if (design === 'stack') return <div className="w-stack"><Faces /><p>Loved by 3 happy customers</p></div>;
  return <div className="w-grid">{examples.map((e, i) => <Card key={e.name} e={e} i={i} />)}</div>;
}

export function Widget() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { mode: 'enter', span: 0.92 });
  const dock = useRef<HTMLDivElement>(null);
  const hand = useRef<SVGSVGElement>(null);
  useAutoplay(ref, dock, hand, TOUR);
  const [design, setDesign] = useState<(typeof designs)[number]['id']>('grid');
  const [colour, setColour] = useState(colours[0]);
  const [bg, setBg] = useState(backgrounds[1]);
  const [classic, setClassic] = useState(false);

  // Each testimonial keeps its identity, so cards visibly turn into faces, a strip or one big quote.
  const change = (next: typeof design) => {
    if (next === design) return;
    if (!document.startViewTransition || prefersStill()) return setDesign(next);
    const root = document.documentElement;
    root.classList.add('morphing');
    const morph = document.startViewTransition(() => flushSync(() => setDesign(next)));
    morph.ready.catch(() => {}); // skipped when the tab is hidden or another change starts first
    morph.finished.finally(() => root.classList.remove('morphing'));
  };

  return (
    <section className="widget" ref={ref} aria-labelledby="widget-title">
      <Intro id="widget-title" className="split" title="See it on your website">Pick a design and your colours. Change anything later, and your website updates by itself.</Intro>
      <div className="window-3d">
        <div className={`window${classic ? ' classic' : ''}`} style={vars({
          '--w-bg': bg.bg, '--w-card': bg.card, '--w-text': bg.text, '--w-sub': bg.sub,
          '--w-accent': bg.id === 'dark' ? colour.onDark : colour.value,
          '--w-on-accent': bg.id === 'dark' ? '#0f172a' : '#ffffff',
        })}>
          <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
          <div className="window-page" key={design}><Preview design={design} /></div>
        </div>
      </div>
      <div className="dock" ref={dock}>
        <div role="group" aria-label="Design" className="dock-group wide"><p>Design</p><div>
          {designs.map((d) => <button key={d.id} type="button" aria-pressed={design === d.id} onClick={() => change(d.id)}>{d.label}</button>)}
        </div></div>
        <div role="group" aria-label="Colour" className="dock-group"><p>Colour</p><div>
          {colours.map((c) => <button key={c.label} type="button" className="swatch" aria-label={c.label} title={c.label} aria-pressed={colour === c} style={vars({ '--c': c.value })} onClick={() => setColour(c)} />)}
        </div></div>
        <div role="group" aria-label="Background" className="dock-group"><p>Background</p><div>
          {backgrounds.map((b) => <button key={b.id} type="button" aria-pressed={bg === b} onClick={() => setBg(b)}>{b.label}</button>)}
        </div></div>
        <div role="group" aria-label="Letters" className="dock-group"><p>Letters</p><div>
          <button type="button" aria-pressed={!classic} onClick={() => setClassic(false)}>Modern</button>
          <button type="button" className="serif" aria-pressed={classic} onClick={() => setClassic(true)}>Classic</button>
        </div></div>
        <svg ref={hand} className="hand" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.4Z" /></svg>
      </div>
      <p className="under">These are example testimonials. Yours appear here once you approve them.</p>
      <p className="under strong">Works with WordPress, Wix, Shopify, Webflow and any website that lets you add HTML.</p>
    </section>
  );
}
