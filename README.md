# Testimonial Studio landing page

React 19, TypeScript 7 and Vite 8, prerendered to static HTML. React loads at the first sign of use (scroll, pointer, touch or key), so the first paint is plain HTML and CSS. Light and dark themes.

    npm install
    npm run dev          # development, http://localhost:5173
    npm run build        # type-check, bundle, prerender into dist/
    npm run preview      # serve dist/ with compression, http://localhost:4174

With `preview` running:

    npm run check        # behaviour checks (contact API is stubbed)
    npm run shots        # screenshots at key scroll positions
    node scripts/phone.mjs .shots 390x664   # every section on a phone, as contact sheets
    node scripts/flow.mjs .shots 390x844    # the page scrolled the way a visitor would
    node scripts/og.mjs  # redraws public/og.jpg, the picture shown when the link is shared; build again after
    npm run lighthouse   # 3 mobile runs + 1 desktop (THEME=dark for the dark theme), reports in .lighthouse/

## Where things are

- `src/content.ts` – the page copy; colours for both themes are the tokens at the top of `src/styles.css`
- `src/sections/` – one file per section
- `src/motion.ts` – the scroll engine; it writes `--p` (0 to 1) and `src/styles.css` turns it into movement
- `src/autoplay.ts` – the pointer that demonstrates "See it on your website" until someone takes over
- `scripts/assets.mjs` – regenerates photos and the subset font. **New characters** (accents, symbols) must be added to the subset there.

## Deploying

Upload `dist/` to a host that sends Brotli or gzip and long cache headers for `/assets`, `/img` and `/fonts`; the Lighthouse scores depend on it.
Sign-up, billing and contact links go to `VITE_APP_ORIGIN` (see `.env.example`). The contact form posts to `/api/public/contact` there, so the page must be served from that same domain or the API must allow this origin.
The live app keeps serving `/pricing`, `/privacy`, `/terms`, `/testimonial-widget`, `/dashboard` and `/sitemap.xml`.
