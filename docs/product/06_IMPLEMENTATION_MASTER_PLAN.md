# 06 — Phased Implementation Master Plan
2026-10-18 · Authoritative working sequence for FitMacros Experience Lab. Implementation of the **UI application** begins only after planning is accepted; production is read-only.

## Overall execution rules
- Each increment uses the current separate lab GitHub \`main\` as truth; pin HEAD, inspect latest CI, preserve concurrent work, commit one coherent increment, and never force-push/reset.
- Every phase includes purpose, dependency, source ownership, delivered routes/flows, feature inventory keys, mandatory tests, genuine browser screenshots, explicit pending device evidence, and decision log update.
- Implement **shared foundations and state owners before screens**. Never ship an isolated visually appealing UI card with inert interactions as 'phase complete'.
- Establish a visual sample/review checkpoint early and validate motion on real phones later; creative decisions are delegated but rejected work cannot become the library baseline.
- Ship preview incrementally to existing separate Vercel Glass Lab when the entire web entry remains navigable and verified. Do not replace existing site with an unbuildable or incomplete placeholder.
- Maintain **source/tests/build/browser/PWA-install/native-device/visual** evidence classes separately. A phase may be source-accepted for sequencing while hardware gates remain open, but must disclose pending gates.
- All Phase 0–10 work is demo-only. Provider configuration, production release, billing and actual AI inference require separate explicit authorization.

## Phase 0 — Product audit, design/engineering contract and integration spike
**Objective:** eliminate unknown scope before UI commits. Status: planning authored; technical spike and stakeholder review not executed.
Deliver:
- Pinned production audit; feature/behavior parity matrix; PRD; UX spec; architecture; ordered master plan; updated \`AGENTS.md\` and skills.
- Identify precise production behavior for history-adjustment deltas, quota rules, template categories and recurring schedules; write source-linked edge case matrices.
- Spike framework compatibility: public SEO, authenticated web, PWA manifest/cache, Expo native project skeleton, consuming shared domain/tokens, responsive navigation and build scripts.
- Confirm new GitHub lab repo is separate from production and connect it to the existing Vercel project safely through supported Git integration.
Acceptance:
- Documents mutually consistent, actual routes and source references verified, no unbounded dependency decisions or copied secrets.
- Working local smoke build, tests, baseline deploy strategy and clearly marked unknowns.
- Source and runtime claims scoped truthfully. **No full app is claimed here.**
Gate: after Phase 0, the app stack and extension strategy can be locked; user approved general creative direction, not arbitrary framework workarounds.

## Phase 1 — Brand system, responsive shell and mock domain foundation
**Dependencies:** 0.
Deliver:
- One typed source of design tokens, light/dark/system, semantic nutrition and chart palette, glass/material variants, typography, density scale, icons and motion primitives.
- Shared reusable controls: Button/Pressable, TextField, segmented controls, rows, cards, bottom sheet/modal, media tile, progress ring, chart primitives, navigation shells, skeleton/error/empty, accessible toast.
- Core app model and deterministic versioned local data store with central selectors, clock/date, reset, multiple personas; domain tests cover one base serving, logging category/quantity, daily adjustment, date rules, weight and schedule occurrence.
- Desktop/phone/tablet app shell navigation with route placeholders that are explicitly not marked feature-complete; light/dark visual preview and component sandbox.
Acceptance: screenshots + interactive component states in both modes, keyboard navigation, reduced motion, provider-free runtime. No duplicated same-responsibility components. No hardcoded chart values inconsistent with ledger. CI and browser smoke pass.
Keys: SYS01, SYS02 foundation, SYS05 foundation, SYS06.

## Phase 2 — Full public website
**Dependencies:** 1.
Deliver: complete homepage, features/demo sections, pricing, about, methodology, article index and unique article detail, roadmap, careers, contact, support/FAQ/troubleshooting/status, privacy/terms/cookies and relevant public account information. Branded original visual composition, mobile/desktop/touch navigation, working in-page interactions, metadata/SEO.
Acceptance: every public URL/CTA is navigable, forms validate and clearly simulate submission, articles have direct links, no invented stats/endorsements, lighthouse/a11y and responsive screenshots. **Public surface can ship before authenticated completion**.
Keys: PUB01–PUB10, portions SUPPORT01–02.

## Phase 3 — Authentication, onboarding, session and early PWA install
**Dependencies:** 1–2 shell.
Deliver: complete simulated Google/Facebook/available Apple/email-link auth, returning user and error states; stepwise editable onboarding with targets/recommendations; full demo session/resume/logout; manifest/icons/splash/service worker and first home-screen installable **web app**.
Acceptance: public → mocked auth → onboarding → Today shell in one continuous journey, local persistence and reset, correct no-live-provider disclosures. Browser/PWA technical checks + installed PWA test on user device later. **Native binaries are not implied by PWA success.**
Keys: AUTH01–07, SYS03 early.

## Phase 4 — Today and daily ledger
**Dependencies:** 1,3.
Deliver: date picker/prev/next/return, nutrition hero with colorful macros, selected-day categorized log list, weight check-in, guidance sample from honest engine fixture/selector, add/adjust routes. No fixed calendar date.
Acceptance: changing date changes meals and totals; adding/removing log updates daily totals with correct categories; PWA/mobile/desktop layout works in light/dark.
Keys: DAY01–06, HIST01 groundwork, AN03 groundwork.

## Phase 5 — Food library, manual definition and Manage Meals
**Dependencies:** 1,4.
Deliver: dedicated Food/Quick Log existing library, recent/favorites/search; Create Food with one base serving and no meal category; reusable food editor; dedicated Manage Meals and meal composites, enable/favorite/edit/delete, premium/demo quotas.
Acceptance: save definition alone adds no log; save-and-log invokes two explicit commands; food edits do not change historic logs; saved foods and totals survive reload; Manage and Quick Log consume same components/selectors.
Keys: LOG01–02, FOOD01–06, MANAGE01–03.

## Phase 6 — Four AI capture experiences and shared Review/Edit
**Dependencies:** 1,4,5.
Deliver:
- Prominent Photo / Barcode / Voice / Text methods accessible from Food and +.
- Distinct camera/scan/record/transcript/text capture, meaningful mocked processing and permission/error/retry states.
- Shared high-fidelity Review Composer with optional photo camera/upload for all methods, fully editable details/ingredients/base serving/macros, date/category/servings, multi-item review, save definition vs log, explicit optional AI refinement diff, correction preservation and draft resume.
- Polished confirmation and navigation back to actual dated entry.
Acceptance (critical): all four independently traverse capture→review→log; no manual-create confusion; optional image never triggers silent inference; editing changes derived nutrition; no actual provider call; rapid cancel/retry/hardware keyboard stable; visual review of all five flow stages in light/dark.
Keys: LOG03–14.
Checkpoint: **the user's accepted five-stage design quality is the minimum bar for the final interaction**, not acceptance of inert screenshot replicas.

## Phase 7 — Auto-Log + Adjustment and historical correction
**Dependencies:** 4–6.
Deliver:
- Dedicated Auto-Log management, multiple occurrences per food with independent day/time/category/servings, exception handling, dedupe/disable/edit, paused/expired and missed states.
- Dedicated Adjustment: date navigation, record add/edit/delete; **production daily adjustment delta/override behavior separately identified and simulated**; safe snapshots and undo.
- Insights daily historical drilldown path without reinstating redundant History bottom tab.
Acceptance: scheduled duplicate not created, day changes reflect in Today & Insights, definition edit doesn't rewrite past events, adjustment totals and events independently correct. Source-linked edge cases tests.
Keys: AUTO01–04, ADJ01–03, HIST01, DAY04.

## Phase 8 — Insights, real derived charts, weight and Simulator/report
**Dependencies:** 4–7.
Deliver:
- Date-range trends and insights derived from real mutable sample ledger with target vs actual, adherence/consistency, weight progress, coaching/methodology and colorful accessible charts.
- Dedicated Simulator with scenario editor, what-if engine output (clearly demo fixture/model), full chart/summary/guide and **actual A4 PDF export** from same projection model.
- Weight records editable with coherent progress.
Acceptance: backfill a food into earlier date and verify exact changes in Today, Adjustment and Insights; chart ranges/units correct, color nonessential to comprehension, simulator does not write profile, export PDF numerically matches displayed output with expanded Guide; review dark/light charts.
Keys: INS01–04, AN01–04, SIM01–04, DAY05.

## Phase 9 — Settings, Premium and full secondary parity
**Dependencies:** 1,3,4,5,8; may run in small independent slices.
Deliver: Profile/targets/units/avatar, notification reminders, cookies/privacy, themes/accent, Premium trial/pricing/limits/subscription/restore, support/contact/feedback/help/legal/account deletion, Admin/Wiki **demo-restricted** and review fixtures.
Acceptance: all deep links work, state changes persist, account/cookie deletion demos don't call live services, mock billing cannot charge, plan-gated states correct, no forgotten reference feature. Close every inventory item or clearly accepted deferral.
Keys: PROFILE01–04, PREMIUM01–03, SUPPORT01–02, ADMIN01–02, AUTH03.

## Phase 10 — Installability, native shells and platform adaptation
**Dependencies:** 1–9 application parity.
Deliver:
- PWA production-grade manifest, icons, splash, service worker/offline/update strategy, home-screen navigation on iPhone Safari and Android Chrome, status bar and safe-area behavior.
- Expo/React Native iOS and Android shells with same mobile information architecture, real native navigation/screens and shared domain state/tokens; native-only capability ports for file/image capture, sheets, haptics, keyboard, safe-area and back.
- MacBook onboarding guide: clone separate repo; install Node/Expo/Xcode/Android Studio as needed; bundle identifiers isolated; simulator builds and device installation paths.
Acceptance: actual iPhone PWA install + session test, Android PWA install test, Xcode/iOS build + boot + navigation, Android build/APK + launch + navigation, correct theme and state. **If hardware access unavailable, mark this pending, never passed.**
Keys: SYS02–04, LOG04–06 platform cases, SYS06.

## Phase 11 — Independent complete-product validation and acceptance
**Dependencies:** 0–10.
Deliver:
- Automated parity audit linking each row to executable flow, screen, screenshot and explicit test evidence.
- Full public→auth→onboarding→Today→AI capture→review→log→historical Adjustment→Insights→Simulator→PDF→settings lifecycle on desktop, tablet, iPhone/Android web and installed devices.
- Performance profiling, bundle/runtime/memory budgets, accessibility/color-vision/reduced motion, error/offline recovery, security provider boundary review, design-direction comparison.
- Harden CI, documentation, source provenance/license, reproducible handoff and source-to-Vercel deployment link, release notes; classify all unresolved gates.
Acceptance: no missing approved feature, no fake integration claim, production untouched; visual quality explicitly accepted. Separate lab source and Vercel deployment correspond to verified commit. No production migration implied.

## Phase verification template (mandatory)
Every phase handoff includes:
1. Pinned input commit and delivered Git commit (no stale baseline).
2. Exact affected files, canonical owners, shared consumers, changed product rules.
3. Inventory IDs advanced and their states (source implemented vs browser/device verified).
4. Test commands/results, screenshot/device evidence and honest untested list.
5. Vercel deployment version/URL only if a verified deployment occurred.
6. Accessibility/performance issues and approved deferrals.
7. Updated ADRs/AGENTS/skills, technical debt, next dependency and continuation.
8. Feature parity and explicit no-production-write evidence.

## Critical acceptance scenarios to automate
- **S1** Create food "Chicken" at 100g/165 kcal; **no log exists** until Confirm & Log.
- **S2** Log 1.5 servings as Lunch on Oct 17, then 2 as Dinner on Oct 18; Today/Insights on each date return 247.5 and 330 kcal contributions, unchanged base definition 165.
- **S3** Edit Chicken's definition to 180 kcal; previous logs remain snapshots at 247.5 and 330 unless explicitly corrected.
- **S4** Photo/Barcode/Voice/Text produce independent draft capture but shared editable Review; optional actual image on all; refining AI cannot wipe manual corrections without approval.
- **S5** Multi-food text creates separate review items, confirms distinct log events in the same selected date.
- **S6** Auto-Log one food at Breakfast 07:30 1 serving and Snack 16:00 0.5 servings on chosen recurring days, exactly once per occurrence, no duplicates.
- **S7** Change past day via Adjustment and verify identical totals in Today/Insights + day breakdown; day adjustment layer independently coherent.
- **S8** Edit simulator scenario, reset, export A4 PDF and compare exact projection model numbers/Guide; profile targets unchanged.
- **S9** Change Light/Dark/System during review; keyboard, chart colors, data and navigation all remain intact.
- **S10** Navigate every public/auth/account/support/plan/admin demo route and verify meaningful actions or explicit simulation.
- **S11** Install PWA from Safari and Chrome, test standalone/back/offline; launch actual native test build only if available and record evidence.
- **S12** Verify separate new repo does not contain production env/provider keys or make live backend/checkout requests.

## Ordering optimization
To prevent long waits before seeing work on the phone, seed Phase 3 with a **real early PWA install**; finish all app content through Phases 4–9, then Phase 10 tests deeper platform parity and creates native binaries. Publish **coherent vertical increments** rather than an impressive initial homepage followed by empty panels.

## Current completion statement
At writing, Phase 0 planning documents are drafted; initial lab domain-foundation tests passed prior to these docs. Framework integration spike, final source reconciliation, browser builds, original new design, deployment, PWA and native/device gates are NOT yet implemented or validated. No progress from future phase may be inferred from plan text.
