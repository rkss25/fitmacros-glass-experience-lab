# Glass Lab — Current Quality Gates

**Authority:** [active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md) and [latest decision-to-source preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). Every change must respect the Workflow A (default) or Workflow B (requires explicit user selection). No rollback-by-document or false PASS.

## Required checks for every release

1. **Pin live main** Git commit/tree; inspect complete affected files and all consumers, including native and fallback forks. Never start from an older SHA as if it were current.
2. **Preservation/diff check:** Compare candidate to pinned main, classify every changed path, reject unapproved app/domain/native/asset/dependency changes during governance-only work, and verify neither upstream workflow skill nor `fitmacros-prod` was changed. Keep clear no-deletion manifest.
3. **Governance check:** Run `npm run governance:verify`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, and `npm run audit` in an actual supported environment when available. The governance script checks active pointers, current design signals, historical banners, Markdown links and protected skill/source ownership; tests include positive and negative cases.
4. **Product/test check:** Run `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web`, `npm run test:browser` where executable, including relevant regression tests. Report **NOT TESTED** rather than invent results.
5. **Release:** One detached Git-object candidate, one-parent, complete blobs/tree, review changed files, recheck current main, **one guarded non-force fast-forward**, verify exact published SHA and existing Git-linked Vercel deployment. No branch/PR/Actions/extra cloud deployment pipeline.
6. **Separate outcome ledger:** SOURCE REVIEW / STATIC ASSERTIONS / TYPESCRIPT / ESLINT / UNIT / APP / BROWSER / VERCEL / SWIFT COMPILE / PHYSICAL IPHONE / ANDROID / PWA / A11Y / USER VISUAL ACCEPTANCE; each PASS, FAIL, NOT TESTED or PENDING from real evidence.

## Source preservation invariants

- Exactly one native UIKit five-slot navigation (Logs, Insights, +, Outlook, Library), one SwiftUI interactive header glass capsule, system-native iOS date/Toggle controls; no independent native fake glass surfaces.
- Copy/Move/Copy Day FixedModal with persistent unhidden header, measured top minus one logical point and safe-area clamp; Go to Date content-sized non-scrollable FloatingModal calendar, with X/title/Check/Today draft. No obsolete fixed percentage heights or 650pt generic tasks.
- 44pt mirrored modal actions and **cross-modal** matching 16pt fallback / 17pt native visible clearance, while 68/78pt FixedModal and 60pt calendar header row heights remain stable. Continuous Apple curves only on native modal shells; fallback and ordinary content circular.
- Every fallback header (1–4 actions) must animate its **entire visible capsule**, icons, halo/rim and **one full-surface glow**, under existing `usePressPop`/190ms lifecycle. Keep stable separate 44pt hit targets and route-safe commands. Native system glass and browser Share behavior are protected. Per-icon circles and icon-only feedback are prohibited.
- Neutral FoodNoms-inspired light/dark surfaces; fitmacros blue accent #007AFF/#0A84FF; nutrient/meal semantic palettes and nutrition snapshots unchanged.
- Shared MealChoiceField/Toggle rows; Copy multi, Move single, Copy Day populated categories/all initially selected, no All Meals; true native graphical DatePicker/MultiDatePicker.
- No unrequested changes to domain code, persistence, production resources, dependencies, navigation, icons, onboarding or authentication.

## User-acceptance and remaining device gates

Measure rendered FixedModal and FloatingModal X/Check side/top gaps, title centering, curves, safe-area, larger text, dark/light and reduced transparency/motion. Compare standalone floating glass and single/multi-action header press at rest, press, release, repeated/interrupt taps, first-tap reliability and stuck glow. Validate native Swift compilation/physical iPhone and Android/web/PWA separately. A web Vercel READY does **not** certify native Liquid Glass optics or user visual acceptance.

## Historical and reproducibility policy

The complete former quality-gate log, including old failed deployments and superseded geometry rules, is [preserved verbatim](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md). No prior failed test is relabeled PASS. New governance and source checks cannot substitute for native or rendered interaction evidence.

## 6 November — whole-capsule motion correction gates
- **All fallback action counts (1–4):** One shared capsule material scales uniformly at 1.13x with the icons, rim, halo and an entire-surface shine layer. No stationary multi-action shell, 38pt per-icon press region, independently glowing icon wrapper, or extra glass surfaces. The width morph remains unchanged, with visual overflow and inner icon clipping kept separate.
- **Hit testing:** Each action retains one independently accessible fixed 44pt transparent Pressable overlay, outside the visual transform, while the visible glyphs belong to the animated capsule. Verify bounds before/while pressed and on release; no layout shifts or missed taps.
- **Menus:** supported native iOS only uses system SwiftUI Menu inside the system capsule; reduced-transparency iOS joins web/Android fallback RN popup. No hybrid native MenuView nested in fallback controls. Functional open/close state prevents rapid queued taps reopening a stale menu. Share/clipboard remain immediate to preserve browser user activation.
- **Browser checks:** Logs four actions plus Insights, Outlook and Library single actions; source geometry for future two/three actions; one persistent header, old-route actions absent, same full-surface growth/glow for all counts, stable hit targets, no per-icon circles, rapid taps, interrupted/reduced-motion resets, light/dark, web/PWA/Android/native separations.
- Distinguish source regex / TypeScript / ESLint / unit / Playwright / Vercel READY / physical iPhone and user visual acceptance. Unexecuted gates = NOT TESTED. Regression tests must not revive obsolete cross-route actions.

