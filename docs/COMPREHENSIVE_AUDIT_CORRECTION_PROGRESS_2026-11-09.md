> **HISTORICAL / NOT CURRENT VISUAL AUTHORITY (11 November 2026).** This document records an earlier source audit, design experiment, status or implementation. It does not override the user's newer [native-first, shared premium experience architecture](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), active [shared UI rules](SHARED_UI_EXPERIENCE_CONTRACT.md), or current [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). In particular, old fallback glass imitation, 1.13x bloom, 190ms dwell and premature visual lock-tests are superseded. Preserve factual historical evidence; inspect live code and later user approvals before implementing.

# 9 November 2026 — comprehensive audit correction progress (NOT completion)

**Audited base main:** `224caa7c0b040678ccbfe2fa7e6e4cbf59c5dfd5`; **base tree:** `b8f15011821f584b69a951ba6f47b426b5b1532c`. Seven user-provided Foodnoms screenshots were independently decoded from the verified ZIP; they are reference material, not typography specifications. The audit source register contains 41 items (19 P1 and 22 P2) and the component inventory has 61 rows.

## Phase 1 — governance/test corrections included in this commit

Reconcile the two active skill conflicts (fallback whole-capsule motion and five native tabs), remove the obsolete detached-Plus source comment, update the stale canonical header/Share and MoreSheet source tests to follow current owners, and change the form typography test to assert semantic ownership instead of a hardcoded weight. Add three governance negative-mutation checks. These are **source/test changes only**, not a new UI design. No UI component behavior, protected navigation/header/modal/date/data code, dependencies, native modules or workflow A/B skills are intentionally changed. Deletions: **NONE**.

**Scope of candidate implementation:** UI-027, UI-028, UI-029, UI-030, UI-031, UI-032, UI-040, with UI-033 only partially addressed by added static negative mutations. At the completion of Phase 1, 33 other items were still open; this is historical stage-one evidence, superseded by the dated source-stage update below. Do not interpret this stage as closure of UI-001–UI-041.

## Execution and evidence

GitHub tree/diff/targeted source checks were performed through the connected GitHub API. The candidate is a one-parent fast-forward delta of the pinned main. Native iPhone, reduced-transparency iOS, Android, installed PWA, browser screenshots, actual tap/drag recordings, TypeScript, ESLint, npm app/unit tests, web build and user visual approval are **NOT TESTED** at this stage. Source assertions are not equivalent to executing tests. Independently reviewed QA is also NOT TESTED (same executor).

The following commands remain unexecuted: `npm run governance:verify`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run audit`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web`, `npm run test:browser`.

## Required next phase (not automatically approved numerical styling)

Produce comparable current-fitmacros light/dark visuals for one grouped-list/menu grammar: one outer shared fallback surface, subtle straight internal dividers, aligned supporting/trailing values and check states, restrained ordinary labels, clear selected-vs-pressed distinction, preserved justified metric/heading weight, existing chartText/widgetText, and real Apple-native menus untouched. The audit proposes this direction but does not license exact type measurements, blanket radii or weight replacement. Then migrate the 61-inventory consumers by owner, reproduce source-level gesture/tap/flicker risks before changing accepted motion, and run real six-platform QA with separate user visual acceptance.

## All 41 IDs — current source-stage disposition (updated with grouped-row correction)

