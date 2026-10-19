# FitMacros · Experience Lab — Clean-slate revamp

**Status: functional standalone responsive web/PWA demonstration with simulated providers, not a production app or completed native release.**

This repository is a fresh implementation created after rejecting and deleting the previous card-heavy, green/blue-tinted Experience Lab UI. Its new direction is a neutral, food-first journal with compact contextual logging, one comprehensive Nutrition Facts editor, nullable micronutrient observations, editable meal/recipe definitions, customizable Insights, and a coherent adaptive desktop/mobile interface. It is **not** a pixel clone of Foodnoms.

## Run locally

Requires Node.js 22+. No npm install or third-party web libraries required.

```bash
npm run dev
# http://localhost:4173/?demo=1
npm run verify
```

Use `/?demo=1` to open the mock-data application directly. Without it, the marketing/welcome page lets you start a sample session. Session, meal logs, foods, weight and theme are saved in localStorage. Demo Controls in the profile menu can reset all state.

## Build and deploy

```bash
npm run build
# dist/ is deployable as a static website, with manifest and offline service worker
```

Vercel reads `vercel.json` and runs `npm run build`; only the isolated Lab project may be deployed. **Do not deploy or modify `rkss25/fitmacros-prod`.** No real Firebase, OpenAI, OCR, external barcode service, subscriptions or health connections are used. Camera preview requests permission when possible, but capture results are explicitly simulated and no images are stored.

## Product surface

- Food Log: dated diary, calories/P/C/F, 4 meal groups, portion updates, date picker, editing/deletion and a single Search or Ask/microphone/scanner dock.
- Logging: text/voice/photo/barcode mocked results plus Quick Entry and Nutrition Facts label mock scan, one shared editable review and full nullable micronutrient form.
- Library: Foods/Recipes/Meals, reusable composition editors, favorites, no accidental save-and-log coupling, historic snapshot safety.
- Insights: reorder/add/remove widgets, week overview, detailed ranges, Weight check-ins, partial nutrient observability without fictional limits.
- Advanced: Auto-Log schedules, historical Adjustment layer, Brain/Burn with normalized sample activity, isolated Simulator and real A4 PDF download, Profile/targets, themes, Premium demo, Help/feedback and Demo controls.
- Landing/auth/onboarding: simulated journeys, functioning validation and mock persistence; no external provider is represented as connected.

## Cross-platform truth

- Source/tests/static build: verified in this workspace.
- Browser: rendered and interacted using an isolated Chromium harness. Normal local URL navigation was blocked by the environment's browser policy; see `docs/10_PLATFORM_ACCEPTANCE.md`.
- Installed PWA: built but real-device install/offline lifecycle **pending**.
- iOS/Android: Capacitor config and integration instructions provided; generated Xcode/Gradle apps and physical-device QA **pending**.
- Production integration, live AI/provider/billing: **not authorized** and not implemented.

Read [docs/README.md](docs/README.md) and [AGENTS.md](AGENTS.md) before continuing. The full user-approved target is broader than this implemented mock app; incomplete gates are disclosed rather than relabeled complete.

## Browser screenshots

[Captured browser rendering evidence](evidence/browser/README.md). These are inline-browser-harness screenshots, **not** proof of installed PWA or native device runs.
