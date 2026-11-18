# Native iOS wheel, detached Plus and Log Food dock — corrective source implementation

**Date:** 18 November 2026  
**Repository:** `rkss25/fitmacros-glass-experience-lab`  
**Pinned starting main:** `d5514d2edb1259867974e69110309d42a746acc4`

## Approved screenshot issues

1. Go to Date month/year shows **two separated selection capsules** despite user requesting **one long native selection pill**, with the overall modal remaining fixed.
2. The detached Plus' dark-mode selected/pressed icon appears different from the existing canonical fitmacros accent.
3. The Log Food bottom Search or Ask dock first appears **above the still-visible native tab bar**, then moves downward when the bar hides; the final bottom gutter is bigger than the side gutter.

**Invariants:** No global vertical spacing changes or separate screen designs. Reuse the shared native owner for every semantic role. Native Apple-owned gestures/materials and the exact shared accent colors remain authoritative. No fallback screen or new search bar.

## Owner-first corrections

### A. Unified month/year selection highlight

Canonical owner: `modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift`.

The two independent SwiftUI wheel Pickers each drew their own OS selection capsules. `CombinedMonthYearWheel` is now **one Apple UIKit `UIPickerView` with two native components** (month and year). UIKit, not custom overlays, owns the single selection indicator. Month/year values, 1900–2100 bounds, range limits, and native event callbacks remain at the existing shared calendar owner. The wheel remains within the **292 pt** content slot and the **350 pt** overall date-calendar height; Go to Date modal size and header/Today action remain untouched. The same shared date owner serves Go to Date, Copy Day, Copy/Move and general date fields. DOB remains separate.

No private UIKit subview hacks, visual masking, reintroduced RN list or additional selection rectangles. This intentionally supersedes the earlier test prohibiting `UIPickerView`: a single multi-component UIKit wheel is different from the older separate/flat list implementation.

### B. Native Plus accent

Canonical owner: `app/(main)/_layout.ios.tsx`; shared palette owner `src/ui/tokens.ts`.

Preserve `NativeTabs`, `role="search"`, detached system Plus and shared `DynamicColorIOS` built only from `accentColorForAppearance(false/true)`. Render the SF Plus in documented **monochrome/template** mode with `selectedColor={nativeAccent}`. Do not hardcode blue values per theme or draw a second Plus/press overlay. Since UIKit owns `UISearchTab` touch-down rendering, actual iPhone **tap/hold** appearance must be explicitly verified; a source prop alone is NOT proof of physical-device tint.

### C. No initial dock jump; equal gutters

Canonical owners: Expo Router native tab layout, `modalChromeVisibility.ts`, `Shell.tsx`, one `LogFoodScreen.tsx`, one `LoggingModal.tsx`.

- On native `tabPress` for the Search-role Plus, prehide the tab bar through the existing shared task-visibility store **before** Expo's native-tab navigation dispatch. Release the token when leaving `/log`. Keep `disableHiddenAnimation`; do not animate or overlay the system bar.
- `LogFoodScreen` opts into the shared `Shell.fullScreenTask` presentation mode. It avoids a *second* bottom safe-area inset from Shell. The original `LoggingModal` outer `KeyboardAvoidingView` already owns `paddingHorizontal:spacing.screen` and `paddingBottom:spacing.screen`. This intentionally corrects only the user's reported Log Food bottom gutter; all other screens retain their existing Shell safe inset.
- Quick dock remains two native glass controls with the established + menu, input, voice/Ask, Scan/X and keyboard behavior. No screen-local absolute positioning, new duplicate dock, timer or second search UI.

## Scope and evidence

- Source-level positive/negative tests updated: one 2-component picker (no two independent wheels), fixed calendar bounds, shared accent template SF icon, pre-navigation tab-hide lifecycle, one bottom gutter and preservation of the original shared logging dock.
- No dependency changes, native asset changes, product/data/domain changes, local logging state changes, or unrelated screen spacing changes.
- **SOURCE VERIFIED ONLY** until executable npm/TS checks, CocoaPods, Xcode, and real iPhone acceptance are performed. The iPhone evidence must show one continuous month/year selection pill; Plus selected/held glyph has the canonical blue in both themes; first Log Food dock frame is already in the same final position; bottom gap equals side gap without overlapping home indicator or keyboard. Test direct `/log-entry`, Quick Search keyboard, Log Food back/cancel, Copy/Move calendar and VoiceOver.
- A new native iOS build is mandatory for the SwiftUI/UIKit wheel change. Source review and GitHub commit are not native-build or visual QA PASS.
