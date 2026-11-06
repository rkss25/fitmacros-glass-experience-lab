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
- Fallback glass entire control/pressed header region, icon and bloom share `usePressPop`, 190ms timing where appropriate. Stable capsule/hitboxes, system-native glass motion, synchronous browser Share user activation. No obsolete icon-only feedback or whole-header scaling.
- Neutral FoodNoms-inspired light/dark surfaces; fitmacros blue accent #007AFF/#0A84FF; nutrient/meal semantic palettes and nutrition snapshots unchanged.
- Shared MealChoiceField/Toggle rows; Copy multi, Move single, Copy Day populated categories/all initially selected, no All Meals; true native graphical DatePicker/MultiDatePicker.
- No unrequested changes to domain code, persistence, production resources, dependencies, navigation, icons, onboarding or authentication.

## User-acceptance and remaining device gates

Measure rendered FixedModal and FloatingModal X/Check side/top gaps, title centering, curves, safe-area, larger text, dark/light and reduced transparency/motion. Compare standalone floating glass and single/multi-action header press at rest, press, release, repeated/interrupt taps, first-tap reliability and stuck glow. Validate native Swift compilation/physical iPhone and Android/web/PWA separately. A web Vercel READY does **not** certify native Liquid Glass optics or user visual acceptance.

## Historical and reproducibility policy

The complete former quality-gate log, including old failed deployments and superseded geometry rules, is [preserved verbatim](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md). No prior failed test is relabeled PASS. New governance and source checks cannot substitute for native or rendered interaction evidence.

## 6 November — focused header motion correction gates
- **Grouped fallback:** 44pt common capsule retains its original width morph and clipping for shape integrity; the inner visual is `Math.floor(44 / 1.13) = 38pt`, so the scaled region fits without clipping. No individual standalone glass capsules, no icon-only growth, stable 44pt Pressable.
- **Single fallback:** the entire original glass-material/rim/halo/icon/bloom scales coherently at 1.13x, within a wrapper with visible overflow. Its layout slot and hitbox do not change. Feedback is restricted to the current route/action, and cancel/reset runs on route or material-owner changes.
- **Menus:** supported native iOS only uses system SwiftUI Menu inside the system capsule; reduced-transparency iOS joins web/Android fallback RN popup. No hybrid native MenuView nested in fallback controls. Functional open/close state prevents rapid queued taps reopening a stale menu. Share/clipboard remain immediate to preserve browser user activation.
- **Browser checks:** Logs 4 actions, Insights edit, Outlook configure, Library create; one persistent host; old-route actions absent; single capsule overflow visible, grouped region bounded; tapped, released and interrupted states, first-tap and repeated-tap recovery. Record light/dark, 320–560pt widths, Reduce Motion, PWA, Android and native device separately.
- Distinguish source regex / TypeScript / ESLint / unit / Playwright / Vercel READY / physical iPhone and user visual acceptance. Unexecuted gates = NOT TESTED. Regression tests must not revive obsolete cross-route actions.
