# Historical governance and architecture snapshots — 4 November 2026

**ARCHIVED EVIDENCE — NOT ACTIVE INSTRUCTIONS.** Original exact contents from `aebf4e7449b66082a0d186ba7125a0b46c9eb005` are preserved below verbatim for decision provenance. Current authority: `AGENTS.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`, `docs/IMPLEMENTATION_PRESERVATION_REGISTER.md`, and the current user-approved ticket. No source or design rollback is authorized by anything preserved here. Each section is a historical file snapshot.


---

## Historical snapshot: docs/ARCHITECTURE.md

Original Git blob: `921bd4bcba16a80d882c229794ab568e7fe3c907`

<details><summary>Historical content retained verbatim for audit</summary>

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


</details>


---

## Historical snapshot: docs/CURRENT_STATE.md

Original Git blob: `3775b6e89a143ab8d9eddd1d24d70ee716346cbb`

<details><summary>Historical content retained verbatim for audit</summary>

# Glass Lab — Current verified source state

**Status date:** 4 November 2026. **Repository:** `rkss25/fitmacros-glass-experience-lab`, `main`. The exact latest GitHub HEAD is always authoritative; source baseline for the Batch 3 audit was `1a4f8c4b961de1aa896a93f9b3c1f354d7bbd2f3`.

## Architecture preserved

- Expo SDK 58 / React Native 0.88 demo Lab only; `fitmacros-prod`, user data, Firebase, billing, product/domain calculations and unrelated routes are protected.
- Native iOS owns one genuine five-position `NativeTabs` bar: Logs, Insights, +, Outlook, Library. + is an action route, not a detached button. The separate native period selector uses the system segmented control.
- `NativeAdaptiveHeader.ios.tsx` owns the single real SwiftUI glass capsule. `Shell.tsx` owns the persistent shared header and the distinct fallback capsule/action popup. Header menu callback registration stays stable while scrolling.
- **3 November geometry correction:** Copy Food/Meal, Move Food/Meal and Copy Day share the same scrollable `FixedModal`, now aligned one logical point above the persistent header pill, safely below the camera inset **without hiding the header**. Go to Date remains a large content-sized non-scrollable `FloatingModal variant="calendar"`. Only native iOS modal shells use continuous curves; ordinary cards/wrappers and all fallback surfaces use circular corners. X/right header circles use the same mirrored inset. The graphical calendar, compact Toggle menus, native tabs and data remain unchanged.
- `MatteAction`, `useMattePress`, `GlassSurface`, `usePressPop`, `FlatIconAction`, `SelectionField` and `SharedList` remain distinct canonical responsibility owners. Fallthrough web/PWA/Android keep consistent content/action semantics while using fallback visuals.

## Recovery delivery checkpoints

1. **Batch 1, native selection/date:** `c9e347f0cd97f5c735521ef239df7a86f59ea46b` — idempotent SwiftUI menu selection and Go to Date draft restoration.
2. **Batch 1, header lifecycle:** `120a5fa7b972bb5a579111cec6cb471d0de39094` — avoid redundant header menu registrations during scroll, preserving latest callbacks.
3. **Batch 2, fallback header:** `1a4f8c4b961de1aa896a93f9b3c1f354d7bbd2f3` — icon-only press, aligned fallback popup rows, shared matte feedback, route-state recovery.
4. **Batch 3, repository recovery:** modernize outdated test contracts, replace obsolete parity mutations, reconcile active documentation and record exact ownership/deletion manifest. See [recovery audit](RECOVERY_REPOSITORY_AUDIT_2026-11-02.md).

## Surface palette clarification — 3 November

- User explicitly kept the existing fitmacros accent: light `#007AFF`, dark `#0A84FF`. No FoodNoms orange accent or nutrition recoloring.
- Bright FoodNoms-referenced **theme surfaces** are implemented at canonical tokens: light `#F2F2F6` canvas / white cards; dark `#000000` canvas / `#1C1C1D` cards, `#2C2C2D` raised modal cards. Actual iOS/Android/web/PWA visual acceptance is **NOT TESTED** until recorded.

## Validation state

- Source review, exact commit comparison and isolated source assertions are **source evidence**, never proof of native or web interaction.
- Full repository `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web` and browser tests require execution and recording; do **not** infer PASS.
- Native Swift build, physical iPhone, Android, web/PWA light/dark rendered tests, safe-area/accessibility/console reviews and user visual acceptance are **NOT TESTED** for the consolidated recovery campaign.
- Per user direction, perform the **one consolidated cross-phase validation campaign** after recovery implementation. Newly found failures require bounded corrective work; never silently declare deferred gates passed.

**Authority:** [engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md), [quality gates](QUALITY_GATES.md), [decisions](DECISIONS.md), [cleanup ledger](CLEANUP_LEDGER.md) and [handoff](HANDOFF.md). Earlier recovery wording is preserved in Git history and [historical archive](archive/CURRENT_STATE_PRE_RECOVERY_2026-11-01.md), not as current instructions.

## Consolidated validation — confirmed initial build blockers

- Published recovery checkpoint `89fa1c8ccb335bd837d94989606e8c5e4e921e4d` failed Vercel TypeScript compilation: `tests/app/iosGlassRestorationContract.test.ts:16` referred to undefined `src` instead of declared `source`. Earlier Batch 2 checkpoint `1a4f8c4b961de1aa896a93f9b3c1f354d7bbd2f3` failed `react-hooks/set-state-in-effect` at `src/ui/Shell.tsx:218` due to a direct route-change popup reset in an effect. The Batch 1 header checkpoint `120a5fa7b972bb5a579111cec6cb471d0de39094` had Vercel READY, but it precedes the fallback and test cleanup changes.
- This correction replaces the one fallback popup reset with a conditional guarded render adjustment (no effect-side setState), updates its source regression test, and repairs the test helper typo. No native glass/tab/gesture renderer, data or dependencies are changed.
- **Unrun validation remains NOT TESTED**; `lint_or_type_error` and `lint_type_syntax` are observed build failures for the two preceding checkpoints. A future build success does not certify native or web visual acceptance.


