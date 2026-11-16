> **ACTIVE 16 NOVEMBER 2026 — iOS-ONLY native hybrid authority.** This source follows `SHARED_COMPONENT_OWNERSHIP_CONTRACT.md`, `CANONICAL_SHARED_COMPONENT_REGISTRY.md`, `IMPLEMENTATION_PRESERVATION_REGISTER.md`, and the source-evidence ledger `IOS_ONLY_SHARED_COMPONENT_IMPLEMENTATION_LEDGER_2026-11-16.md`. Android/web/PWA UI and fallback visual parity work are superseded and retired from active Lab scope; nonvisual shared data/business code, Expo/Metro/native linking and original behavior must be preserved. Native tabs are Logs | Insights | Library plus system-prominent Plus, and Simulator is under Insights. General SwiftUI calendar, Logs-only weekly navigation and native DOB wheel are separate owners. Contextual glass, bottom floating glass and fixed non-glass are distinct semantic modal roles; accent Check/Today are native glass, not matte. A published Git commit is NOT Swift compilation, iPhone installation, native gesture QA or user approval. The former `NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md` is a historical reference where it conflicts with this authority. Workflow A guarded main, no force push; verify real build and device behavior before marking acceptance.

> **16 NOV 2026 — ACTIVE MANDATORY SHARED-COMPONENT RULE.** Read [Shared component ownership](SHARED_COMPONENT_OWNERSHIP_CONTRACT.md) before any UI work. **One canonical native iOS component per semantic role, reused by every relevant screen.** Pin main; identify the existing owner, all callers and any competing paths; fix the owner once; migrate/verify all consumers; no per-screen clones or silent native-to-RN fallback on iOS. Current scope is **native iOS-first within the Expo/RN + SwiftUI/UIKit hybrid**; preserve Android/web fallback without actively redesigning it. Missing native build or device evidence stays OPEN. This overrides contrary historical descriptions below.

> **14 NOV 2026 NAVIGATION/LOGS DATE OVERRIDE:** This dated plan describes historical source checkpoints, not the newly agreed architecture. Four ordinary tabs + one trailing system-prominent Plus (iOS 27), matching separate neutral fallback Plus; selected Logs date text blue. Refer to [current correction](NAV_PROMINENT_PLUS_AND_DATE_BLUE_2026-11-14.md). Native/device acceptance still open.

> **CURRENT 13 NOV 2026 NEW CORRECTIVE SOURCE AUTHORITY:** Phases 1–6 have a combined source checkpoint: Apple-owned five-position native tab bar, shared headers/menu/calendar/fixed-modal/forms/confirmation, native day-grid/accessible controls and premium fallback. Reject obsolete four+detached Plus assertions as historical; retain their chronology only. The implementation remains **UNTESTED on a rebuilt iPhone** and needs the 36-finding integrated screenshot/device/user acceptance campaign. [Phase 4–6 source completion](IOS_NATIVE_CORRECTIVE_PHASES4_TO6_2026-11-13.md) · [36-ID acceptance ledger](IOS_NATIVE_CORRECTIVE_36_FINDINGS_2026-11-13.md).

> **13 Nov 2026 current iOS source correction / NOT native accepted:** Replace the unaccepted four+detached blue Plus experiment with one OS-owned five-slot native `NativeTabs` bar, center Log action, and matched five-slot fallback. Preserve routes, actions, nutrition, data and iOS-native material. Calendar, native menu icons, Notifications fixed-modal height, source/destination centering and plain text actions are in the Phase 1 corrective source; iPhone/Xcode/Swift/visual results are still PENDING. Older conflicting navigation approval claims are historical. See [Phase 1 authority and remaining issues](IOS_NATIVE_CORRECTIVE_PHASE1_2026-11-13.md).

