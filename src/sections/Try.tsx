import { useRef, useState } from 'react';
import { Van } from '../art';
import { languages, type Lang } from '../content';
import { prefersStill, useScrollProgress } from '../motion';
import { Star, vars } from '../ui';

const DEMO = { name: 'Priya Deshpande', quote: 'Your team was the best thing at our wedding.' };

export function Try() {
  const stage = useRef<HTMLElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const quoteField = useRef<HTMLTextAreaElement>(null);
  const demo = useRef<'waiting' | 'playing' | 'done'>('waiting');
  const [shop, setShop] = useState('Sharma Events');
  const [lang, setLang] = useState<Lang>('en');
  const [rating, setRating] = useState(5);
  const [sent, setSent] = useState(false);
  const t = languages[lang];
  const shopName = shop.trim() || 'Sharma Events';

  // The first time the phone settles, it fills itself in. Any touch hands it over to the visitor.
  const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const type = async (field: HTMLInputElement | HTMLTextAreaElement, words: string) => {
    for (let i = 1; i <= words.length && demo.current === 'playing'; i++) {
      field.value = words.slice(0, i);
      await pause(26 + Math.random() * 34);
    }
  };
  const play = async () => {
    const name = nameField.current!, quote = quoteField.current!;
    if (name.value || quote.value) { demo.current = 'done'; return; }
    demo.current = 'playing';
    setRating(0);
    await type(name, DEMO.name);
    await type(quote, DEMO.quote);
    for (let n = 1; n <= 5 && demo.current === 'playing'; n++) { setRating(n); await pause(130); }
    await pause(350);
    if (demo.current === 'playing') submit();
    demo.current = 'done';
  };
  const takeOver = () => {
    if (demo.current === 'playing') {
      nameField.current!.value = '';
      quoteField.current!.value = '';
      setRating(5);
    }
    demo.current = 'done';
  };
  useScrollProgress(stage, {
    mode: 'enter', span: 0.9,
    onChange: (p) => { if (p > 0.86 && demo.current === 'waiting' && !prefersStill()) void play(); },
  });

  const submit = () => {
    setSent(true);
    setTimeout(() => setSent(false), 2200);
  };

  return (
    <section className="demo" ref={stage} aria-label="Try it">
          <div className="try">
            <label htmlFor="business">Try it: type your business name</label>
            <input id="business" type="text" value={shop} maxLength={40} autoComplete="off" onChange={(e) => setShop(e.target.value)} />
            <fieldset className="langs">
              <legend className="sr">Form language</legend>
              {(Object.keys(languages) as Lang[]).map((id) => (
                <label key={id} lang={id}>
                  <input type="radio" name="lang" checked={lang === id} onChange={() => { takeOver(); nameField.current!.value = quoteField.current!.value = ''; setLang(id); }} />
                  <span>{languages[id].label}</span>
                </label>
              ))}
            </fieldset>
            <p>This is the form your customers get. It opens on any phone.</p>
          </div>
      {/* The typed name is painted on the van, as large as it fits */}
      <div className="road" aria-hidden="true"><div className="van"><Van /><p className="van-name" style={vars({ '--len': Math.max(6, [...shopName].length) })}>{shopName}</p></div></div>
      <div className="demo-stage">
          <div className="phone-tilt">
            <div className="phone">
              <i className="island" aria-hidden="true" />
              <div className="phone-screen" lang={lang} onPointerDown={takeOver} onKeyDown={takeOver}>
                <p className="form-shop">{shopName}</p>
                <p className="form-title">{t.title}</p>
                <p className="form-help">{t.help}</p>
                <label>{t.name}<input ref={nameField} type="text" placeholder={t.namePh} autoComplete="off" /></label>
                <label>{t.title}<textarea ref={quoteField} rows={2} placeholder={t.quotePh} /></label>
                <p className="form-label">{t.rating}</p>
                <div className="rate">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" aria-label={`${n} stars`} aria-pressed={n === rating} className={n <= rating ? 'on' : ''} onClick={() => { takeOver(); setRating(n); }}><Star /></button>
                  ))}
                </div>
                <label className="consent"><input type="checkbox" defaultChecked /><span>{t.consent(shopName)}</span></label>
                <button type="button" className={`form-submit${sent ? ' sent' : ''}`} onClick={submit}>
                  <span>{t.submit}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength={1} d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </button>
              </div>
            </div>
          </div>

      </div>
    </section>
  );
}
