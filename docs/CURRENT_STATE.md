> **13 November 2026 — approved detached Plus + shared Widget Manager feedback:** Four main routes **Logs, Insights, Library, Outlook** grouped; one independent Plus action opens existing Log Food state. Native uses four visible Apple system tabs (the legacy `/log` trigger is hidden) and `LiquidPlusAction.ios` for detached system-glass Log; fallback uses the same four-route structure with a separate opaque accent Plus. Widget Manager add and reorder rows consume shared inset-pillar pressed feedback (`InsetPressHighlight`) instead of a rectangular overlay. This user decision **supersedes five-tab/center-Plus history**. All device/browser visual and touch acceptance pending. See [correction ledger](DETACHED_PLUS_WIDGET_HIGHLIGHT_2026-11-13.md).

## 13 November 2026 — NF audit corrective source update
See [17-finding corrective ledger](NATIVE_FIRST_NF_CORRECTIVE_LEDGER_2026-11-13.md) for the new shared DOB field, confirmations, 44pt targets, native single-select Picker, fallback wheel and date-range controls, shared weekly pace, text feedback, and reconciled source-shape tests. Starting base `9db0150`; final publication SHA is the guarded GitHub main head. **Source integrated does not mean device/browser acceptance.** The older status below is historical and must not be treated as final QA.

## 13 November 2026 — Post-Phase-6 visual inconsistency source corrections
**Latest SOURCE checkpoint:** [12-finding independent design/consumer source audit](POST_PHASE6_UI_CONSISTENCY_CORRECTIVE_2026-11-13.md), pinned from `cf99c9a90422c444ca1930cdfbad262a21aa1a72`. User's latest four mobile web screenshots and feedback supersede prior premature closure statements: shared contextual menus have no unsectioned row dividers, text-only actions have one opacity-only `MatteAction kind="text"` role, grouped list chevrons stay legible, and fallback month/year uses a shared vertical snap wheel with no keyboard. Native Library menu action glyphs reuse the exact category Lucide icons within SwiftUI `Menu`, subject to **real iPhone verification**. Popup estimates use one owner; Go To Date resets browsing on re-open/Today. Unused `NativeHeaderMenu.tsx` wrapper retired, relevant stale tests reconciled. Native Swift compile, browser/device interaction, screenshot consistency, app/browser suites and user acceptance are **NOT TESTED**. Continue the integrated acceptance campaign with original UI-001–UI-041 and new C01–C12; do not claim resolved by source/build alone.

# Glass Experience Lab — verified current source state

**13 November 2026.** Isolated repository `rkss25/fitmacros-glass-experience-lab`, Workflow A (guarded GitHub direct-main). Current implementation source is the latest verified `main`; this document is authored against **pre-Phase-6 base** `7209dec044e95fca9bfb003f4ebc086ddf75ad5b`, with final published exact SHA confirmed separately from GitHub.

## Active authority and sequencing
User's latest explicit instructions take precedence, followed by [native-first/shared-premium phased plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared experience](SHARED_UI_EXPERIENCE_CONTRACT.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), and [Phase 6 findings/41-row acceptance matrix](PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md). Old dated optical and split-tab requirements remain historical only. Do **not** restore fake fallback Liquid Glass, custom UIKit split bar or old source-regex appearance checks.

## Phase status (do not confuse source and device acceptance)
| Phase | SOURCE implementation | Build/testing and acceptance |
| --- | --- | --- |
| 0–1 authority, role/consumer inventory | Incorporated in current active contracts, owners, and [41-row matrix](PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md) | Historic 61-component inventory is not fresh rendered acceptance |
| 2 native-first adapters | SOURCE integrated: five native tabs, authentic header/Menu, grouped native List, simple notifications sheet, graphical native calendar/Toggle; complex task-modal exceptions | Xcode/device/Swift calendar bridge **NOT TESTED** |
| 3 shared design and ordinary motion | SOURCE integrated: shared feature semantics, typography roles, native field width, one Reduce Motion store, appropriate ordinary transitions | Native/fallback visual acceptance **PENDING** |
| 4 premium fallback | SOURCE integrated: opaque premium roles, no handmade rim/halo/web blur; ordinary popup timing | Browser/mobile visual/interaction **PENDING** |
| 5 interaction lifecycle | SOURCE integrated: stable fallback nav hitboxes, centralized press/background and transparency recovery, bounded scroll state, title-only drag, guarded popup closings/log commit | Real tap/gesture and FPS evidence **PENDING** |
| 6 audit, dead-code/test reconciliation | SOURCE candidate: shared Clear/Delete/Discard submission gate; retire inactive `MoreSheet` presenters and obsolete optics tests; update docs and 41-row acceptance matrix | Verify exact-SHA TypeScript/ESLint/web build; full npm suites and all device acceptance **NOT RUN** |

## Canonical owners — do not fork
- **Navigation**: `app/(main)/_layout.ios.tsx` native five tabs; `src/ui/Shell.tsx` ordinary fallback visual and stationary five-hitbox plane.
- **Header and action semantics**: `Shell.tsx` registered per-route callbacks, `NativeAdaptiveHeader.ios.tsx` Apple SwiftUI Menu/Glass, `ContextualMenu.tsx` fallback contextual options.
- **Meals**: `mealActionModel.ts` Copy/Move/Delete actions, `MealChoiceField.tsx` one Source/Destination field; `CopyDaySheet.tsx`, `MealDestinationSheet.tsx` share calendar/selection/submit gate. Four real meals, no All Meals option.
- **Modal and confirmation**: `ModalPresentation.tsx` fixed/floating containers, `ConfirmationActions.tsx` one inline shared action family, `submissionGate.ts` one actual destructive/logging commit per opening, `modalDismissGate.ts` popup close races.
- **Lists/Settings**: `MoreSheetContent.tsx` one destination definition and fallback content, `NativeGroupedList.ios.tsx` authentic native grouped page; `SharedList.tsx` fallback grouped page. Old `MoreSheet` presenters are inactive and retired in Phase 6.
- **Materials/motion**: `GlassSurface.tsx`, `HeaderChrome.tsx`, `motionPreference.ts`, `transparencyPreference.ts`, `interactionLifecycle.ts`. Native system glass stays authentic; fallback uses opaque materials and appropriate ordinary motion.
- **Domain**: `src/domain`, `src/data`, food ID/snapshot persistence, 37 tracked nutrients/null-vs-zero, simulator A4/report, voice/camera capability. **Do not alter as part of cosmetic cleanup**.

## Verification evidence
Phase 5 final baseline `7209dec044e95fca9bfb003f4ebc086ddf75ad5b` has exact-commit Vercel READY `dpl_A3fEgM1K64nRztHWcrBtNF1qCpmw` with TypeScript, ESLint and Expo web export passing. **That deployment predates Phase 6 changes.** Phase 6 final Vercel evidence must cite its own Git SHA. No `npm test`, `npm run test:app`, complete browser suite, current iOS Swift build, iPhone, Android/PWA, accessibility or user visual acceptance was executed by the GitHub-object-only Phase 6 workflow.

## Immediate next action
Perform the single **integrated acceptance / regression campaign** in [Phase 6 report](PHASE6_ARCHITECTURE_INCONSISTENCY_ACCEPTANCE_2026-11-13.md). Keep the original 41 IDs individually tracked; collect actual platform evidence before closing any unresolved first-tap, date highlight, notification detent/format, Copy Day alignment, native icon or cross-platform layout P1. No further broad redesign or speculative new visual test locks.
