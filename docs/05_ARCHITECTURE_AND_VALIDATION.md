# Source ownership and QA design

## Fresh source tree
- Root `index.html`, `styles/tokens.css`, `styles/app.css`, `public/*` form the adaptive PWA.
- `src/nutrition.js`: pure domain functions; `src/data.js`: deterministic sample catalog/seed; `src/store.js`: local persistent state and mutations.
- `src/views/journal.js`, `capture.js`, `insights.js`, `library.js`, `advanced.js`, `public.js`: distinct screen/domain owners. `src/app.js` owns navigation and event dispatch. `src/icons.js` is the one icon library; `src/pdf.js` builds a real A4 PDF.
- `scripts/bundle.mjs` assembles a dependency-free browser bundle; `scripts/build.mjs` creates `dist/`. Service worker precaches local static files. Native Capacitor scaffold is source preparation, not a tested native binary.

## Isolation
No Firebase, OpenAI, OCR, email, subscription or health provider call in Lab. Nothing from protected production credentials or private user data is copied. LocalStorage state never belongs to a real account. Public pages are demos with no tracking scripts.

## Tests and evidence
`npm test`, `npm run check`, `npm run build` pass on the local source at packaging time. Browser rendering and interaction were tested with headless Chromium using `set_content` + the same inlined production bundle because this sandbox returned `ERR_BLOCKED_BY_ADMINISTRATOR` for regular page.goto to even localhost and file URLs. Real deployed browser route testing remains an acceptance gate. iOS/Android simulator/device build and PWA installation remain pending and must not be inferred from static checks.

## Quality requirements
No new console noise in touched scope, TypeScript or browser errors where applicable, keyboard/touch/ARIA semantics, reduced motion, sensible performance on phones, no dependency/CDN calls and no duplicate app state owners. Validate data consistency and UX independent of appearance.