> **HISTORICAL / SUPERSEDED — DO NOT IMPLEMENT:** **13 November 2026 latest navigation correction:** User-approved four visible native main destinations (Logs, Insights, Library, Outlook) and a detached Plus, mirrored by a four-route fallback capsule and separate Plus. Widget Manager uses the canonical inset pill pressed feedback. This explicit decision supersedes any older five-tab requirements below. The [correction ledger](DETACHED_PLUS_WIDGET_HIGHLIGHT_2026-11-13.md) records source/QA scope; physical native/browser visual acceptance remains pending.

# Native-first Liquid Glass + shared fitmacros experience: audit and phased plan

## 12 November 2026 development-first sequencing override
Finish Phase 2 source reconciliation and Phases 3 shared design/motion, 4 premium fallback de-glassing, 5 reliability/performance, and 6 cleanup/engineering readiness **without an interim user visual approval round**. Prior Phase 2 physical-iPhone-before-Phase-3 and Phase 6 pre-completion visual acceptance prerequisites are superseded for implementation sequencing. A single final integrated campaign will perform native compile, real iPhone/Android/PWA, accessibility and user visual acceptance. Available engineering checks must continue throughout; no premature visual geometry tests. Do not relabel unexecuted checks PASS.

**Decision:** Explicitly approved by the user on 11 November 2026. **Status:** architecture / governance approved; full UI implementation and device acceptance NOT DONE. **Baseline:** `4ccc85fc231ef31f4b836180f1bb18bc587f7a9d`; re-pin live main before starting each phase. **Scope:** isolated `rkss25/fitmacros-glass-experience-lab` only; not `fitmacros-prod`.

## Unambiguous product direction
One premium fitmacros identity across native iOS, Android, desktop/mobile web and installed PWA. Share screens, information architecture, data, typography roles, color semantics, spacing, navigation destinations and functional outcomes. Share **valuable non-Liquid-Glass** animations and interaction logic when suitable: screen/data transitions, regular tap feedback, expand/collapse, charts and reorder. Do not downgrade fallback to a crude flat demo. Do not demand identical platform pixels, physics or native gestures.

**Native iOS:** prefer real Apple system SwiftUI/UIKit controls and default rendering, material, press feedback, animation, gestures and dismissal. Apple's standard Liquid Glass belongs to navigation/control layers, not arbitrary content decoration. Check actual Expo API support and linked native capability before custom extensions. Do not hand-build Apple's Menu, List, picker, sheet or Liquid Glass motion when platform equivalents are available.

**Fallback:** professionally designed and fully functional, with normal premium flat/opaque material and appropriate platform controls. No artificial Liquid Glass optics, animated refraction, halo/rim/bloom, native capsule scale imitation or custom spring timing just to resemble Apple. Keep ordinary shared motion and good feedback. A contextual floating menu is **not** a Settings/Library page list; separate semantic owners and presentation.

**Default ownership rule:** feature semantics/content/state shared; standard platform-native control owns its presentation and system interaction; cross-platform shared visual owns only common design semantics; fallback-specific rendering may differ only when capability/platform context warrants. No arbitrary one-size-fits-all feedback layer.

## Verification basis and limitations
Inspected latest GitHub source tree (540 entries; source pin above), active contracts/skills, test runners and the user-provided 41-finding audit / 61-owner inventory / 18-surface parity ledger (9 Nov), plus the four user-provided fallback screenshots. Older audit rows were captured before the current main and are **historical evidence requiring recheck**, not 41 newly verified runtime defects. No physical iOS build, actual simulator, browser session or Android/PWA was executed for this architecture/governance-only change. Vercel build status is not a visual test.