## 4 November scoped corrective recovery — source implementation
- Persistent page-header actions are memoized across unrelated parent scroll updates. Fallback capsule transitions derive buttons directly from the current route rather than retaining old interactive actions; short opacity settling and right-aligned slots preserve one connected pill.
- The persistent pill reports actual layout bounds through the canonical header material owner. FixedModal subscribes to the measured top and uses that top minus one logical point, clamped to at least safeTop +8. Previous safe-area geometry is only an initial fallback. The underlying header remains mounted.
- FixedModal and calendar FloatingModal header controls opt out of optional long-press label expansion to prevent competing gestures on immediate X/Check actions. Other glass controls keep held-preview behavior. Existing 44-point touch geometry and native material are unchanged.
- Approved theme tokens, blue accent, meal/nutrient colors, UIKit tabs, SwiftUI header, system dates, Copy/Move data and production isolation are unchanged. Obsolete 90%-height assertions and parity regressions have been updated.
- **Execution:** source and Git-object inspection is not npm or device execution. Native Swift compilation, physical iPhone interaction, Android, browser/PWA screenshots, accessibility, reduced-motion and user visual acceptance remain **NOT TESTED** until recorded. Earlier Vercel READY belongs to f3a9beb, not this new candidate.

## 4 November — modal alignment and control-region motion corrective candidate
- Approved scoped implementation changes `headerMaterialMath.ts`, `ModalPresentation.tsx` and `Shell.tsx`, based on GitHub main `3bdfa4a9bca2dccc272839364336b47de0206a2d`. In FixedModal the old side inset 20 versus top 12 (fallback) was mismatched; the *first* correction retained 12pt fallback FixedModal versus 20pt calendar spacing (17pt iOS FixedModal); user screenshots demonstrated that this failed cross-modal visual consistency. The latest correction targets 16pt for both fallback modals and 17pt for both native iOS shells using the same 44pt and corner-containment geometry. The title remains centered between mirrored actions; measured underlying header top and dismissal behavior are unchanged.
- Fallback header's old active-icon-only scale is superseded: usePressPop now transforms the full action region including its icon and luminous wash, without transforming the shared capsule or 44pt Pressable slot. Existing GlassControl motion and supported native SwiftUI system-owned glass remain intact; no new animation controller was introduced.
- Source-level checks and committed contract tests distinguish source invariants from rendered geometry. Until executed and recorded, npm audit, agent/workflow/parity verification, typecheck, lint, app tests, full test suite, web build, browser tests, native Swift build, iPhone/Android, safe-area/Dynamic Type, reduced motion/transparency and user visual acceptance remain NOT TESTED. Git-linked Vercel status must be checked against the exact published commit independently.

## 4 November — immediate Vercel compilation follow-up
- The first published corrective SHA `81578085e20eec45213200b1daef81a1bd28ca39` reached Vercel deployment `dpl_3d9VYwKoMtsvRGZ4vcC8BsFPj4ck` but **FAILED** `npm run typecheck` before lint or web bundling. Verified log: `src/ui/ModalPresentation.tsx:288` referenced `headerHeight` and `headerActionSize` before their block-scoped declarations (TS2448/TS2454). This is not a native/device failure.
- One bounded corrective follow-up moves the modal side-inset calculation below those existing declarations and adds a declaration-order regression check. Geometry, press motion, native system UI, 44pt buttons and other approved boundaries remain exactly as in the first published correction. Follow-up Vercel status must be independently read at the exact new SHA, never inferred.

## 4 November user-screenshot follow-up — corrective source release
- The iPhone web screenshots of READY SHA d629bd9b901c20fdf7123a0dcefb5a35ba908b6b proved inconsistent cross-modal button clearance. FixedModal header height stays 68pt fallback / 78pt native; derived internal top padding is 8pt / 0pt. Calendar FloatingModal keeps its original 60pt header and 12pt exterior top padding; derived internal bottom padding is 8pt fallback / 6pt native. Both modal types therefore show 16pt fallback / 17pt native control clearance without changing modal height, content position, measured cover top or shell radius.
- The fallback header previously invoked handle(action) immediately and only animated the pressed region up to 1.05; this could conceal feedback behind the newly opened surface. It now uses the shared queued usePressPop.runAction lifecycle, 1.13 region scaling and appropriate single-action material bloom; there is still only one unscaled header capsule and native system-owned motion is unchanged.
- GitHub source checks are not real motion measurement. Browser frames, native Swift compilation, physical iPhone, Android/PWA, accessibility, rapid-tap and user acceptance remain NOT TESTED unless recorded independently. Vercel results must be verified for the exact latest published SHA.

- The one existing glass press hook is now used with a shared 190ms minimum visible fallback dwell in GlassControl and header actions. On supported native iOS the action remains immediate; on iOS fallback the previously unconditional immediate-iOS shortcut no longer suppresses feedback. Deferred action callbacks are guarded against navigation to a different route. Browser/device press-frame proof is still NOT TESTED.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.


</details>


---

## Historical snapshot: docs/DECISIONS.md

Original Git blob: `1bee343df9be6603d43387e2c5e1f8e10f2bd64a`

<details><summary>Historical content retained verbatim for audit</summary>

# Glass Lab — Durable current recovery decisions

**Authority:** current explicit user direction, [engineering constitution](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md), and live pinned source. Prior dated experiments are not active approvals; historical document: [archive](archive/DECISIONS_PRE_RECOVERY_2026-11-01.md).

## Locked product/UI decisions

