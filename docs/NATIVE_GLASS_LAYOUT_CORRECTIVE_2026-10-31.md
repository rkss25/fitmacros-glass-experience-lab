# Corrective layout stabilization — iOS glass controls and native tab images
Date: 31 October 2026
Base main: e8edf66c97989b02ab6b9f39cff520f2a064e683
Workflow: A (detached Git objects, single non-force guarded main fast-forward).

## Two screenshot-confirmed regressions, not a redesign

1. **Edit Insights and equivalent FixedModal headers:** A previous native-first change replaced every compact green solidAccent `GlassControl` with a SwiftUI `NativeLiquidButton`/Host, whose intrinsic native control placement shifted the Check above the React Native X. Root cause is mixed layout ownership inside the 72pt modal header, not the modal's spacing. Restore shared `GlassControl`'s React Native Pressable and its original 44x44 dimensions on **every platform**, keeping the supported native `GlassSurface -> GlassView isInteractive` material inside. Do not alter `FixedModal` header geometry, scroll behavior or backdrop. Supported glass material is the native optical interaction, so disable synthetic outer native press scaling; retain existing fallback press motion for unsupported native/Reduce Transparency and non-iOS. The separate Plus remains an isolated SwiftUI button and is not migrated into the shared modal action.
2. **Bottom tab icon size:** The four 72x72-pixel icons were mistakenly added without image-resolution suffixes, so iOS read them as 72pt rather than 24pt logical icons. Correct each original Lucide glyph asset to 24x24 at 1x, 48x48 at 2x and 72x72 at 3x, preserving original alpha/glyph identity and `renderingMode="template"`. Reuse the exact original 72x72 icon blobs as 3x assets. The `NativeTabs` code is **unchanged**; Apple's navigation glass and transition owners are untouched.

## Explicit protected areas
- **Do not edit:** `app/(main)/_layout.ios.tsx`, `src/ui/NativePeriodTabs.ios.tsx`, the actual bottom tab selection material, native/tab/period route owners, `src/ui/LiquidPlusAction.ios.tsx`, `src/ui/NativeLiquidButton.ios.tsx`, modal presentation geometry, dependency manifests, chart/domain/backends, `fitmacros-prod`.
- Original labels, actions, Check disabled semantics, accessibility labels, non-iOS fallback and modal dismissal remain.
- UIKit still chooses `NativeTabs.BottomAccessory` placement; the separate Plus bar in the earlier screenshot is an **unresolved layout limitation**, not claimed repaired or an authorization to replace native optics.

## Validation and acceptance
Positive/negative source and static image-IHDR resolution contracts must protect native tab owners, image scale and alignment. Latest Git-linked Vercel TypeScript, zero-warning ESLint and web export are separate evidence. Actual native iPhone geometric centering of the Check and X, icon size/sharpness, glass touch/hold, secondary FixedModal headers, native Plus accessory and crash behavior all remain **NOT TESTED** without the user's real-device run. Full app test suite cannot be marked passed without execution.

The goal is restoring user-approved geometry without another material or animation substitution. If exact UIKit accessory layout remains incompatible, leave it visibly documented rather than introduce a fake bar.

## Exact binary asset integrity follow-up
After the initial publication, independent local comparison of PNG Git blob SHA-1 against the 24/48/72-pixel generated source detected two 2x variants whose binary payload differed from the approved original. These were corrected to exact Git blob hashes `book-open@2x.png = 8a6e04f70a0b607f84aaec83526b32f1a19e3ed1` and `file-sliders@2x.png = 95125d435b588f46f8d27dd8a7f871fd047ba9ea`. The focused app contract now checks expected dimension and Git-blob SHA for **all 12** image density assets, not just the PNG IHDR. This follow-up changes only two binary assets, one contract test and this evidence note; no app code, native system tab ownership or other platform UI changes. Full test-suite/device evidence still pending.
