import { links } from './content';
import { islands } from './islands';
import { Footer, Questions } from './sections/Closing';
import { Hero } from './sections/Hero';
import { Mark } from './ui';

function Island({ name }: { name: string }) {
  const Section = islands[name];
  return <div data-island={name}><Section /></div>;
}

export function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <a className="brand" href="/"><Mark />Testimonial Studio</a>
        <nav aria-label="Main"><a href="#how-it-works">How it works</a><a href="#pricing">Pricing</a><a href="#questions">Questions</a></nav>
        <div className="nav-end">
          {/* Wired up by the inline script in index.html so it works before React loads */}
          <button type="button" className="theme" data-theme-toggle aria-label="Dark theme">
            <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></svg>
            <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7Z" /></svg>
          </button><a className="signin" href={links.login}>Sign in</a><a className="btn small" href={links.signup}>Start free</a></div>
      </header>
      <main id="main">
        <Hero />
        {['Try', 'Widget', 'HowItWorks', 'Services', 'Trust', 'Inbox', 'Letter', 'Pricing'].map((n) => <Island key={n} name={n} />)}
        <Questions />
        <Island name="Start" /><Island name="Contact" />
      </main>
      <Footer />
    </>
  );
}