- Preserve actual system-owned native iOS Liquid Glass. One five-position `NativeTabs` bar (Logs / Insights / + / Outlook / Library), single native adaptive glass header, genuine system metric-period selector, original icons and app routes. Never introduce a separate Plus, fake tab occlusion or new glass surface for every button.
- Native Source Meals/Destination use compact SwiftUI `Toggle` rows in `NativeValueMenu`. The selected Boolean must drive an idempotent update. Copy may select multiple meals; Move is single; Copy Day offers only populated original source meal categories, all initially selected, no synthetic All Meals.
- Native calendar uses OS graphical DatePicker / MultiDatePicker with system month/year controls; the unlinked-binary multiple-date fallback uses Expo UI graphical picker and removable chips; web/PWA/Android use accessible fallback.
- **3 November 2026 explicit user override:** Copy Food/Meal, Move Food/Meal and Copy Day use the existing 90%-height `FixedModal`; Total expansion scrolls inside it. Go to Date alone uses the large bottom-floating `FloatingModal` `calendar` variant, with content-driven (not 76%-screen) height and no internal vertical scrolling. Keep native DatePicker/MultiDatePicker, X/title/Check, Today draft, safe areas and the existing data semantics. This supersedes the 1 November shared bottom-task layout decision.
- Press material and animation are role-owned: fallback floating GlassControl scales its complete visible glass surface, icon and bloom; fallback header actions scale their complete pressed region and bloom inside one stationary capsule, not only their glyph. Native supported iOS uses genuine system glass feedback, with no competing JS effect. Floating menu rows keep MatteAction; selection is independent from pressed state. No global typography/scale/opacity replacements.

- **3 November user clarification (approved):** FoodNoms is a reference for **light/dark surfaces and separation only**, not for branding. Use light canvas `#F2F2F6`/white content cards; true-black dark canvas/charcoal `#1C1C1D` cards and `#2C2C2D` elevated fixed modal cards. **Do not change fitmacros accent**: blue `#007AFF` light and `#0A84FF` dark remain exactly as before. Preserve nutrition/meal palette and system glass controls. FoodNoms orange is explicitly rejected as an accent migration.

- **3 November geometry and corner decision:** Native iOS modal **shells** (`FloatingModal` and `FixedModal`) alone get Apple's continuous rounded corners. Ordinary cards, wrapper Views, glass controls outside modal shells, the day selector and all fallback surfaces use standard circular curves. `FixedModal` no longer hides the top navigation: compute its top one logical point above the true header capsule, clamp to safe inset +8, and cover the mounted header geometrically. X/right controls use symmetric inset positions on both modal types, without changing their 44-point hit boxes.

- **4 November interaction and geometry correction:** Fallback header actions always belong to the current route during width animation, using right-aligned slots and one shared capsule. The native header is memoized across unrelated parent scroll re-renders. The shared header reports measured layout bounds for FixedModal placement; safe-area math is the initial fallback. Modal X/Check buttons do not expand into long-press previews. Native SwiftUI glass, system dates, 44-point control geometry, branding and nutrition remain unchanged.

## Recovery and ownership decisions

- `Shell.tsx` is the persistent header/fallback popup owner; `NativeAdaptiveHeader.ios.tsx` owns the actual native glass capsule and system-native contextual menu. `NativeActionMenu` remains an intentional native bridge for other menus. `ModalPresentation.tsx` owns task and anchored modal presentations. These differ in interaction/lifecycle; **do not collapse them speculatively** without rendered/input evidence.
- Header registration key tracks menu presentation semantics and share text, not temporary inline callback identities. Stable delegates read latest callbacks.
- Keep historical regression coverage where still valid; update **obsolete assertions to current approved behavior**, and replace obsolete mutation fixtures with active invariants. Never alter application source merely to appease superseded source-text assertions.
- Preserve Workflow A guarded direct `main` as default; Workflow B is explicit opt-in only. Upstream workflow skills are immutable. No GitHub Actions, new cloud development sandbox, production changes, package churn or unapproved branches/PRs.
- No source test substitutes for device, browser, accessibility or user visual acceptance. Execute the consolidated cross-phase validation only after implementation, per user direction; source assertions may run during phases.

See [audit and deletion manifest](RECOVERY_REPOSITORY_AUDIT_2026-11-02.md), [current state](CURRENT_STATE.md) and [handoff](HANDOFF.md).

## 4 November approved follow-up — measured clearance and coherent motion
- Both modal header variants match visible shell-top and shell-side clearance using the shared header geometry rule with corner containment; 44pt hit targets and title centering are unchanged.
- Fallback pill region, icon and glow respond together through usePressPop while the one capsule remains unchanged. Native SwiftUI continues to own the entire system glass response. This supersedes all earlier icon-only fallback directives. Physical-device parity and visual acceptance remain pending.

## 4 November — approved screenshot-driven cross-modal parity correction
- **Cross-modal visible clearance is now the shared constraint:** fallback FixedModal and calendar FloatingModal use 16pt top/side action clearance, native iOS versions use 17pt, with the same 44pt button size. Distinct shell corner roles remain approved. A previous implementation that independently matched each modal's axes (12pt FixedModal vs 20pt calendar) was user-rejected.
- The fallback header must show a perceptible complete action-region spring/bloom before screen or modal changes: use existing queued usePressPop.runAction and a 1.13 scale target, while preserving the unscaled single capsule, stable hitboxes, current-route actions, and genuine SwiftUI system glass. Single-action fallback capsule uses its existing GlassSurface bloom, not a new separate button. No global new motion system or revised accent colors.

- **Fallback press lifecycle refinement:** canonical interactionMotion.glassActionFeedbackMs = 190ms shared by GlassControl and the fallback header, using usePressPop.runAction. Supported iOS stays system-immediate, while unsupported/reduced-transparency iOS follows fallback dwell. Deferred header callbacks must not dispatch old-route commands after route change. This is a reuse of the existing press hook, not a new animation standard.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.


</details>


---

## Historical snapshot: docs/HANDOFF.md

Original Git blob: `e9ce3f5dc83facc015cd5da2eb06ca815bee011e`

<details><summary>Historical content retained verbatim for audit</summary>

# Glass Lab — Recovery implementation handoff

