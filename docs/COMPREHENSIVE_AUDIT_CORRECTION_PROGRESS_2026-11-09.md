# 9 November 2026 — comprehensive audit correction progress (NOT completion)

**Audited base main:** `224caa7c0b040678ccbfe2fa7e6e4cbf59c5dfd5`; **base tree:** `b8f15011821f584b69a951ba6f47b426b5b1532c`. Seven user-provided Foodnoms screenshots were independently decoded from the verified ZIP; they are reference material, not typography specifications. The audit source register contains 41 items (19 P1 and 22 P2) and the component inventory has 61 rows.

## Phase 1 — governance/test corrections included in this commit

Reconcile the two active skill conflicts (fallback whole-capsule motion and five native tabs), remove the obsolete detached-Plus source comment, update the stale canonical header/Share and MoreSheet source tests to follow current owners, and change the form typography test to assert semantic ownership instead of a hardcoded weight. Add three governance negative-mutation checks. These are **source/test changes only**, not a new UI design. No UI component behavior, protected navigation/header/modal/date/data code, dependencies, native modules or workflow A/B skills are intentionally changed. Deletions: **NONE**.

**Scope of candidate implementation:** UI-027, UI-028, UI-029, UI-030, UI-031, UI-032, UI-040, with UI-033 only partially addressed by added static negative mutations. The remaining 33 items are still open. Do not interpret this stage as closure of UI-001–UI-041.

## Execution and evidence

GitHub tree/diff/targeted source checks were performed through the connected GitHub API. The candidate is a one-parent fast-forward delta of the pinned main. Native iPhone, reduced-transparency iOS, Android, installed PWA, browser screenshots, actual tap/drag recordings, TypeScript, ESLint, npm app/unit tests, web build and user visual approval are **NOT TESTED** at this stage. Source assertions are not equivalent to executing tests. Independently reviewed QA is also NOT TESTED (same executor).

The following commands remain unexecuted: `npm run governance:verify`, `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run audit`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm test`, `npm run build:web`, `npm run test:browser`.

## Required next phase (not automatically approved numerical styling)

Produce comparable current-fitmacros light/dark visuals for one grouped-list/menu grammar: one outer shared fallback surface, subtle straight internal dividers, aligned supporting/trailing values and check states, restrained ordinary labels, clear selected-vs-pressed distinction, preserved justified metric/heading weight, existing chartText/widgetText, and real Apple-native menus untouched. The audit proposes this direction but does not license exact type measurements, blanket radii or weight replacement. Then migrate the 61-inventory consumers by owner, reproduce source-level gesture/tap/flicker risks before changing accepted motion, and run real six-platform QA with separate user visual acceptance.

## All 41 IDs — implementation disposition as of this source checkpoint

| ID | Audit topic | Truthful source-stage status |
|---|---|---|
| UI-001 | Grouped-list label weight | OPEN: source/runtime/visual QA required |
| UI-002 | Settings vs list row anatomy | OPEN: source/runtime/visual QA required |
| UI-003 | Dropdown selected weight | OPEN: source/runtime/visual QA required |
| UI-004 | Fallback disconnected option pills | OPEN: source/runtime/visual QA required |
| UI-005 | Meal choice persistent fill/check | OPEN: source/runtime/visual QA required |
| UI-006 | Header fallback row grammar | OPEN: source/runtime/visual QA required |
| UI-007 | Meal context row grammar | OPEN: source/runtime/visual QA required |
| UI-008 | Native More vs fallback host | OPEN: source/runtime/visual QA required |
| UI-009 | Dirty confirmation parity | OPEN: source/runtime/visual QA required |
| UI-010 | Food label role difference | OPEN: source/runtime/visual QA required |
| UI-011 | Nutrition trailing-value emphasis | OPEN: source/runtime/visual QA required |
| UI-012 | Widget/form heading roles | OPEN: source/runtime/visual QA required |
| UI-013 | Food search neutral metadata | OPEN: source/runtime/visual QA required |
| UI-014 | Camera selector local green | OPEN: source/runtime/visual QA required |
| UI-015 | Direct opacity feedback roles | OPEN: source/runtime/visual QA required |
| UI-016 | Immediate/no-feedback matte rows | OPEN: source/runtime/visual QA required |
| UI-017 | iOS matte dwell difference | OPEN: source/runtime/visual QA required |
| UI-018 | Header width/opacity flicker risk | OPEN: source/runtime/visual QA required |
| UI-019 | Queued glass repeated commands | OPEN: source/runtime/visual QA required |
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
