import { Fragment } from 'react';
import { Tool, type ToolName } from '../art';
import { examples, links } from '../content';
import { Initials, Stars, vars } from '../ui';

const TITLE = 'Customer reviews on your website'.split(' ');
/** The tool each example customer was served with: a haircut, a clinic visit, a fitting. */
const TOOLS: ToolName[] = ['scissors', 'stethoscope', 'tape'];

/** Plain HTML and CSS on purpose, so the first screen never waits for React. */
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
      <div className="wall">
        <i className="rail" aria-hidden="true" />
        {examples.map((e, i) => (
          <article key={e.name} className={`hang h${i}`} style={vars({ '--i': i })}>
            <div className="sway">
              <i className="cord" aria-hidden="true" />
              <Tool name={TOOLS[i]} />
              <div className="tag">
                <Stars />
                <p className="tag-quote">{e.quote}</p>
                <div className="tag-by"><Initials>{e.initials}</Initials><p><b>{e.name}</b><br />{e.title}</p></div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