**Date:** 4 November 2026. **Repo:** `rkss25/fitmacros-glass-experience-lab`, `main`. **Workflow A** is default and **Workflow B** only on explicit request. Pin latest live `main` at the next session: never substitute a historical ZIP or remembered SHA.

## Required reading order

1. `AGENTS.md` and `docs/ACTIVE_ENGINEERING_CONTRACT.md`.
2. `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`, `docs/QUALITY_GATES.md`.
3. `docs/CURRENT_STATE.md`, `docs/DECISIONS.md`, and `docs/RECOVERY_REPOSITORY_AUDIT_2026-11-02.md`.
4. Relevant canonical `.agents/skills/` and actual files at the pinned GitHub SHA.

## Implementation completed / source handoff

- Batch 1: native Toggle desired-state forwarding, consistent Copy/Move/Copy Day selection, Go to Date draft refresh; shared header menu registration stabilized on semantic changes only.
- Batch 2: fallback glass header no longer distorts on press, fixed-alignment contextual menu rows, canonical matte feedback and route-change dismissal.
- Batch 3: corrected superseded assertions and stale mutation fixtures, added current ownership checks, updated active parity validator, consolidated four active state/decision/handoff/ledger documents. No UX redesign, native iOS glass/tab code modification, domain or dependency change was authorized.
- Exact Batch 3 audit baseline is `1a4f8c4b961de1aa896a93f9b3c1f354d7bbd2f3`. The final published SHA appears in the release response and must be reverified from GitHub.

## Consolidated campaign: not yet accepted

The user requested **one validation campaign after all phases**, not after every commit. Run source/governance/typecheck/lint/app-test/web-build and applicable browser/device checks in a real environment; distinguish each output and failures. Never mark a suite passed because a GitHub diff or Vercel web deployment succeeded.

Native: repeated single deliberate taps, all page-header menus, native five tabs and + return sequence, Copy Day source filtering, Copy/Move destination Toggle, Go to Date reopening, graphical OS month/year, task sheet expansion and dismissal, repeated rapid interactions, interrupted gesture, day deletion/confirmation, VoiceOver and safe areas, light/dark/reduced motion/transparency.

Fallback: desktop/mobile web, installed PWA, Android; compare capsule dimensions/press-release frames, contextual popup row icon/label alignment and anchoring, keyboard/focus, shared menu dwell, date/meal filtering, scrolled header, fixed/bottom-task sheet geometry, console and a11y warnings.

## 3 November modal correction

User-directed override supersedes the old four-task FloatingModal rule: Copy Food/Meal, Move Food/Meal and Copy Day move into the shared header-aligned `FixedModal`, whose top is 1 point above the header capsule but at least safeTop +8. Go to Date alone remains in a large floating `calendar` variant; it fits its X/title/Check + graphical calendar + Today content without a vertical scroll or arbitrary 76%-viewport height. FixedModal owns Total disclosure auto-scroll. Native calendar, selection, original nutrition, idempotent Toggle and submission gate remain unchanged.

3 November clarification: the approved FoodNoms reference is for **theme surface colors**, not orange accent. Light canvas `#F2F2F6`, white cards, dark black canvas, charcoal `#1C1C1D` cards and raised `#2C2C2D` modal cards; fitmacros original blue accent `#007AFF`/`#0A84FF` and all nutrient colors stay unchanged. Native iOS FloatingModal/FixedModal shells use Apple continuous corners; cards/wrappers and fallback all use circular corners. FixedModal no longer conceals or disables the underlying header; its position covers the mounted header geometrically. Left/right 44pt controls share symmetric edge clearance. Validate iPhone date/month-year, Copy/Move selections, calendar/modal height/dismissal, expandable food details and nested menu anchors, and browser/PWA/Android equivalents separately.

## 3 November responsive validation targets

- Confirm native actual `fixedModalTop` against real iPhone safeTop and header pill, including Dynamic Island, older notch, rotation and keyboard. Verify no header flicker, no tab occlusion, no modal button clipped within curved edges, scroll under keyboard, and dismiss recovery.
- Confirm iOS-only modal continuous corner rendering against every standard circular card/control, and confirm Android/PWA/web circular corner parity.
- Verify colors under both themes, including white/black separation, sheet/card layering, original blue accent, nutrient semantics, native glass transparency and accessibility contrast. TypeScript/lint/web build evidence does not prove these visual/native gates.

## Open risks and recovery rule

SwiftUI hit-testing, UIKit interruptions/overlay ownership and any remaining first-tap failures **require physical-device tracing** before gesture implementation is changed. The fallback header popup remains a deliberate persistent-overlay role rather than an unsafe forced migration into `FloatingModal`; test its anchoring before consolidation. Other historically unused owners are inventoried but not deleted without import/test evidence.

If a final gate fails: reproduce on the same platform, identify the concrete owner, fix with a bounded regression test, publish via the selected safe workflow and repeat the failed gate. No unapproved visual drift, no changes to `fitmacros-prod`.

Historical sequence remains in Git history and [archived handoff](archive/HANDOFF_PRE_RECOVERY_2026-11-01.md), not this active handoff.

## Consolidated campaign build recovery finding

Vercel `dpl_ASSqrqRJAR16Swho2gwhQuCtMf1p` (Batch 3 `89fa1c8`) failed TypeScript compilation because a historical-source-test correction used undeclared `src`; Batch 2 deployment `dpl_6PeGfMp3pnCCmyHBqMv4cjdbUfsd` (`1a4f8c4`) failed ESLint's `react-hooks/set-state-in-effect` in persistent fallback popup route cleanup. Both error lines were verified in actual Vercel logs, and both are corrected in the current validation follow-up. Check the next exact SHA's build separately; do not relabel native/device/browser/actual test suite PASS without evidence.