## 7 November — modal geometry and first-tap gate
- For widths 320/375/390/428/560/768 and safe-area top insets 0/20/44/47/59/62, calculate each modal header's rendered top and mirrored side clearances. Match fallback **16pt** and native **17pt**, with 44pt controls and centered titles; independent corner radii are allowed.
- FixedModal uses title-only PanResponder on all platforms; X/Check are outside the drag owner, remain 44pt hit targets, and neither modal height nor fixed measured top changes. Floating calendar X/Check behavior remains unchanged.
- Existing Playwright viewport scenarios should additionally compare both modal shell/action bounding boxes and verify one deliberate tap closes/saves (where enabled). Required source assertions and negative checks run before publication; browser/device testing is NOT TESTED unless actually executed.
- Preserve the now USER ACCEPTED full-capsule fallback header and native SwiftUI system glass. Native iOS/Android and user approval of modal alignment remain independently pending.

## 7 November — regression health source checks
- Verify actual modal `GlassControl` X with long-press preview disabled; old `SystemGlassAction` assertions must not require restoring the previous button.
- Verify food editor `savePending` duplicate-submit guard, awaited ID-preserving `updateEntry` and current confirm props. Negative mutation tests must detect removing these protections.
- Bounded manual source assertion execution is **SOURCE CHECK**, not `npm run test:app`; full npm, Playwright, physical iPhone, Android, accessibility and modal visual acceptance remain NOT TESTED/PENDING until independently executed.

## 7 November — Android Voice and in-app resources development gates
- Source contract: `NativeSpeech.android.ts` uses existing Expo speech recognition Android service/permission, generation-guarded async start, native-inactive check, end-serialized retry, abort/cancel, AppState background and teardown listener cleanup. `LoggingModal.tsx` routes Android to it; iOS UIKit sequencing and web browser speech remain intact.
- The existing app config speech-recognition plugin must remain. No additional package, native manifest mutation, background recording, AI nutrition estimator or cloud voice provider may be introduced implicitly.
- Pages routes must resolve to actual Lab screens, Help uses in-app destinations with accurate semantics and no fake support links, About accurately describes offline/demo limits; appearance copy cannot claim old porcelain/charcoal palettes as current.
- Run source assertions and negative regressions plus available TypeScript, ESLint and Expo web build before accepting a candidate. **A web build cannot prove the Android SpeechRecognizer exists on a particular device**. Android permission/service availability, retry, background handling and browser/native voice UI remain NOT TESTED until real native QA.


## 9 November — grouped-list and flicker regression gate
Compare the same Library / Settings Pages / More / fallback header menu / field options / Copy-Day meal choices with Widget Manager. Expect one outer contour with straight internal dividers and a rectangular pressed row surface that does not flash opaque background on touch down/up. Verify default text regular and selected options by check instead of a 700-weight jump. On supported iOS, retain genuine system menu presentation. At 320/375/390/428/768px, test pointer-down held opacity and unchanging row base, one-tap navigation, rapid taps, menu re-open/close, mixed menu actions, checkbox state, header same-width route transitions and 1→4 morph. A browser regression spec has been added but NOT EXECUTED; native iOS, Android, PWA and user visual confirmation are NOT TESTED.


## 11 November — native-first Glass Lab simplification (source-stage)
Current user priority: genuine iOS Liquid Glass first, fallback behavior aligned without copying Apple optics. Correct native SwiftUI header 1–4 slot geometry; keep single glass capsule, five NativeTabs positions, system menus/graphical DatePicker, native context menu, More BottomSheet and modal continuous shells. Fallback anchored menus do not use full-popup pan/elastic scale; dirty discard uses the same in-sheet confirmation as iOS; fallback food long press uses Pressability (scroll cancels) rather than a manual timer. Shared action feedback, grouped list contours, neutral role colors and restrained selections are updated without nutrition/backend/schema changes. Reference: [41-item source progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md). Real native device, iOS Reduce Transparency, web/Android/PWA screenshot, accessibility, rapid tapping, full npm tests and user acceptance are **NOT TESTED** unless individually verified later. Source changes are not final visual acceptance. Workflow A only; no deletions.


## 11 November — post-commit Vercel lint corrective
The native-first candidate `370cbba78369ed0da7c458a75dbb285968f5e836` passed its deployed `tsc --noEmit` gate but failed ESLint `--max-warnings 0` due to one unused `flatSelectionColor` import in `src/ui/Shell.tsx`, left behind after DesktopSidebar adopted the shared `MatteAction` selection owner. Remove the unused import only; retain the intended shared selection behavior and all source/native/fallback corrections. This is a build-blocker repair, **not** runtime acceptance. Full source tests, native device and visual/browser acceptance remain pending.
