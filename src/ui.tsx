import type { CSSProperties, ReactNode } from 'react';

export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;

export function Mark({ size = 34 }: { size?: number }) {
  return <img className="mark" src="/brand/mark.svg" width={size} height={size} alt="" />;
}

const STAR = 'M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z';
export function Star() {
  return <svg className="star" viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg>;
}
export function Stars({ label = 'Rated 5 out of 5' }: { label?: string }) {
  return <span className="stars" role="img" aria-label={label}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span>;
}
export function Initials({ children }: { children: string }) {
  return <span className="initials" aria-hidden="true">{children}</span>;
}
export function Intro({ title, id, className = '', children }: { title: string; id: string; className?: string; children: ReactNode }) {
  return <div className={`intro ${className}`}><h2 id={id}>{title}</h2><p>{children}</p></div>;
}
