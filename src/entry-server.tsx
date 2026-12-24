import { renderToString } from 'react-dom/server';
import { App } from './App';
import { faqs } from './content';

export const render = () => renderToString(<App />);
export const faqSchema = () => JSON.stringify({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
