# Historical Background — not an active instruction override

**STATUS:** Archived explanatory history and implementation evidence. The current user's instruction and [Active Engineering Constitution](ACTIVE_ENGINEERING_CONTRACT.md) govern all workflow and source authorization; the current UI/material authority is [Interaction and Theme Consistency](GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md). Older statements describing something as LATEST/ACTIVE or discussion-only are superseded. Never execute an old authorization or infer user visual acceptance from historical text. Preserve factual architecture/domain constraints where still consistent.

---

# Architecture — Phase 0 decision and untested gates

**CURRENT MODAL ARCHITECTURE — `TWO_MODAL_TYPES_PLUS_CAMERA` (22 OCT 2026):** [Modal Contract](MODAL_PRESENTATION_CONTRACT_2026-10-22.md) / [Implementation Plan](MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md). Exactly two public presentation primitives, `FloatingModal` (centered or anchored positioning) and `FixedModal` (90% bottom-attached full-width), plus dedicated `FullscreenCamera`. One shared overlay/gesture/stack/focus layer is allowed. `GlassSurface` owns materials; no duplicate presentation families. Legacy `OverlaySheet` flags must be migrated in next UI ticket, not treated as approved long-term API. **No source changes in this documentation update.**

**CURRENT ARCHITECTURAL DESIGN POLICY — `NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT` (22 Oct 2026):** [Native iOS First](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md) supersedes historical web-first presentation assumptions below. Single Expo/React Native/TypeScript app, shared behavior, **genuine native iOS Liquid Glass and system motion first**, then responsive web/PWA/Android material and motion fallbacks; desktop layout remains adaptive. Canonical material owner: `src/ui/GlassSurface.tsx`; navigation/motion: `src/ui/Shell.tsx`; top gradual blur: `src/ui/HeaderChrome.tsx`. Remove bottom blur overlay next authorized UI implementation. Current source/native experience is NOT visually accepted or device verified. WORKFLOW_A_STRICT_DIRECT_MAIN stays unchanged.

## Chosen direction
Feature-first modular monolith: Expo SDK / React Native / Expo Router / TypeScript strict, Expo web static export to verified Vercel Git project, with native dev builds when needed. Routes in `app/` compose `src/features/`; `src/ui/` owns tokens and accessible primitives; `src/domain/` pure target/nutrient policies; `src/data/` typed repository adapters and curated catalog; `src/platform/` native/web I/O boundaries; `src/testing/` fixtures.

**Phase 0 installed runtime:** Node >=22 only, zero app dependencies. The actual Expo compatibility spike (install, `expo install --check`, typecheck, web export, web deep links, React Native/Skia runtime) is **NOT TESTED** and is a *blocking first task in Phase 1*, not a claimed success.

## Read-only production reference snapshot (20 October 2026)
`rkss25/fitmacros-prod` main `86d83e80d25dc0d50a86540606d21b313c5ad6b9`. Its published `package.json` declares Expo `~57.0.22`, Expo Router `~57.0.21`, React Native `0.86.3`, React `19.2.3`, React Native Web `~0.21.0`, Skia + Victory packages. `tsconfig.json` enables `strict: true`. **These are inspected declared versions, not proof that this Lab stack was installed or executed.** Inspect Expo peer compatibility from lockfiles/official `expo install --check` before pinning.

## Bounded libraries / ownership
React Hook Form + Zod only after a working install spike; TanStack Query only if its ownership does not duplicate Firebase caches. SQLite native and IndexedDB/browser equivalent for **curated catalog** (not duplicated personal-data databases). Victory Native XL + Skia is the accepted chart direction, subject to a browser/native adapter proof. Firebase Auth, Firestore, Functions, rules and tests are read-only production reuse candidates until a separate backend authorization. Never compute a separate Brain in view components.

## Platform adaptation
Common task/data/action contracts; desktop, mobile browser, installed PWA, iOS and Android may use different navigation placement, responsive columns, density and modality as long as access remains equivalent. Build from HIG-informed content-first hierarchy, not imagery or decorative glass. Real device and browser evidence required. Static export output type must be checked (`single`, `static`, `server`); do not deploy server routes as a static export by accident.

## ADR-0001 — Do not add application dependencies in foundation phase
Decision: use Node standard library for agent registry, adapter sync, CI and inspection. Reason: avoids claiming unverified Expo app compatibility and eliminates install latency/security churn. Consequence: Phase 1 must build a real npm dependency lockfile, source, routing, accessibility and e2e proofs before a product deploy. No invisible mock app.

## ADR-0002 — Canonical agent sources
`.agents` owns role/skill source. `.claude` is a generated **exact mirror**; `npm run agents:sync` writes it and CI `npm run agents:verify` prevents drift. GitHub-connected ChatGPT is a manual sequential-role executor; live Claude Code subagent launch remains to be proven on an authorized Claude runtime.

## ADR-0003 — Shared chrome and independent metrics (21 Oct 2026)
Top/bottom fading blur is a shared Chrome owner (`src/ui/HeaderChrome.tsx`) used by `Shell` and scrolling `OverlaySheet`; screen title shrink is driven by the `Shell` scroll progress, never duplicated in each route. All major screen routes use `stickyHeader`; Food Logs alone also coordinates its date selector. Ordinary cards use `flatCardSurface` and must never borrow the `GlassSurface` material. Source icons live in `NutrientIcons` / `MetricGlyph`; specific primary metric colors remain strictly bounded. Food Logs/Insights share domain math but retain independent widget layouts/presets. Metric chart geometric constants are owned by `TrendChart`, with grouped macro calculations in `widgetMath`. See `docs/FINAL_CORRECTIVE_IMPLEMENTATION_2026-10-21.md`.