## Material architecture findings (verified from current source unless marked)
| ID | Priority | Owner | Finding / impact | Correction phase |
| --- | --- | --- | --- | --- |
| A-01 | P1 | `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `SHARED_UI_EXPERIENCE_CONTRACT.md`, `liquid-glass/SKILL.md`, related skills | Active instructions require fallback 1.13x glass/bloom and 190 ms delay, contrary to latest decision. | 0 |
| A-02 | P1 | `src/ui/Shell.tsx`, `GlassSurface.tsx`, `usePressPop.ts` | Fallback shell still simulates one animated glass header/material/glow; custom mechanics compete with native-first separation. | 2,4 |
| A-03 | P1 | `src/ui/SharedList.tsx`, `Shell.tsx`, `FormDropdowns.tsx`, `MealChoiceField.tsx`, `MealSection.tsx` | Page-list helpers `GroupedMenu/sharedMenuRowStyle` reused in contextual popups. Distinct platform roles incorrectly conflated. | 2,4 |
| A-04 | P1 | `MatteAction.tsx`, `useMattePress.ts`, `WidgetManager.tsx` | Custom 150 ms dwell and overlay plus separate reorder highlight can cause inconsistent/lingering feedback. User screenshots show prominent gray row states; causal runtime mechanism not yet proven. | 3,5 |
| A-05 | P1 | `scripts/verify-ui-parity-contract.mjs`, `tests/ui-parity-contract.test.mjs`, fallback-oriented app/browser tests | Hundreds of assertions lock specific experimental fallback glow/geometry/timing; premature test constraints actively resist redesign. | 0 |
| A-06 | P1 | `SharedList.tsx`, `MoreSheetContent.tsx`, `SettingsPage.tsx`, `app/(main)/library.tsx` | Page rows are shared RN views, not automatically native SwiftUI List; evaluate native component feasibility against density, scrolling and interactions. | 2,3 |
| A-07 | P1 | `ModalPresentation.tsx`, `GlassSurface.tsx`, `MoreSheet.ios.tsx` | Hybrid RN glass/button/gesture code is not equivalent to OS sheet/control ownership; migrate where safe, preserve task data/geometry without mandating custom optics. | 2 |
| A-08 | P2 | `NativeAdaptiveHeader.ios.tsx`, `NativeValueMenu.ios.tsx`, `NativeActionMenu.tsx`, `DateCalendar.ios.tsx` | Real Apple-backed controls already exist. Preserve them and verify default APIs; consider native system grouping/toolbar instead of custom header dynamics. No current device proof. | 2 |
| A-09 | P2 | `interactionMotion.ts`, `MetricTile.tsx`, `DayCarousel.tsx`, `WidgetManager.tsx` | Valuable ordinary shared motion must be inventoried and preserved, not removed in a blanket simplification. | 3 |
| A-10 | P1 | Current QA evidence ledger and test suite | Browser build/lint source PASS from previous release does not prove iPhone native optics or screenshot acceptance; require separate platform observations. | 5,6 |

## Existing accepted behavior not rescinded
- Five native iOS `NativeTabs`: Logs, Insights, +, Outlook, Library; no second tab bar.
- Genuine graphical native date selection, compact native Toggle options, source/destination semantics; no synthetic All Meals item.
- Copy/Move/Copy Day task logic and current FixedModal placement intent: header remains mounted; protect camera safe area, 44pt actions, title/drag separation and actual data.
- Blue fitmacros accents `#007AFF` / `#0A84FF`, FoodNoms-inspired neutral theme separation, nutrient/meal palette; restrained semantic typography, not blanket bold.
- Nutrition/food source identity, 37-nutrient integrity, persistence, simulator PDF/source computation, voice permissions, local demo-only boundaries.
- Previous fallback whole-capsule growth was accepted historically on 7 November, **but is explicitly superseded 11 November** by native-first cross-platform experience direction. It is recoverable from Git, not a current UI mandate.

## Phase 0 - governance cleanup and test de-locking (this approved activity)
**Changes:** update all current authority entrypoints, relevant agents and skills; mark historical contrary instructions as non-authoritative; retire obsolete fallback visual-contract tests/verifier; retain domain/business and actual safety tests. Publish an exact deletion manifest and Git rollback SHA. No app/src/UI implementation changes in Phase 0. **Exit:** active docs agree; premature fallback constraints no longer gate builds; source-only checks correctly classified; new report and handoff available.