## 4 November corrective recovery / next runtime acceptance
The user approved the consolidated audit-based implementation. The candidate repairs fallback stale actions during capsule width animation, isolates the native header host from unrelated scroll redraws, uses measured header layout to position FixedModal (with safe fallback), and prevents long-press preview expansion on modal X/Check controls. Approved corner roles, FoodNoms neutral surface palette and fitmacros blue accent are protected; an obsolete 90%-height assertion has been corrected. Follow Workflow A for one bounded Git-object delivery and verify its exact published SHA and Vercel status.
**Device acceptance pending:** iPhone first-tap reliability on SwiftUI header menus and modal buttons; rendered 1-to-4 and 4-to-1 fallback transitions on mobile web and Android; header measurement under Dynamic Island/notch, rotation, keyboard and Dynamic Type; modal corner continuity, light/dark theme, native system month/year and Toggle selection. Browser, Swift, Android, PWA, accessibility and user gates are NOT TESTED until executed. Any remaining native gesture interception requires physical-device evidence and a subsequent bounded fix.

## 4 November — narrow corrective handoff and acceptance
- Baseline: `3bdfa4a9bca2dccc272839364336b47de0206a2d`. The follow-up targets two confirmed roots: FixedModal's 20pt horizontal versus 12pt top clearance on fallback, and the header's icon-only scale despite full-control GlassControl feedback.
- Shared mathematical inset now derives from actual row height, 44pt button size, calendar top padding and a curved-shell safety bound; FixedModal and Go to Date use it without altering shell curves or measured top. Fallback action region, glyph and bloom grow/settle through the existing usePressPop while shared capsule bounds remain stable. Native SwiftUI interactive glass is unchanged, as are the current-route and memoized header recovery, native dates, 5 tabs, blue accent and domain behavior.
- Validate real rendered X/Check top-versus-side gaps in light/dark, 320–430pt safe-area devices, large text and desktop. Film slow press/release and rapid taps for standalone GlassControl against fallback pill; verify disabled, interrupted, reduced-motion and first-tap reliability. Native Swift compile and physical iPhone Liquid Glass interactions, Android, PWA, browser and user visual acceptance remain NOT TESTED without executed evidence. Only mark Vercel READY after the published SHA is confirmed in actual Vercel records.
- Next maintainer must verify current main SHA, run the listed npm suite in a real checkout if available, and record actual device evidence. Do not silently treat source-level checks as visual acceptance, change Workflow A, or touch fitmacros-prod.

## Vercel failure recovery — 4 November
- SHA `81578085e20eec45213200b1daef81a1bd28ca39` published successfully to GitHub, but its associated Vercel production build `dpl_3d9VYwKoMtsvRGZ4vcC8BsFPj4ck` failed during TypeScript because `headerSideInset` was initialized before its `headerHeight` / `headerActionSize` dependencies. Error TS2448/TS2454 at `ModalPresentation.tsx:288`. Lint and web bundle were not reached.
- A new bounded direct-main fix reorders those declarations and adds a source regression gate. Verify the next deployment with the new commit SHA and check its actual Vercel state. Prior failed deploy cannot be described as READY; device/browser/visual/a11y remains NOT TESTED.

## 4 November — current visual regression follow-up
- User screenshots IMG_6677 / IMG_6678 (iPhone web) on READY build d629bd9b confirm the earlier 12pt FixedModal vs 20pt FloatingModal button-clearance disparity; user also reports that single floating buttons/header-pill feedback is no longer visible. The source exposed an immediate header handle(action), versus GlassControl's queued runAction, and a 1.05 header region scale cap (versus 1.13 for standalone glass). Source evidence alone cannot prove animated-frame parity.
- Current correction unifies visible clearance to 16pt on both fallback shells and 17pt on both native shells. The fixed header row remains 68pt fallback / 78pt native, with 8pt / 0pt internal top adjustment. The floating calendar header stays 60pt high and preserves its external 12pt top padding, with 8pt / 6pt internal bottom adjustment. The mathematically derived offsets match 16pt fallback / 17pt native control clearance without changing either modal's height or content position; measured cover top, safe-area clamp and 44pt hitboxes stay fixed. Fallback header uses runAction, full action-region pop and a single-capsule glass bloom for one-action mode; native SwiftUI remains untouched.
- **Next acceptance:** Compare real pressed, held, released, consecutive rapid-tap frames for the Logs multi pill, Insights single pill, Edit Goals X/Check, Go to Date X/Check in web light/dark and supported iOS. Inspect top/side clearance, clipped curves, touch success, motion settle, Dynamic Type and accessibility. Do not mark rendered/device/user gates PASS from Vercel READY alone. Confirm GitHub published SHA and linked Vercel per exact commit.

- **Interaction detail:** Shared 190ms fallback press dwell is sourced from interactionMotion and passed to GlassControl / fallback header. usePressPop keeps genuine native iOS system actions immediate, but applies fallback timing when native glass is unavailable or transparency is reduced. Header callbacks check their pressed route on delayed dispatch to preserve current-route recovery. Physical-device/a11y and motion recordings remain NOT TESTED.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.


</details>


---

## Historical snapshot: docs/CLEANUP_LEDGER.md

Original Git blob: `29f5bafa3b0eb9cc10b1f4190213d1400b34e2e4`

<details><summary>Historical content retained verbatim for audit</summary>

# Glass Lab — Recovery cleanup ledger

**2 November 2026** — GitHub source tree at `1a4f8c4b961de1aa896a93f9b3c1f354d7bbd2f3` (tree `73d9fee50fbf544fd7d263d0a2f942e334ba9451`) was read-only inventoried: **466 tracked blobs**, **88 `src/ui/` files**, **87 app tests**, **18 browser specs**, **12 validation scripts**, **122 `docs/` files**, **8 canonical agent roles** and **20 canonical skills**. The recursive Git tree was complete/not truncated. `npm run audit` was **NOT EXECUTED** (Git checkout/build environment unavailable under selected Workflow A). No local clone, deletion or dependency change was made.

