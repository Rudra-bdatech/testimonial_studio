import { useRef, useState } from 'react';
import { steps } from '../content';
import { scrollToProgress, useScrollProgress } from '../motion';
import { Initials, Intro, Stars } from '../ui';

const QUOTE = 'Your laddoos were the best thing at our wedding. Every guest asked where they came from.';
const REST = [0.12, 0.52, 0.92]; // progress at which each step is fully settled
const stepAt = (p: number) => (p < 0.32 ? 0 : p < 0.72 ? 1 : 2);

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [approved, setApproved] = useState(false);
  useScrollProgress(ref, {
    mode: 'pin',
    still: (p) => REST[stepAt(p)],
    onChange: (p) => {
      setStep(stepAt(p));
      if (p > 0.68) setApproved(true);
      else if (p < 0.4) setApproved(false);
    },
  });
  const go = (i: number) => ref.current && scrollToProgress(ref.current, REST[i]);

  return (
    <section className="how" id="how-it-works" aria-labelledby="how-title">
      <div className="how-track" ref={ref}>
        <div className="how-pin">
          <div className="how-left">
          <Intro id="how-title" title="How it works">Three steps. If you can send a WhatsApp message, you can do this.</Intro>
          <ol className="how-steps">
            {steps.map((s, i) => (
              <li key={s.title} className={i === step ? 'on' : ''} aria-current={i === step ? 'step' : undefined}>
                <p className="how-term">{s.title}</p>
                <p className="how-text">{s.text}</p>
              </li>
            ))}
          </ol>
          </div>

          <div className="how-stage">
            <div className="chat">
              <div className="chat-bar"><Initials>P</Initials><span>Priya Deshpande</span></div>
              <span className="chat-day">Today</span>
              <div className="chat-out">
                <p>Namaste Priya ji, thank you for your order! Could you write a few words about us? It takes one minute:</p>
                <p className="chat-link">testimonials.bdatech.in/submit/sharma-sweets</p>
                <span className="chat-time">11:02</span>
              </div>
            </div>

            <div className="site">
              <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
              <div className="site-top"><img src="/img/sweets-480.avif" width={480} height={360} alt="" loading="lazy" decoding="async" /><p>Sharma Sweets</p><p>Since 1978 · Pune</p></div>
              <p className="site-title">What our customers say</p>
            </div>

            <div className="ghost g2" /><div className="ghost g1" />
            {/* One testimonial, travelling from chat to inbox to website */}
            <div className="traveller">
              <div className="t-chat" inert={step !== 0}>
                <p>Done! Your laddoos were the best thing at our wedding.</p><span className="chat-time">11:09</span>
              </div>
              <div className="t-inbox" inert={step !== 1}>
                <header><Initials>P</Initials><div><p className="t-name">Priya Deshpande</p><p className="t-sub">Bride, Pune</p></div>
                  <span className={`chip${approved ? ' ok' : ''}`}>{approved ? 'Approved' : 'New'}</span></header>
                <Stars label="5 out of 5 stars" />
                <p className="t-quote">“{QUOTE}”</p>
                <div className="t-actions">
                  <button type="button" onClick={() => { setApproved(true); setTimeout(() => go(2), 350); }}>Approve</button>
                  <span>Archive</span>
                </div>
              </div>
              <div className="t-site" inert={step !== 2}>
                <Stars /><p className="t-quote">{QUOTE}</p>
                <p className="t-name">Priya Deshpande</p><p className="t-sub">Bride, Pune (example)</p>
              </div>
            </div>
            <p className={`try-approve${step === 1 && !approved ? ' on' : ''}`} aria-hidden={step !== 1}>Try it: press Approve.</p>
          </div>

          <p className="how-count">Example: Sharma Sweets, step {step + 1} of 3</p>
        </div>
      </div>
    </section>
  );
}
