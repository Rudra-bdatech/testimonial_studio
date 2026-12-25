import { useRef, useState } from 'react';
import { steps } from '../content';
import { scrollToProgress, useScrollProgress } from '../motion';
import { Initials, Intro, Stars } from '../ui';

const QUOTE = 'Your team was the best thing at our wedding. Every guest asked where they came from.';
const REST = [0.08, 0.5, 0.92]; // progress at which each step is fully settled
const stepAt = (p: number) => (p < 0.29 ? 0 : p < 0.71 ? 1 : 2);

/** Three full-screen sheets, one per step, that slide over each other with the scroll. */
export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [approved, setApproved] = useState(false);
  useScrollProgress(ref, {
    mode: 'pin',
    still: (p) => REST[stepAt(p)],
    onChange: (p) => {
      setStep(stepAt(p));
      if (p > 0.6) setApproved(true);
      else if (p < 0.3) setApproved(false);
    },
  });
  const approve = () => {
    setApproved(true);
    setTimeout(() => ref.current && scrollToProgress(ref.current, REST[2]), 1100);
  };

  const art = [
    <div className="chat">
      <div className="chat-bar"><Initials>P</Initials><span>Priya Deshpande</span></div>
      <span className="chat-day">Today</span>
      <div className="chat-out">
        <p>Namaste Priya ji, thank you for your booking! Could you write a few words about us? It takes one minute:</p>
        <p className="chat-link">testimonials.bdatech.in/submit/sharma-events</p>
        <span className="chat-time">11:02</span>
      </div>
      <div className="chat-in"><p>Done! Your team was the best thing at our wedding.</p><span className="chat-time">11:09</span></div>
    </div>,
    <div className="slip">
      <header><Initials>P</Initials><div><p className="t-name">Priya Deshpande</p><p className="t-sub">Bride, Pune</p></div>
        <span className={`chip${approved ? ' ok' : ''}`}>{approved ? 'Approved' : 'New'}</span></header>
      <Stars label="5 out of 5 stars" />
      <p className="t-quote">“{QUOTE}”</p>
      <div className="t-actions"><button type="button" onClick={approve}>Approve</button><span>Archive</span></div>
      <p className={`try-approve${approved ? '' : ' on'}`} aria-hidden={approved}>Try it: press Approve.</p>
      <i className={`stamp${approved ? ' down' : ''}`} aria-hidden="true">Approved</i>
    </div>,
    <div className="site">
      <div className="window-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="site-top"><p>Sharma Events</p><p>Since 1978 · Pune</p></div>
      <div className="site-body">
        <p className="site-title">What our customers say</p>
        <Stars /><p className="t-quote">{QUOTE}</p>
        <p className="t-name">Priya Deshpande</p><p className="t-sub">Bride, Pune (example)</p>
      </div>
    </div>,
  ];

  return (
    <section className="how" id="how-it-works" aria-labelledby="how-title">
      <div className="how-track" ref={ref}>
        <div className="how-pin">
          <Intro id="how-title" title="How it works">Three steps. If you can send a WhatsApp message, you can do this.</Intro>
          <ol className="panels">
            {steps.map((s, i) => (
              <li key={s.title} className={`panel n${i}`} aria-current={i === step ? 'step' : undefined}>
                <div className="step-text"><p className="how-term">{s.title}</p><p className="how-text">{s.text}</p></div>
                <div className="step-art" inert={i !== step}>{art[i]}</div>
              </li>
            ))}
          </ol>
          <p className="how-count">Example: Sharma Events, step {step + 1} of 3</p>
        </div>
      </div>
    </section>
  );
}