| Scope / owner | Decision | Evidence / retained boundary |
| --- | --- | --- |
| `Shell.tsx`, `NativeAdaptiveHeader.ios.tsx`, `NativeHeaderMenu.tsx`, `NativeActionMenu.tsx` | KEEP | Persistent cross-platform header, actual native capsule, and native menu bridge have different platform ownership; Batch 1/2 fixes already live. |
| `ModalPresentation.tsx`, `MealChoiceField.tsx`, `NativeValueMenu.*`, `DateCalendar.*`, `LogTaskSummary.tsx` | KEEP | Shared modal/field/date/food details own separate interaction roles and existing established consumers; no speculative merger. |
| `GlassSurface.tsx`, `MatteAction.tsx`, `useMattePress.ts`, `usePressPop.ts`, `FlatIconAction.tsx`, `tokens.ts` | KEEP | Reused surface, temporary matte, luminous growth, icon and semantic tokens; duplication is a matter of variant ownership, not proof of redundant components. |
| Native five-tab layout, `app/(main)/log.tsx`, `LoggingModal.tsx` | KEEP | System bar and focus→return→Log sheet path preserved. Earlier test expectations of a detached Plus/four-tab More navigator are obsolete. |
| `MoreSheet.ios.tsx` / `MoreSheet.tsx` | KEEP / REVIEW AFTER DEVICE GATE | Legacy reusable screen is no longer the main tab. Do not delete until all imports, platform and navigation consumers can be certified absent; avoid breaking secondary routes/retained tests. |
| Persistent fallback header action popup versus anchored `FloatingModal` | KEEP DIFFERENT ROLES | Persistent header overlay and modal anchoring have different lifecycle/dismissal behavior. Merging without real screen event evidence could regress fixed anchor. Record as a consciously separated role rather than two equivalent modal owners. |
| Historical `tests/app/` contracts that assert rejected UI | REWRITE | Correct old glass-style/Plus/tab/menu/test-token expectations to the approved source. Retain other behavior checks. No application source may be reverted to make old tests pass. |
| `tests/ui-parity-contract.test.mjs` and `scripts/verify-ui-parity-contract.mjs` | REWRITE | Old mutation cases target removed files/strings and therefore do not exercise validator. Replace them with current, actually-present source mutations and enforce icon-only fallback growth/native system capsule/five tabs. |
| Active `CURRENT_STATE`, `DECISIONS`, `HANDOFF`, `CLEANUP_LEDGER` | REWRITE | Previous accumulation of append-only “current” updates is replaced by one coherent 2 November status each; dated historical material stays in recoverable Git history and `docs/archive`. |
| `AGENTS.md`, `.agents/`, selected Workflow A/B skills, `package.json`, app/domain/backends | KEEP | Verified architectural/approval boundaries; no unsolicited environment, dependency, schema, backend or production change. |

## 3 November modal responsibility update

| Owner | Decision | Reason |
| --- | --- | --- |
| `MealDestinationSheet`, `CopyDaySheet` | KEEP IN `FixedModal` | One shared header-aligned sheet for every Copy/Move variant, retaining submission and menu semantics |
| `GoToDateSheet`, `FloatingModal calendar` | KEEP FLOATING / DYNAMIC | Only large floating calendar, content-driven height, no vertical scroll, original native graphical picker and X/Check/Today |
| `FixedModal` scroll | REUSE / EXTEND | Scroll-to-end when Total food details are expanded, without resizing fixed sheet |
| `tokens.ts`, `appearance.tsx` | KEEP | FoodNoms-inspired neutral theme surfaces were approved and applied; existing fitmacros blue accent and nutrient/meal colors remain locked |

## 3 November — corner, geometry, and theme ownership

| Component | Action | Evidence |
| --- | --- | --- |
| `Shell.tsx` / `modalChromeVisibility.ts` | REMOVE header concealment owner | FixedModal now geometrically covers, but does not hide or unmount, the native persistent top navigation |
| `headerMaterialMath.ts` / `ModalPresentation.tsx` | ADD safe-area header alignment | Shared header control bounds + 1-point cover; symmetrical X/Check insets; native UIKit dismissal preserved |
| `tokens.ts`, `appearance.tsx` | UPDATE **surface roles only** | Light canvas/white card, dark black/charcoal card, original fitmacros blue accent and nutrients untouched |
| `GlassSurface.tsx`, `DayCarousel.tsx`, flat card tokens, `Shell.tsx` | NORMALIZE circular rounding | Only native iOS `FloatingModal` and `FixedModal` shells remain Apple continuous |

**Deletion manifest: none.** No paths were deleted or archived out of the active tree in this source-only recovery. Git history retains pre-Batch-3 versions; the **rollback/source reference** is `1a4f8c4b961de1aa896a93f9b3c1f354d7bbd2f3`. Classifications are decisions, not proof of exhaustive import/runtime usage.

