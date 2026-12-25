import { useRef } from 'react';
import { letter } from '../content';
import { useScrollProgress } from '../motion';
import { Mark } from '../ui';

/** A sheet of letterhead that slides up and settles straight on the desk. */
export function Letter() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { mode: 'enter', span: 0.9 });
  return (
    <section className="letter" ref={ref} aria-label="From the Testimonial Studio team">
      <div className="paper">
        <Mark size={56} />
        {letter.map((p) => <p key={p}>{p}</p>)}
        <p className="sign"><strong>The Testimonial Studio team</strong><br />BDA Technologies</p>
      </div>
    </section>
  );
}