| ID | Audit topic | Truthful source-stage status |
|---|---|---|
| UI-001 | Grouped-list label weight | SOURCE CORRECTED: ordinary shared labels regular; rendered acceptance pending |
| UI-002 | Settings vs list row anatomy | SOURCE CORRECTED: Settings navigation reuses ListRow; rendered acceptance pending |
| UI-003 | Dropdown selected weight | SOURCE CORRECTED: fallback dropdown selected check instead of bold; visual pending |
| UI-004 | Fallback disconnected option pills | SOURCE CORRECTED: one fallback GroupedMenu contour and dividers; visual pending |
| UI-005 | Meal choice persistent fill/check | SOURCE CORRECTED: transient pressed plane versus persistent check; device QA pending |
| UI-006 | Header fallback row grammar | SOURCE CORRECTED: fallback header menu uses grouped rows; native retained; QA pending |
| UI-007 | Meal context row grammar | SOURCE CORRECTED: meal context menu uses grouped rows; tap/hold QA pending |
| UI-008 | Native More vs fallback host | SOURCE REVIEWED: native and fallback share MoreSheetContent; host/gesture device parity pending |
| UI-009 | Dirty confirmation parity | SOURCE CORRECTED: one inline discard confirmation on iOS and fallback; QA pending |
| UI-010 | Food label role difference | SOURCE CORRECTED: shared food-name role and neutral subtitle across presentations; QA pending |
| UI-011 | Nutrition trailing-value emphasis | SOURCE CORRECTED: informational nutrient values regular and tabular; QA pending |
| UI-012 | Widget/form heading roles | PARTIAL SOURCE CORRECTION: ordinary rows calmer, widget/section headings remain semantic; QA pending |
| UI-013 | Food search neutral metadata | SOURCE CORRECTED: search metadata uses semantic neutral tokens; QA pending |
| UI-014 | Camera selector local green | SOURCE CORRECTED: camera mode selected uses shared neutral selection; device QA pending |
| UI-015 | Direct opacity feedback roles | PARTIAL SOURCE CORRECTION: shared CTA/chip/desktop feedback; other controls require audit |
| UI-016 | Immediate/no-feedback matte rows | PARTIAL SOURCE CORRECTION: widget section/add and food actions opt in; other screens pending |
| UI-017 | iOS matte dwell difference | SOURCE CORRECTED: RN matte iOS/fallback dwell unified; device QA pending |
| UI-018 | Header width/opacity flicker risk | SOURCE CORRECTED: header glyph dim only on width changes; video QA pending |
| UI-019 | Queued glass repeated commands | PARTIAL SOURCE CORRECTION: duplicate header menu command suppressed; tap QA pending |
| UI-020 | Anchored menu reposition risk | SOURCE CORRECTED: anchored menus do not inherit elastic scale/height reflow; QA pending |
| UI-021 | Whole-popup gesture responder | SOURCE CORRECTED: anchored options no longer inherit whole-popup drag handler; QA pending |
| UI-022 | Large text/touch/a11y coverage | OPEN: source/runtime/visual QA required |
| UI-023 | iOS reduced transparency runtime | OPEN: source/runtime/visual QA required |
| UI-024 | FixedModal geometry/first tap | OPEN: source/runtime/visual QA required |
| UI-025 | Widget reorder ghost risk | OPEN: source/runtime/visual QA required |
| UI-026 | Food long-press/scroll race | SOURCE CORRECTED: fallback food long press uses Pressability and scroll cancellation; QA pending |
| UI-027 | Active design skill contradicts accepted capsule | SOURCE CORRECTED: skill authority aligned; executable QA pending |
| UI-028 | Adaptive skill stale four-tab reference | SOURCE CORRECTED: five native tabs in skill authority; executable QA pending |
| UI-029 | Old canonical feedback test | SOURCE CORRECTED: header feedback test follows source; executable QA pending |
| UI-030 | Old interaction/Share test | SOURCE CORRECTED: interaction/Share test follows source; executable QA pending |
| UI-031 | Old MoreSheet test assumptions | SOURCE CORRECTED: More owner tests follow shared content; executable QA pending |
| UI-032 | Typography test freezes numeric weight | SOURCE CORRECTED: typography assertion semantic; executable QA pending |
| UI-033 | No runtime visual regression gate | PARTIAL SOURCE CORRECTION: added native-first source and web browser regressions; visual gate pending |
| UI-034 | Distinct native menu contexts | SOURCE REVIEWED: two native menu APIs serve different justified contexts; device QA pending |
| UI-035 | Desktop adaptive nav feedback | SOURCE CORRECTED: desktop sidebar shares MatteAction feedback and neutral selection; QA pending |
| UI-036 | Chart guide tone roles | SOURCE CORRECTED: chart guide tones use semantic line and muted text; visual QA pending |
| UI-037 | Empty-state CTA feedback role | SOURCE CORRECTED: empty Create CTA uses shared press owner; visual QA pending |
| UI-038 | Food search filter weight | SOURCE CORRECTED: food search filter selected weight is restrained; visual QA pending |
| UI-039 | Modal X/Check first-tap verification | OPEN: source/runtime/visual QA required |
| UI-040 | Detached Plus source comment | SOURCE CORRECTED: current system fifth Plus comments; executable QA pending |
| UI-041 | Chip selected label weight | SOURCE CORRECTED: chip selection uses accent/material, no 700-weight jump; visual QA pending |