**Validation gate:** exact Git candidate file list, positive/negative source assertions and available isolated checks must be reported separately from `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, web build, browser and native/device QA. All unrun suites **NOT TESTED**. [Full audit rationale](RECOVERY_REPOSITORY_AUDIT_2026-11-02.md).


## 4 November interaction recovery ledger

| Owner or test | Disposition | Evidence and reason |
| --- | --- | --- |
| `Shell.tsx` persistent header | REWRITE BOUNDED | Current-route fallback actions in a right-anchored animated capsule; memoized native host; measured pill bounds |
| `headerMaterialMath.ts` / `ModalPresentation.tsx` | EXTEND EXISTING | Shared measured header frame for FixedModal top, retaining camera clamp and UIKit dismissal |
| `GlassSurface.tsx` / modal header call sites | EXTEND EXISTING | Modal header controls opt out of long-press previews; all other glass controls retain behavior |
| `tests/app/` and UI parity validator | REWRITE/EXTEND | Superseded 90%-height assertion and unmeasured-only geometry; guard current-route actions |
| Design-system skill / active docs | RECONCILE | Old 28-point radius, concealment wording, outdated palette approval status |
| Native tabs, calendar, meal selection, domain and production | KEEP UNCHANGED | Approved features protected; no duplicate renderer |

**Deletion manifest: none.** No source files or historical records deleted. **Rollback:** pinned f3a9bebaae23998a4d2de513a5e39f978051e555. Source checks, npm execution, browser/device QA and user acceptance remain distinct.

## 4 November modal-clearance and whole-control-motion ledger
| Owner | Disposition | Bounded reason |
| --- | --- | --- |
| headerMaterialMath.ts | EXTEND | Derive modal X/Check side clearance from visible top clearance and rounded-shell containment, not radius/2 padding |
| ModalPresentation.tsx | MIGRATE TWO CONSUMERS | Fixed and calendar FloatingModal use the same spacing rule while preserving separate shell geometry, measured header top, 44pt hitboxes, scrolling and native dismissal |
| Shell.tsx | CORRECT REGION MOTION | Move existing fallback press transform from glyph-only to whole action region including bloom, without scaling the one capsule or modifying NativeAdaptiveHeader.ios.tsx |
| usePressPop.ts, GlassSurface.tsx, NativeAdaptiveHeader.ios.tsx | KEEP | Canonical glass controller/native material unchanged, no duplicate motion owner |
| Tests and active governance | UPDATE | Supersede stale icon-only expectations and radius/2 geometry assertions; protect native, fallback and other role boundaries |
| Domain, native tabs/date, dependencies, production | KEEP | Unrelated and unmodified |

**Deletion manifest: none.** Rollback reference is pinned baseline `3bdfa4a9bca2dccc272839364336b47de0206a2d`. This is a same-executor source/contract review, NOT independently executed device QA. Execution and Vercel evidence must be recorded separately; unrun checks are NOT TESTED.

## Vercel immediate failure and source repair — 4 November
| Owner | Disposition | Verified evidence |
| --- | --- | --- |
| `ModalPresentation.tsx` FixedModal variable order | REORDER ONLY | Vercel first corrective deploy `dpl_3d9VYwKoMtsvRGZ4vcC8BsFPj4ck` failed TS2448/TS2454 at line 288; shared geometry was referenced before row/size constants |
| `tests/app/modalCornerAndThemeGeometryContract.test.ts` | HARDEN | Assert row and button declarations precede inset computation; prevents recurrence of the discovered TypeScript temporal-dead-zone error |
| Native bridge, animation hook, tabs, dates, domain | KEEP | No changes in follow-up; preserve the first correction |

**Deletion manifest: none.** GitHub correction is a new fast-forward commit after the first published failure (never a force rewrite). Vercel READY and real platform acceptance need new evidence.

## 4 November cross-modal screenshot correction ledger
| Area | Action | Reason |
| --- | --- | --- |
| headerMaterialMath.ts / ModalPresentation.tsx | UPDATE SHARED GEOMETRY | 12pt FixedModal versus 20pt calendar spacing on the prior deployment was visually inconsistent; derive one 16pt fallback / 17pt native clearance through existing header geometry |
| Shell.tsx | RESTORE SHARED PRESS LIFECYCLE | Header actions previously ran immediately with a 1.05 scale cap. Reuse queued usePressPop command dwell, 1.13 region growth and one-capsule material bloom for single action |
| usePressPop / GlassControl / interactionMotion | REUSE + SMALL EXTENSION | Shared 190ms fallback dwell and correct native-versus-fallback timing; full-control material animation remains the canonical owner, without a second controller |
| Native SwiftUI owner | KEEP / UNCHANGED | Real system-interactive single capsule; no synthetic motion or new glass buttons |
| Header geometry/press regression contracts and UI parity validator | UPDATE | Catch independent modal clearance drift, missing runAction command dwell and weakened region scale |
| Native tabs, calendars, data, production and dependencies | KEEP | Out of scope, unmodified |

**Deletion manifest: none.** Rollback reference: initial screenshot-rejected main SHA d629bd9b901c20fdf7123a0dcefb5a35ba908b6b. Actual browser/mobile visual acceptance remains pending independent evidence.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.


</details>


---

## Historical snapshot: docs/QUALITY_GATES.md

Original Git blob: `f1d917c1ff8d0e56d6de9c5bd33e0d9104f8bf53`

<details><summary>Historical content retained verbatim for audit</summary>

# Glass Lab — Current Quality Gates

The old 26 KB contradictory document is archived at [QUALITY_GATES_PRE_RECOVERY_2026-11-01.md](archive/QUALITY_GATES_PRE_RECOVERY_2026-11-01.md). Current authority: [Engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [Shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md).

## Mandatory source and execution gates
1. Pin latest `main`; compare every touched native/fallback owner and real call sites. No second renderer, stray obsolete import, fake tab mask, alternative calendar grid, custom glass substitute or new model/database changes.
2. Run available `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run build:web`, and relevant browser tests. State any unexecuted commands **NOT TESTED**.
3. Use Workflow A default guarded one-commit Git objects or Workflow B explicit opt-in. No Actions workflows, branch/PR or additional build-only commits.
4. Report source review, actually executed local tests, Vercel status for exact SHA, native Swift compile, physical iPhone, Android/web/PWA, accessibility and user visual approval separately. No false PASS.

## Current native/task checks
- Native SwiftUI graphical `DatePicker` for single and `MultiDatePicker` for multiple days; built-in month/year navigation. No hand-built 42-cell SwiftUI calendar/year-menu.
- Source Meals and Destination share `MealChoiceField` + system iOS `NativeValueMenu` **Toggle checks**, not oversized leading `Button` image. Copy Day only populated source categories, all selected by default, with no synthetic All Meals item; Copy destination multi; Move destination single.
- Copy/Move Food/Meal and Copy Day each use `FixedModal` with the top calculated 1 point above the actual header capsule, safely below the camera inset; expanded Total scrolls within the frame without changing height. Go to Date alone uses non-scrollable, content-sized large floating `calendar` presentation with X/title/Check and native system picker. Total outline matches Destination; meal/name/quantity/nutrient layout remains compact.
- Preserve the header-aligned `FixedModal` for Copy/Move, genuine native `NativeTabs` without fake occlusion, the **still-mounted and unhidden** header, safe-area geometry, Clear Day confirmation, and native UIKit dismissal lifecycle. Never re-add Copy/Move as floating bottom tasks or make Go to Date vertically scrollable.
- Preserve nutrients including nulls, exact source records on Copy, unique destination IDs, calendar dates without time-zone drift, fast/repeated taps, disabled/failed write recovery, screen-reader labels and scroll under many food entries.
- Browser date fixture uses `tests/browser/support/fixtures.ts`, not the CI wall clock. Run paired viewports/dark mode/contrast checks where possible.

## 3 November modal and theme regression gates
- iOS continuous rounded curves belong only to `FloatingModal` and `FixedModal` shells; cards, wrappers and controls must use circular corners across all platforms. Fallback modal corners are circular.
- X and Check/action circles must be identically sized and centered within both modal header sides, inset clear of the outer continuous curve. The fixed sheet top should be 1 point above the underlying header pill and at least 8 points below safeTop.
- Light theme `#F2F2F6` canvas and white cards; dark theme `#000000` canvas and `#1C1C1D` cards, with raised `#2C2C2D` fixed cards. **Blue accent and nutrition colors must be unchanged.** Screenshots from real web and iPhone remain pending.

