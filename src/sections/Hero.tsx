import { Fragment } from 'react';
import { examples, links } from '../content';
import { Initials, Stars, vars } from '../ui';

const TITLE = 'Customer reviews on your website'.split(' ');

/** Plain HTML on purpose: entry-client.tsx adds the pointer tilt, so the first screen never waits for React. */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">{TITLE.map((w, i) => <Fragment key={w}>{i > 0 && ' '}<span className="word"><span style={vars({ '--i': i })}>{w}</span></span></Fragment>)}</h1>
        <p className="lead">Send your customers a link on WhatsApp. They write a few kind words. You approve them, and they appear on your website. No coding.</p>
        <div className="actions">
          <a className="btn" href={links.signup}>Start free</a>
          <a className="btn quiet" href="#pricing">See prices</a>
        </div>
        <p className="fine"><span>Free plan with no card needed ·</span> <span>Pro ₹1,499 a month ·</span> <span>Pay by UPI or card</span></p>
      </div>

      {/* A shop's website with reviews landing on it. Decorative: the same reviews are readable further down. */}
      <div className="scene" aria-hidden="true">
        <div className="scene-tilt">
          <div className="shop">
            <div className="window-bar"><i /><i /><i /></div>
            <div className="shop-top">
              <img src="/img/sweets-800.avif" srcSet="/img/sweets-480.avif 480w, /img/sweets-800.avif 800w" sizes="(min-width: 900px) 50vw, 100vw" width={1024} height={768} alt="" fetchPriority="high" />
              <p>Sharma Sweets</p><p>Since 1978 · Pune</p>
            </div>
            <p className="shop-title">What our customers say</p>
            <div className="slots"><i /><i /><i /></div>
          </div>
          {examples.map((e, i) => (
            <div key={e.name} className={`lands l${i}`} style={vars({ '--i': i })}>
              <Stars />
              <p className="lands-quote">{e.quote}</p>
              <div><Initials>{e.initials}</Initials><p><b>{e.name}</b><br />{e.title}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
