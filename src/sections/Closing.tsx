import { useRef, useState, type FormEvent } from 'react';
import { faqs, links } from '../content';
import { useScrollProgress } from '../motion';
import { Mark } from '../ui';

export function Questions() {
  return (
    <section className="faq" id="questions" aria-labelledby="faq-title">
      <h2 id="faq-title">Common questions</h2>
      <div>{faqs.map((f) => (
        <details key={f.q} name="faq"><summary>{f.q}<i aria-hidden="true" /></summary><p>{f.a}</p></details>
      ))}</div>
    </section>
  );
}

export function Start() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { mode: 'enter', span: 0.95 });
  return (
    <section className="start" ref={ref} aria-labelledby="start-title">
      <div className="start-bubble">
        <div className="start-copy">
          <h2 id="start-title">Start collecting today</h2>
          <p>Free to start. No card needed.</p>
          <a className="btn light" href={links.signup}>Start free</a>
        </div>
      </div>
      <svg className="start-tail" viewBox="0 0 60 60" aria-hidden="true"><path d="M0 0h60c-4 26-18 46-44 60C22 40 16 18 0 0Z" /></svg>
    </section>
  );
}

export function Contact() {
  const [status, setStatus] = useState<{ state: 'idle' | 'sending' | 'sent' | 'error'; text: string }>({ state: 'idle', text: '' });
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: 'sending', text: '' });
    try {
      const res = await fetch(links.contactApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: new FormData(form).get('email'), contact: '', message: 'Please get in touch about Testimonial Studio (sent from the home page).' }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ state: 'sent', text: 'Thank you. We will write to you soon.' });
    } catch {
      setStatus({ state: 'error', text: 'Could not send. Please try again.' });
    }
  };
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Questions before you start? <span>Leave your email and we will write back.</span></h2>
      <form onSubmit={send}>
        <label className="sr" htmlFor="email">Your email</label>
        <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@yourbusiness.com" />
        <button className="btn" type="submit" disabled={status.state === 'sending'}>{status.state === 'sending' ? 'Sending…' : 'Send'}</button>
      </form>
      <p role="status" className={status.state}>{status.text || 'A person reads every message and replies by email.'}</p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <p className="brand"><Mark size={28} />Testimonial Studio by BDA Technologies</p>
      <nav aria-label="Footer">
        <a href={links.pricing}>Pricing</a><a href={links.widget}>Widget</a><a href={links.privacy}>Privacy</a><a href={links.terms}>Terms</a><a href={links.login}>Sign in</a>
      </nav>
      <p>© 2026</p>
    </footer>
  );
}
