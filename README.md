# fitmacros — Glass Experience Lab

**22 OCT 2026 MODAL DIRECTION — `TWO_MODAL_TYPES_PLUS_CAMERA`:** [Canonical modal contract](docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md) and [next implementation plan](docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md). Two modal types only: Floating for short interactions (center except anchored menus, frosted glass/reflected rim, no X, dismiss outside/action/drag) and Fixed for sustained forms (~90%, full width and bottom-attached, X + solid green white Check), plus fullscreen camera exception. **Documentation-only; migration NOT IMPLEMENTED**. iOS-native-first and `WORKFLOW_A_STRICT_DIRECT_MAIN` unchanged.

**CURRENT VISUAL POLICY (22 Oct 2026):** [Native iOS First — Material and Motion](docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md) (`NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT`). Design genuine native iOS Liquid Glass and motion first; web/PWA/Android are matched fallbacks. Next authorized UI correction removes bottom blur-fade, calibrates gradual top blur, removes glows/shadows/stacked outlines, retains calm solid cards and subtle silver-gray active nav. Current source is NOT visually accepted. **WORKFLOW_A_STRICT_DIRECT_MAIN remains active.**

**Current goal:** Build an excellent, fully interactive fitmacros app with realistic **locally persistent sample data**. The application must have working navigation, real onboarding/validation, food search, serving selection, food diary CRUD, and add/reorder/remove/configure Insights widgets. This is **not** a mockup gallery or a live Firebase app. UX quality and device-adaptive behavior are mandatory release gates.

Read [AGENTS.md](AGENTS.md), [current handoff](docs/HANDOFF.md), [product contracts](docs/PRODUCT_CONTRACT.md), [rejected historical attempts](docs/REJECTED_LEGACY_ATTEMPTS.md) and [USDA bundled-catalog provenance](docs/USDA_LAB_CATALOG.md), [session learnings](docs/SESSION_LEARNINGS_2026-10-20.md).

**Current status:** Functional Lab including 12,682 authentic bundled USDA foods; the recent `3015ed7` material candidate was REJECTED visually and the proposed correction is NOT IMPLEMENTED by this documentation change. Fetch fresh GitHub main; don't reuse old baseline SHAs. Native Liquid Glass/motion, Android native and installed PWA remain NOT TESTED.

## Local app setup (Node 22.13+ required)

```sh
npm install
npm run agents:verify
npm run validate
npm run web                     # browser dev session
npm run build:web               # Expo Router web.output: single → dist/
```

Web routes: `/` demo welcome, `/onboarding`, `/today`, `/food-log`, `/insights`, `/library`, `/settings`. Direct deep links require host SPA rewrite to `index.html`.

**Demo options:** Continue as Demo User loads preconfigured history and goals. Test Onboarding runs real local validation and computed targets. Changes, logs, widgets and profile values persist locally using AsyncStorage. More → Restart Onboarding / Reset Demo Data. No repeated onboarding on relaunch. The current demo email is an explicitly simulated verification, not Firebase Auth.

**Barcode:** The bundled USDA-linked branded Cheerios example matches `016000275263`. Entering UPC/EAN is functional. Camera decoding, online USDA/OFF fallback and AI are not connected; they must not appear to be live.

## Engineering team

Eight canonical agent contracts: `.agents/agents/`. Seventeen source skills: `.agents/skills/`. Claude adapters are generated mirrors under `.claude/`.

```sh
npm run agents:sync
npm run agents:verify
npm run test
npm run test:app
npm run typecheck
npm run lint
npm run expo:deps:check
npm run release:preflight
```

A config file is not proof an agent actually ran. CI validates source structure; runtime UI/device assertions require actual rendered evidence.

## Product and environment constraints

The seven original specs are preserved; date-effective historical targets, unlimited weights (weekly **goal pace**, not weekly logs), 37 nutrients and null-vs-zero semantics apply to implementation. Production logic may be tested for reuse but never import the old UI. Native build/simulator remains NOT TESTED. Lab Vercel deployment was READY at commit `8cd4ec6`, but the separate GitHub deployment-verifier workflow FAILED for missing GitHub Actions configuration. Do not treat that workflow as passed or use `fitmacros-prod` services.
