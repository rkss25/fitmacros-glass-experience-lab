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
| UI-008 | Native More vs fallback host | OPEN: source/runtime/visual QA required |
| UI-009 | Dirty confirmation parity | OPEN: source/runtime/visual QA required |
| UI-010 | Food label role difference | OPEN: source/runtime/visual QA required |
| UI-011 | Nutrition trailing-value emphasis | OPEN: source/runtime/visual QA required |
| UI-012 | Widget/form heading roles | OPEN: source/runtime/visual QA required |
| UI-013 | Food search neutral metadata | OPEN: source/runtime/visual QA required |
| UI-014 | Camera selector local green | OPEN: source/runtime/visual QA required |
| UI-015 | Direct opacity feedback roles | OPEN: source/runtime/visual QA required |
| UI-016 | Immediate/no-feedback matte rows | PARTIAL SOURCE CORRECTION: grouped row feedback unified; other controls open |
| UI-017 | iOS matte dwell difference | SOURCE CORRECTED: RN matte iOS/fallback dwell unified; device QA pending |
| UI-018 | Header width/opacity flicker risk | SOURCE CORRECTED: header glyph dim only on width changes; video QA pending |
| UI-019 | Queued glass repeated commands | PARTIAL SOURCE CORRECTION: duplicate header menu command suppressed; tap QA pending |
| UI-020 | Anchored menu reposition risk | OPEN: source/runtime/visual QA required |
| UI-021 | Whole-popup gesture responder | OPEN: source/runtime/visual QA required |
| UI-022 | Large text/touch/a11y coverage | OPEN: source/runtime/visual QA required |
| UI-023 | iOS reduced transparency runtime | OPEN: source/runtime/visual QA required |
| UI-024 | FixedModal geometry/first tap | OPEN: source/runtime/visual QA required |
| UI-025 | Widget reorder ghost risk | OPEN: source/runtime/visual QA required |
| UI-026 | Food long-press/scroll race | OPEN: source/runtime/visual QA required |
| UI-027 | Active design skill contradicts accepted capsule | STAGED source correction; npm untested |
| UI-028 | Adaptive skill stale four-tab reference | STAGED source correction; npm untested |
| UI-029 | Old canonical feedback test | STAGED source correction; npm untested |
| UI-030 | Old interaction/Share test | STAGED source correction; npm untested |
| UI-031 | Old MoreSheet test assumptions | STAGED source correction; npm untested |
| UI-032 | Typography test freezes numeric weight | STAGED source correction; npm untested |
| UI-033 | No runtime visual regression gate | STAGED source-role check; broader visual suite pending |
| UI-034 | Distinct native menu contexts | OPEN: source/runtime/visual QA required |
| UI-035 | Desktop adaptive nav feedback | OPEN: source/runtime/visual QA required |
| UI-036 | Chart guide tone roles | OPEN: source/runtime/visual QA required |
| UI-037 | Empty-state CTA feedback role | OPEN: source/runtime/visual QA required |
| UI-038 | Food search filter weight | OPEN: source/runtime/visual QA required |
| UI-039 | Modal X/Check first-tap verification | OPEN: source/runtime/visual QA required |
| UI-040 | Detached Plus source comment | STAGED source correction; npm untested |
| UI-041 | Chip selected label weight | OPEN: source/runtime/visual QA required |

For original evidence classification and detailed repro, use the user-supplied `fitmacros_inconsistency_register_2026-11-09.csv` and audit PDF/Markdown. User-supplied Foodnoms screenshots are not part of this Git repository.


## 9 November afternoon — grouped rows and pressed-feedback source correction

**Fresh starting main:** `06231a472410b681f1c2e7fbad75c9539e063e26`. This increment repairs the user-confirmed mismatch between Widget Manager's straight separators and Library/Settings/More/menus' individually rounded rows. The canonical owner is `SharedList` (`ListSection`, `ListRow`, `GroupedMenu`, `sharedMenuRowStyle`), with `MatteAction` owning a rectangular resting fill plus ONE transient pressed-opacity overlay for grouped rows. Equivalent fallback consumers migrated: Library and its detail, Settings Pages and single settings links, More content, header action menus, food Copy/Move/Delete menus, ordinary field dropdowns, multi/single meal selection, and Widget Manager's available rows. Native SwiftUI Menu/ContextMenu/Toggle are **not** replaced; outer card/menu curves remain rounded. Ordinary list labels are regular; important headings and metrics remain intentionally different. No color/accent or domain changes.

Source-level flicker safeguards: stopped same-width header routes from resetting glyph opacity to 0.65; deduplicated an in-flight fallback More/Create menu command while retaining whole-capsule growth, fixed 44pt targets, current-route guards and synchronous browser Share; eliminated selected-choice persistent matte pressed fill; unified the 150ms React Native matte press dwell across iOS/fallback while retaining system-native immediate feedback for SwiftUI controls. These are **source-level corrections**, not measured proof that all flicker/tap defects are gone.

**Still required:** execute `npm run governance:verify`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run audit`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web`, `npm run test:browser`; capture comparable dark/light pressed/released, selected/unselected, long press/scroll, 1→4 and 1→1 header transitions, iOS system menus/Reduced Transparency, Android and PWA. The added browser regression is **NOT TESTED** until executable. User visual acceptance and independent QA remain PENDING. Deletions: NONE.
