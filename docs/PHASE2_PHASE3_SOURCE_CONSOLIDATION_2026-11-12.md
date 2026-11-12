# Phases 2 and 3 — consolidated source implementation (12 November 2026)

**Scope:** isolated `rkss25/fitmacros-glass-experience-lab` only, Workflow A guarded direct main. **Base:** `e4d26f654b9734cf719cd5fdf9791fdb45c41b2f`. The separately verified publication SHA and build result are recorded in the delivery report. This is a SOURCE implementation checkpoint, not native/physical device/visual acceptance. The user's November 12 instruction supersedes intermediate physical-device gates for sequencing: finish development before one integrated final acceptance campaign.

## Phase 2 — native system ownership and shared screenshot corrections
- PRESERVE actual native Expo five-slot iOS tabs, SwiftUI header/Menu, grouped Settings/Library Lists, native Notifications BottomSheet, native value Toggle menus, UIKit `UICalendarView` single/multi selection, and real system Liquid Glass. Complex task modals retain their documented necessary integration exception to protect modal/header geometry, data and edit state.
- ONE semantic `mealActionModel.ts` feeds Copy/Move/Delete across native and fallback; one `ConfirmationActions.tsx` defines Clear/Delete/Discard actions; one `MealChoiceField.tsx` controls Copy/Move/Copy Day selection with only actual populated meal options (never a fake All Meals item).
- The native value menu measures its *actual containing modal field* on layout and passes that dimension to one SwiftUI label/value/chevron HStack. It no longer assumes the available field is as wide as the device window; labels, state and selection callbacks remain shared.
- The shared grouped Notifications body places the timestamp beside the title, body beneath, and inner separators. Both iOS native sheet and fallback FixedModal render that same content tree. Native sheet height is recalibrated to the grouped-row footprint and safe-area cap.
- UICalendarView color/date semantics remain Apple-owned. The user-desired custom today appearance and new Swift module still require real Xcode/iPhone checks; do not claim it is guaranteed by the source.

## Phase 3 — shared non-glass motion and visual semantics
- Canonical semantic owners: `tokens.ts`, `SharedList.tsx` page rows, `ContextualMenu.tsx` popup rows, `mealActionModel.ts`, `SelectionField.tsx`, `MatteAction.tsx`, `GlassSurface.tsx` platform material and narrow native adapters. One restrained typography role system; no blanket bolding or arbitrary tiny CTA variant.
- NEW `motionPreference.ts` consolidates the Reduce Motion setting and observation for ordinary React Native motion. Native SwiftUI system controls continue to own their system accessibility and animation.
- `useMattePress` gives one immediate callback with no artificial press dwell and a short visual fade, touch-cancel recovery and background reset. No-feedback rows avoid adding needless global window/app press recovery listeners. `usePressPop` consumes the same preference, and existing immediate action/duplicate activation safeguards stay.
- Shared disclosure/expand-collapse, week-carousel swipes, metric-card date transitions and Widget Manager reorder use one Reduce Motion preference and canonical ordinary durations. Preserve the original iOS native layout and non-iOS FLIP reorder behavior, header stable hit geometry, ordinary navigation/date/metric transitions and existing premium app identity.
- Feature boundaries are unchanged: no production changes, dependency/native module changes, data IDs/nutrition/simulator/permission/billing rewrites, or false cross-platform optics parity.

## Source-test cleanup
- Explicit retired provisional visual-only assertions: `tests/app/glassRimGeometry.test.ts` locked rejected fake halo/rim behavior; `tests/app/nativeDateAndMealScreenshotCorrective.test.ts` locked superseded SwiftUI calendar and small field geometry. The helper `glassRimGeometry.ts` itself stays until dependency-proof Phase 4 cleanup.
- Updated focused tests to check shared Copy/Move/Copy Day, real UIKit selection, native field measurement, shared confirmation, and shared meal commands rather than obsolete JSX identifiers. Retain domain, persistence, data-integrity, native safety and functioning route tests.
- Additional historic visual source contracts may still be obsolete; preserve evidence and reconcile those individually during Phase 6, not by restoring rejected UI. Do NOT claim npm test:app is green unless executed.

## Exit / evidence ownership
**Phase 2 + Phase 3 SOURCE:** consolidation implementation checkpoint subject to engineering build proof. **Phase 2 + Phase 3 DEVICE / USER VISUAL:** PENDING. Real Swift compilation, physical iPhone, browser/PWA/Android, VoiceOver/TalkBack, Reduce Motion/Transparency, native icon/date correctness, rapid tap/scroll behavior and actual user acceptance are independent final gates. Continue with Phase 4 fallback legacy-optics removal, Phase 5 measured reliability and Phase 6 whole-regression/visual acceptance. Do not relabel unexecuted gates passed.

**Later Phase 4 implementation note (12 November):** The previously deferred `glassRimGeometry.ts` dependency is now removed with its sole `GlassSurface` importer and rejected artwork. The native iOS glass branch is unchanged. See [Phase 4 material/cleanup record](PHASE4_FALLBACK_MATERIAL_COMPLETION_2026-11-12.md). Phase 2/3 device acceptance remains pending.