## Screenshot regression gates — 1 November
- Native date selection must not render `DateCalendarFallback` when `FitmacrosCalendar` is missing; Expo UI's system graphical DatePicker is the supported fallback. Multi-date chips on an unlinked binary must remain removable; a native rebuild is required to verify MultiDatePicker.
- Copy Day must never insert an `All Meals` row. All available source categories should be selected initially, with each checked independently. The value label reports a count rather than a synthetic category.
- The native menu trigger text has fixed-width layout to avoid reanchoring when its count changes during selection; compare screenshots before/after toggles and require real iPhone confirmation.
- Compact modal headers, source/destination field labels and Today actions use purpose-specific smaller type, without global font changes or fixed accessibility font settings.


## 4 November interaction and measured-layout gates
- The fallback header renders current-route actions, never a delayed previous-route snapshot; check one-to-four, four-to-one and rapid interrupted transitions without stale taps or clipped pressed icons. Native SwiftUI header must not re-render due to unrelated parent scroll updates.
- The pill must publish measured layout top/height. FixedModal subscribes and uses that top minus one logical point, clamped to safeTop +8; previous calculated position is only fallback until measurement. Confirm coordinate-system parity with actual iOS devices and web viewports.
- Modal header controls keep mirrored 44-point hit boxes and opt out of optional long-press label expansion. Test X/Check first deliberate tap, feedback, disabled state, dismissal, double-tap, interrupted gestures and popup hit testing.
- Never restore old 90%-height FixedModal test fixtures. Native dates, meal Toggle behavior, five system tabs, neutral theme and original blue accent are protected. Static tests cannot certify physical devices.

## 4 November — calibrated clearance and whole-region glass feedback gates
- Geometry: modalHeaderSideInset receives shell radius, header row height, 44pt action size and optional calendar shell-to-row top padding. **Matched cross-modal rule without changing modal height:** FixedModal retains its 68pt fallback / 78pt native header, with derived internal top padding of 8pt / 0pt for visible clearance 16pt / 17pt. Calendar FloatingModal retains its 60pt header and outer 12pt top padding, with derived internal bottom padding of 8pt / 6pt for identical clearance. Both retain 44pt controls and the rounded-corner containment floor. Assert both modal consumers derive their insets from the same owner and retain mirrored 44pt controls/title alignment.
- Feedback: fallback standalone GlassControl scales its visible glass, icon and bloom using usePressPop. Fallback header action transforms one complete pressed 44pt region plus icon/bloom; the shared capsule itself and its hitboxes do not scale, and no individual glass capsules are introduced. Native SwiftUI uses a single system-owned interactive glass capsule without extra JS motion.
- Regression matrix: rest / pressed / released / rapid tap; light/dark; native iOS; iPhone web/PWA; Android; desktop; Reduce Motion/Transparency; Dynamic Type/safe area; interrupted gestures and first-tap reliability. Require actual visual bounds/frames and interaction evidence. Source regex checks, Vercel web build and device approval are distinct; unexecuted items remain NOT TESTED.

## Vercel typecheck follow-up — 4 November
- The main-source candidate `81578085e20eec45213200b1daef81a1bd28ca39` FAILED Vercel TypeScript with TS2448/TS2454 because FixedModal evaluated `modalHeaderSideInset(topRadius,headerHeight,headerActionSize)` before declaring the row dimensions. A mandatory regression assertion now enforces declaration-before-use. The follow-up must obtain a fresh exact-SHA build report; source inspection alone cannot turn this FAIL into PASS.

## 4 November screenshot corrective acceptance (latest)
- Exact user screenshots on the prior READY build show calendar FloatingModal 20pt clearance versus FixedModal 12pt on iPhone web. The replacement must use 16pt for **both** fallback shells and 17pt for **both** iOS-native shells while keeping 44pt tap slots and symmetric title alignment. The two outer shell shapes and the fixed sheet's measured top remain independent.
- Fallback header actions must use usePressPop.runAction to show whole action-region spring/bloom before navigation or sheet opening; pressed scale reaches the same 1.13 source target as GlassControl. The one-item header's glass material blooms without adding a separate capsule. No whole-pill resize and no native SwiftUI animation substitution.
- Positive/negative source checks and Vercel TypeScript/lint/build are required. Physical device/browser high-speed press/release, rapid tap, actual clearance measurement, reduced motion, safe area and visual acceptance are independent gates, unexecuted means NOT TESTED.

- Motion source gate: GlassControl and fallback Shell must reference the same 190ms glassActionFeedbackMs. usePressPop's nativeImmediate must be true only for genuine supported system glass; fallback iOS uses the fallback dwell unless Reduce Motion suppresses it. Verify deferred header commands cannot execute against a stale route. Only live press-frame evidence can certify visible bounce/glow.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.


</details>