## Phase 1 - semantic component/consumer inventory
**Scope:** review every entry of 61-component inventory against CURRENT source. Map semantic roles (page list, contextual menu, selector, navigation, regular button, system glass, modal, card, chart), exact native iOS / fallback owner, data/action owner, existing tests, visual examples and accessibility. Explicitly classify capability/OS exceptions, not arbitrary visual parity. **Exit:** approved role map, migration sequence, risks, no unapproved component restyle. **Dependencies:** Phase 0.

## Phase 2 - iOS-native controls and Liquid Glass correctness
**Priority:** system NavTabs, header actions/toolbar, menu/context menu, native List/Form/Section feasibility, sheets/popovers/confirmation, date/pickers, action buttons, native scrolling/safe area and Reduce Transparency. Verify relevant Expo SDK 58 APIs and linked binaries before replacing RN wrappers. Prefer Apple's default visual/interaction behavior and isolate native bridge only when necessary. Keep domain callbacks and approved task relationships. Native pages may retain shared RN content where system UI is not warranted. **Exit:** each surface uses verified system ownership or a documented necessary exception; compile evidence and device matrix required for ACCEPTED status. No visual acceptance from source patterns alone.

## Phase 3 - shared design and non-glass experience
Extract/preserve screen hierarchy, approved spacing/typographic roles, color tokens and purposeful shared motion: chart/data transitions, page navigation semantics, regular tap/selection feedback, expand/collapse, list reorder, scroll continuity. Remove competing timing owners only after inspecting every consumer and preserving functional state. **Exit:** same information/actions and comparable interaction quality across environments, not matching Apple glass pixels.

## Phase 4 - premium fallback without fake native Liquid Glass
Remove imitation optics/blur/refraction/halo/bloom and glass-only springs from fallback header, action buttons, menus and sheets. Keep polished neutral materials, consistent colors, readable text, accessible feedback and shared ordinary motion. Contextual menu gets its own simple role, NOT page ListGroup rendering. No blanket flattening of cards, loss of premium design, or deletion of real features. **Exit:** fallback looks like fitmacros, not a fake iOS screenshot; meaningful screenshots and click paths reviewed.

## Phase 5 - interaction reliability and performance
Reproduce first-tap misses, sticky/gray highlight, icon disappearance, flicker, popup jumping, gesture capture, queued duplicate events and stale-route closures across iOS and fallback. Verify press/cancel/scroll/long-press/reorder cycles, Reduce Motion, Reduce Transparency, dynamic text, touch/keyboard/VoiceOver/TalkBack. Distinguish confirmed root causes from hypotheses; remove workaround timers only with real evidence. **Exit:** one action per deliberate tap; no visual ghosts or race; animations respect platforms.

## Phase 6 - acceptance, cleanup and production-ready continuation
For each mapped role and the original 41 historical findings, record source fixed / actual executed test / screenshot-video / physical iOS / fallback device / user accepted separately. Check TypeScript, lint, build, relevant functional tests; keep durable, approved functional regression tests only. Retire dead UI code by dependency evidence, not guessing. Update decision/preservation maps, cleanup ledger and new-session handoff. **Exit:** no OPEN P1 without explicit blocker; user accepts actual rendered UI. Unavailable device tests remain PENDING.

## Test policy effective now
No routine visual-contract test on each UI iteration. Do not lock exploratory fallback sizes, radii, glow, timing or internal component JSX by regex. Use manual rendered review and interaction sessions during exploration; preserve automated domain, persistence, safety, permissions, source-specific functional and workflow protections. Add stable visual regression automation **only after explicit user acceptance** and when risk/benefit justifies it. Typecheck, lint and web build remain engineering gates. An actual failing test must be diagnosed for relevance before changing good UI to satisfy it.

