import { useRef } from 'react';
import { links, planRows, plans } from '../content';
import { useScrollProgress } from '../motion';
import { Intro, vars } from '../ui';

/** Price whose digits roll into place like a cash register. */
function Price({ value }: { value: string }) {
  return (
    <span className="price">
      <span className="sr">{value}</span>
      <span className="reels" aria-hidden="true">
        {[...value].map((c, i) => /\d/.test(c)
          ? <span key={i} className="reel" style={vars({ '--d': c, '--i': i })}><b>{c}</b><i>{'0123456789'.split('').map((n) => <span key={n}>{n}</span>)}</i></span>
          : <span key={i}>{c}</span>)}
      </span>
    </span>
  );
}

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, {
    mode: 'enter', span: 0.6,
    // Timed, not scroll-linked: a visitor who stops mid-scroll must never read a wrong price.
    onChange: (p) => { if (p > 0.25) ref.current!.classList.add('rung'); },
  });
  return (
    <section className="pricing" id="pricing" aria-labelledby="pricing-title">
      <Intro id="pricing-title" className="split" title="Simple pricing">Start free. Upgrade only if you want to remove our small badge or need more.</Intro>
      <div className="sheet" ref={ref}>
        {/* Phones and tablets show one plan at a time. Plain radios and CSS, so it works before React loads. */}
        <fieldset className="plan-tabs">
          <legend className="sr">Plan</legend>
          {plans.map((p, i) => <label key={p.name}><input type="radio" name="plan" value={i} defaultChecked={i === 1} /><span>{p.name}</span></label>)}
        </fieldset>
        <div className="heads">
          {plans.map((p, i) => (
            <div key={p.name} className={`head c${i}${i === 1 ? ' pro' : ''}`}>
              <h3>{p.name}</h3>
              <p><Price value={p.price} /> <span className="cadence">{p.cadence}</span></p>
              <a className="btn" href={p.href}>{p.cta}</a>
            </div>
          ))}
        </div>
        <table>
          <thead><tr><th scope="col">What you get</th>{plans.map((p, i) => <th scope="col" key={p.name} className={i === 1 ? 'pro' : ''}>{p.name}</th>)}</tr></thead>
          <tbody>
            {planRows.map((r, j) => (
              <tr key={r}><th scope="row">{r}</th>{plans.map((p, i) => <td key={p.name} className={`c${i}${i === 1 ? ' pro' : ''}`}>{p.values[j]}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="under">Pay by UPI or card through Razorpay. Cancel any time. <a href={links.pricing}>Full pricing details</a></p>
    </section>
  );
}
