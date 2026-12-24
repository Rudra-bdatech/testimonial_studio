import { Fragment, useRef } from 'react';
import { letter } from '../content';
import { useScrollProgress } from '../motion';
import { Mark, vars } from '../ui';

const paragraphs = letter.map((p) => p.split(' '));
const total = paragraphs.flat().length;
const starts = paragraphs.map((_, i) => paragraphs.slice(0, i).flat().length);

export function Letter() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { mode: 'enter', span: 0.96 });
  return (
    <section className="letter" ref={ref} aria-label="From the Testimonial Studio team" style={vars({ '--n': total })}>
      <Mark size={52} />
      {paragraphs.map((words, i) => (
        <p key={i}>{words.map((w, j) => (
          <Fragment key={j}>{j > 0 && ' '}<span style={vars({ '--i': starts[i] + j })}>{w}</span></Fragment>
        ))}</p>
      ))}
      <p className="sign"><strong>The Testimonial Studio team</strong><br />BDA Technologies</p>
    </section>
  );
}