## Verification / acceptance matrix
- Current GitHub source and changed-file diff: exact SHA recorded.
- Architecture documentation and skills: source inspection, link checks if runnable.
- TypeScript / lint / build: results only from real execution (e.g. Vercel logs).
- Browser desktop/mobile/PWA, Android, native iPhone, Swift compile: NOT TESTED unless observed on exact SHA.
- User visual approval: PENDING for all new native/fallback outcomes.
- Rollback: pre-cleanup source `4ccc85fc231ef31f4b836180f1bb18bc587f7a9d` is preserved in Git history.

## External references (research, not automatically executable guarantees)
- Apple: https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass
- Apple HIG: https://developer.apple.com/design/human-interface-guidelines/materials
- Expo SwiftUI: https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/
- Expo native Menu: https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/menu/
- Expo native List: https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/list/
- Expo ContextMenu: https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/contextmenu/
- Expo BottomSheet: https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/bottomsheet/

## Phase 2 source implementation checkpoint — 11 November 2026

Following user approval to complete Phase 2 implementation before device testing, Phase 2's **source implementation is prepared** with Apple's system controls in safe native roles and individually documented exceptions where the shared task editor cannot safely become a generic sheet. See [Phase 2 native ownership implementation and iPhone device QA](PHASE2_NATIVE_SYSTEM_OWNERSHIP_2026-11-11.md) and [device test matrix](PHASE2_IPHONE_DEVICE_TEST_MATRIX_2026-11-11.md). This source checkpoint **does not** satisfy the Phase 2 real-device acceptance exit: native build, Liquid Glass rendering, iPhone interactions and user approval must remain PENDING until evidenced. Native iOS Settings/Library grouped lists and simple Notifications are now system-owned at source level; custom multi-step task modals remain a deliberate, documented exception. Phase 3/4/5/6 remain separately planned. No fallback redesign or optical de-glassing was performed as part of Phase 2.

## Phase 4 implementation sequencing update — 12 November 2026
The Phase 4 fallback source migration is implemented as a bounded checkpoint described in [Phase 4 material completion](PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md). Legacy fake rim/halo assets and CSS web backdrop blur are retired in favor of opaque role-based chrome and a simple neutral scroll veil. Ordinary contextual/popup timings replace fallback glass physics, while native Apple system controls remain untouched. This marks **source implementation**, not screenshot, physical-device or user acceptance. Complete Phases 5–6 and then run the integrated acceptance campaign.

## Phase 5 source implementation update — 12 November 2026
The source corrective implementation is recorded in [Phase 5 reliability completion](PHASE5_INTERACTION_RELIABILITY_COMPLETION_2026-11-12.md): one interruption/Reduce Transparency listener owner, stationary fallback nav tap targets outside the animated premium capsule, bounded scroll-derived renders, title-only centered popup drag, hidden-until-measured anchored popups, guarded dismiss and food-log save callbacks. Do **not** interpret source review as proof of "no tap misses" or measured FPS. The original Phase 5 EXIT still requires real functional/device/user evidence, intentionally deferred to the combined final campaign after Phase 6 source readiness. Old testing instructions that demand visual-source regex checks are superseded.

## Phase 6 source audit and integrated acceptance checkpoint — 13 November 2026
[Final source ownership and original UI-001–UI-041 traceability](PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md) replaces speculative claims of universal visual parity with one current owner/consumer map and an explicit SOURCE/EXECUTED TEST/DEVICE SCREENSHOT/USER ACCEPTED matrix. Native Apple Liquid Glass and fallback premium ordinary motion remain intentionally different. The source cleanup retires inactive MoreSheet presentation branches, shares destructive confirmation gating, repairs stale tests based on actual code and updates current docs/skills. This does **NOT** satisfy the original actual iPhone/fallback/user acceptance exit, which remains pending until a real campaign follows the report.
