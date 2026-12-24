import { useRef, useState } from 'react';
import { notes } from '../content';
import { useScrollProgress } from '../motion';
import { Initials, Intro, Star, Stars } from '../ui';

export function Inbox() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, { mode: 'enter', span: 0.66 });
  const [active, setActive] = useState<string | null>(null);
  const part = (id: string) => `part p-${id}${active === id ? ' on' : ''}`;

  const list = (from: number, side: string) => (
    <ul className={`notes ${side}`}>
      {notes.slice(from, from + 3).map((n) => (
        <li key={n.id}>
          <button type="button" aria-pressed={active === n.id} onClick={() => setActive(n.id)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(n.id)} onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}
            onFocus={() => setActive(n.id)} onBlur={() => setActive(null)}>
            <span className="note-term">{n.term}</span><span className="note-text">{n.text}</span>
          </button>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="inbox" aria-labelledby="inbox-title">
      <Intro id="inbox-title" title="Your inbox, explained">Everything a testimonial needs, on one card. Point at a note to see the part it means.</Intro>
      <div className="inbox-grid" ref={ref}>
        {list(0, 'left')}
        <div className="exploded">
          <div className={`i-card${active ? ' focus' : ''}`}>
            <div className={part('tabs')}><span className="cur">New <b>2</b></span><span>Approved <b>14</b></span><span>Favourites <b>5</b></span></div>
            <div className="i-head">
              <div className="part p-who"><Initials>R</Initials><div><p className="t-name">Rakesh Iyer</p><p className="t-sub">Regular customer, Chennai</p></div></div>
              <div className={part('star')}><Star /></div>
            </div>
            <div className="i-row"><div className="part p-rate"><Stars label="5 out of 5 stars" /></div><div className={part('mood')}>Happy</div></div>
            <p className="part p-quote">“Fresh every single time. The kaju katli for Diwali was perfect and arrived early.”</p>
            <div className={part('source')}>From Google · <b>Checked</b> · <u>Proof page</u></div>
            <div className={part('tags')}><span>Sweets</span><span>Diwali</span></div>
            <div className={part('actions')}><span className="yes">Approve</span><span>Archive</span></div>
            <div className="part p-sheet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" /></svg>Download spreadsheet</div>
          </div>
        </div>
        {list(3, 'right')}
      </div>
    </section>
  );
}
