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