For original evidence classification and detailed repro, use the user-supplied `fitmacros_inconsistency_register_2026-11-09.csv` and audit PDF/Markdown. User-supplied Foodnoms screenshots are not part of this Git repository.


## 9 November afternoon — grouped rows and pressed-feedback source correction

**Fresh starting main:** `06231a472410b681f1c2e7fbad75c9539e063e26`. This increment repairs the user-confirmed mismatch between Widget Manager's straight separators and Library/Settings/More/menus' individually rounded rows. The canonical owner is `SharedList` (`ListSection`, `ListRow`, `GroupedMenu`, `sharedMenuRowStyle`), with `MatteAction` owning a rectangular resting fill plus ONE transient pressed-opacity overlay for grouped rows. Equivalent fallback consumers migrated: Library and its detail, Settings Pages and single settings links, More content, header action menus, food Copy/Move/Delete menus, ordinary field dropdowns, multi/single meal selection, and Widget Manager's available rows. Native SwiftUI Menu/ContextMenu/Toggle are **not** replaced; outer card/menu curves remain rounded. Ordinary list labels are regular; important headings and metrics remain intentionally different. No color/accent or domain changes.

Source-level flicker safeguards: stopped same-width header routes from resetting glyph opacity to 0.65; deduplicated an in-flight fallback More/Create menu command while retaining whole-capsule growth, fixed 44pt targets, current-route guards and synchronous browser Share; eliminated selected-choice persistent matte pressed fill; unified the 150ms React Native matte press dwell across iOS/fallback while retaining system-native immediate feedback for SwiftUI controls. These are **source-level corrections**, not measured proof that all flicker/tap defects are gone.

**Still required:** execute `npm run governance:verify`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run audit`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web`, `npm run test:browser`; capture comparable dark/light pressed/released, selected/unselected, long press/scroll, 1→4 and 1→1 header transitions, iOS system menus/Reduced Transparency, Android and PWA. The added browser regression is **NOT TESTED** until executable. User visual acceptance and independent QA remain PENDING. Deletions: NONE.

## 11 November — native-first simplification source checkpoint

**Pinned base:** `0da2433d23911bf9e2a7c5b2c1d42032f0454b7c`. Explicit user priority: finish the remaining Glass Lab correction work with genuine native iOS Liquid Glass first, fallback sharing its semantics but never faking Apple's renderer.

Native iOS: preserve the genuine five-position `NativeTabs`, one SwiftUI interactive header `glassEffect`/system `Menu`, system graphical calendar, system checked Toggle value menus, native context menus, More BottomSheet and iOS modal shell continuous corners. Correct a native-header defect: 2-/3-action capsule widths now follow the exact 44/107/158/209pt 1–4-action contract, rather than expanding every grouped native state to 209pt.

Fallback: one fixed anchored popup without generic drag responder or elastic scaling; one dirty confirmation owner drawn within `FixedModal` matching iOS instead of a second nested RN `Modal`; native Pressability long-press cancellation for fallback food rows rather than a manual timer that could fire during scrolling. Existing 190ms full-capsule fallback glass animation, stable independent 44pt hitboxes, one outer group with straight row dividers, iOS-native Menu/DatePicker and platform-specific shell curves remain protected.

Semantics: shared feedback for Settings/Desktop navigation, primary actions, empty-state CTA, selection chips, Widget Manager available rows/sections, food rows/filters and meal controls. Reuse neutral theme tokens instead of stray green camera selection / search metadata / light-only chart guides; maintain **original blue accent**, nutrient colors and all nutrition and domain data. Emphasize actual titles/totals but keep ordinary food labels, filter selection, table values and option/chip labels restrained, not blanket bold.

**No iPhone/simulator, Android device, physical tap/long-press capture, Playwright run, web PWA, large-font VoiceOver, or user visual approval has been performed in the source editing environment.** Execute tests and compare light/dark native and fallback screenshots/videos. Statuses above are implementation/source review only; the 41-item campaign is NOT fully accepted until the evidence gates run. No native-module, package, backend, production repository, route schema, currency, credential or data mutation. No deletions.
