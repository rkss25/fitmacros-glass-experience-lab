> **13 Nov 2026 current iOS source correction / NOT native accepted:** Replace the unaccepted four+detached blue Plus experiment with one OS-owned five-slot native `NativeTabs` bar, center Log action, and matched five-slot fallback. Preserve routes, actions, nutrition, data and iOS-native material. Calendar, native menu icons, Notifications fixed-modal height, source/destination centering and plain text actions are in the Phase 1 corrective source; iPhone/Xcode/Swift/visual results are still PENDING. Older conflicting navigation approval claims are historical. See [Phase 1 authority and remaining issues](IOS_NATIVE_CORRECTIVE_PHASE1_2026-11-13.md).

# Glass Experience Lab - active architecture map

**Governing policy:** [native-first + shared-experience plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), [engineering contract](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). GitHub `rkss25/fitmacros-glass-experience-lab/main` is current; do not use stale dated source SHA as truth.

## Implementation as currently observed (not a final acceptance claim)
Expo SDK58 / React Native 0.88 / TypeScript / Expo Router demo app. `app/(main)/_layout.ios.tsx` exposes real native five-tab `NativeTabs`; `NativeAdaptiveHeader.ios.tsx` presents one SwiftUI glass capsule and system Menu. `DateCalendar.ios.tsx`, `NativeValueMenu.ios.tsx` and `NativeMealActionMenu.ios.tsx` expose native platform capabilities. `Shell.tsx`, `GlassSurface.tsx`, `usePressPop.ts` and `MatteAction.tsx/useMattePress.ts` still include custom fallback glass / feedback and must be reviewed, not assumed correct. `SharedList.tsx` currently exports BOTH page-list and popup grouping helpers - architecture defect A-03. `ModalPresentation.tsx` hosts mixed RN/native-ish modal behaviors. `MoreSheet.ios.tsx` uses native sheet with shared RN content. `WidgetManager.tsx` owns reorder. Shared domain/data/simulator remain protected.

## Target architecture
Feature semantics and data/state shared -> semantic component/experience contract -> native iOS SwiftUI/UIKit system adapters where appropriate, and polished platform-appropriate fallback adapters elsewhere. Share normal screen/data transitions and feedback when genuinely shared; never force fallback glass physics or page-list anatomy onto a contextual menu. The target is not fully implemented by Phase 0 governance cleanup.

## Verification
Workflow A is the default; Workflow B requires explicit user selection. Native Swift/device acceptance unverified until executed. Prior architecture and screenshots are historical source evidence in Git and archived documents.
