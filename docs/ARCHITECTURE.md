# Glass Experience Lab — Current architecture

**Current source authority:** live `rkss25/fitmacros-glass-experience-lab/main`, reviewed at `aebf4e7449b66082a0d186ba7125a0b46c9eb005` on 4 November 2026. For user-approved UI behavior see [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [engineering constitution](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). This is a source map, not permission to implement pending product specifications.

## Application/runtime architecture

- Single Expo SDK 58, React Native 0.88 and Expo Router/TypeScript Lab, using local demo data and shared domain policies. `fitmacros-prod`, account/Firebase/billing infrastructure and real customer data are outside this repository's authorization.
- Five native iOS UIKit `NativeTabs` slots: Logs, Insights, +, Outlook, Library (`app/(main)/_layout.ios.tsx`). Fallback web/PWA/Android navigation is owned by `src/ui/Shell.tsx`. No independent native Plus or second tab surface.
- `src/ui/NativeAdaptiveHeader.ios.tsx` owns one genuine interactive SwiftUI glass capsule. `src/ui/Shell.tsx` owns header action registration, measured pill bounds, route guards and fallback action regions. `src/ui/GlassSurface.tsx`, `usePressPop.ts` and `interactionMotion.ts` own glass controls and shared fallback feedback. Native system interactions are not reconstructed with JS glass.
- `src/ui/ModalPresentation.tsx` owns `FixedModal`, `FloatingModal` and their platform boundaries; `headerMaterialMath.ts` owns shared placement. FixedModal covers (does not hide/unmount) the underlying header and is measured one point above its pill, safely below the camera inset. Copy/Move/Copy Day are FixedModal; Go to Date is a content-sized non-scrollable FloatingModal calendar. `FullscreenCamera` is an independent camera exception, not a competing general modal.
- `src/ui/DateCalendar.ios.tsx` with linked `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift` supplies Apple's graphical DatePicker/MultiDatePicker where available; accessible fallbacks are platform-specific. `src/ui/MealChoiceField.tsx` and `NativeValueMenu.ios.tsx` own consistent compact selection/Toggle rows.
- `src/ui/tokens.ts` owns palette and role semantics: system-blue fitmacros accent with FoodNoms-inspired neutral canvases/cards, ordinary circular elements and continuous Apple curves only on native modal outer shells.
- Source nutrition/domain logic, 37-metric null/zero integrity, source-log identity, catalog provenance, and no unauthorised sync/AI paths remain protected. See [product specifications](PRODUCT_CONTRACT.md).

## Ownership and authoritative reading

1. Latest explicit user instruction and current GitHub source at pinned SHA.
2. [Agent entrypoint](../AGENTS.md), [active engineering contract](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md), [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [quality gates](QUALITY_GATES.md).
3. Relevant focused canonical skills and actual source/consumer tests.
4. Dated decisions, research plans and screenshots as **historical evidence**, never as independent current implementation orders.

## Release and verification

Workflow A is default (one detached Git-object candidate, compare, guarded non-force update to main). Workflow B requires explicit user selection. Preserve both upstream skills byte-for-byte. No GitHub Actions workflow or new Vercel infrastructure. Vercel web build, source checks, native iOS/Android, browser/PWA and user visual approval are separate gates; unrun tests are **NOT TESTED**.

**Preserved chronology:** The former Phase 0 architecture, including obsolete `.claude` mirror, `agents:sync`, old modal percentages, and SDK 57 references, is [retained as historical evidence](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md) rather than deleted or restored.
