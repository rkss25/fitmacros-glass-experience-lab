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
