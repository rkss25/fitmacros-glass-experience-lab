> **CURRENT SELECTION FIELD OWNER:** [Shared bottom-task and canonical selection menu](SHARED_BOTTOM_TASK_AND_MODAL_CHROME_2026-11-01.md) supersedes old Destination RNHostView trigger mechanics below. One SelectionField card and one native SwiftUI NativeValueMenu owner; former header glass capsule requirements remain unchanged.

# Native-first Liquid Glass — Header, Buttons and Menus (1 November 2026)

**Corrective implementation authority** for iOS header glass and destination dropdown only. The former GlassEffectContainer of separate glass buttons was user-rejected. Status: **SOURCE CANDIDATE / NATIVE BUILD AND DEVICE QA PENDING**.

## Product invariants
- Major screens remain Logs / Insights / + / Outlook / Library; selected navigation stays system blue, center + neutral. Layout, scrolling header, metric/chart presentation, domain state and action callbacks remain unchanged.
- Outlook subtitle (on scroll): **Scenarios & Projections**, using the canonical ScreenHeader subtitle animation; not an independently animated label.
- Header actions: Logs Share/Bell/Settings/Ellipsis; Insights Pen; Outlook Settings-2; Library Square-Pen. The trailing edge remains anchored, and the 44pt native button slots are unchanged.
- UI must not replace exact approved Lucide glyph designs with unrelated SF Symbols. Keep source Lucide glyphs in hosted native button labels, not in a React Native Pressable attached to glass.
- All menu choices retain existing callbacks and destructive semantics. Copy destination may select multiple meals; Move selects one; day selections, save gates and backend are unchanged.

## Canonical iOS ownership
1. `src/ui/NativeAdaptiveHeader.ios.tsx`: ONE persistent, trailing-aligned 209×44 native Host. An inner HStack owns exactly ONE `glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}})`. Its width changes between 44pt (circle) and 209pt (four 44pt targets with 7pt gaps and 6pt margins) under one SwiftUI spring. Each Button/Menu uses `buttonStyle('plain')`, with no separate glass background. No GlassEffectContainer, glassEffectId, separate glass Buttons, React Native width animation or manual icon staging on the normal native path. Native material deformation, optics and 1→4→1 transition still require physical iPhone acceptance.
2. `src/ui/Shell.tsx`: retains React Native spring/staged icons ONLY for web, PWA, Android and iOS accessibility fallback when native Liquid Glass is unavailable/reduced. On ordinary iOS, it mounts the native header owner. All existing route registration and action handlers are reused.
3. `src/ui/NativeDestinationMealPicker.ios.tsx`: ONE native SwiftUI Menu whose small hosted trigger is only the trailing selected meal value and ChevronsUpDown. MealDestinationSheet has a separate static Destination caption on the left. No full-width clickable card or custom RN popup on iOS. Native Toggle items with dismissal disabled keep Copy multi-meal selection; native Button items perform Move single selection. No nested Popover or altered submission gate. Native DateCalendar also owns single/multiple date selection. See [focused correction](COPY_DAY_NATIVE_CALENDAR_MODAL_2026-11-01.md).
4. `src/ui/NativeActionMenu.tsx`: Expo `MenuView` remains the justified native ContextMenu owner for held food entries and simple meal actions. Header menus use direct SwiftUI `Menu` only because they must live INSIDE one native glass grouping; all system action feedback/dismissal is system-owned. Never add independent JS pressed surfaces on menu rows.
5. `NativeAdaptiveHeader.tsx` and `NativeDestinationMealPicker.tsx` are platform-neutral shims only; no visible parallel native implementations. Web/PWA/Android screens retain existing established fallback functionality and tokens.

## Safety and QA
- Source review: verify one parent native glassEffect, no per-icon glass or glass-merging workaround, system Menu/Copy Toggle/Move Button, no RN menu rows, and Outlook subtitle.
- Execute typecheck, zero-warning lint, source tests/parity, browser QA/web export when available; list each as PASS/FAIL/NOT TESTED independently.
- Physical iOS device required to judge whether 1→4→1 really resizes one glass surface naturally; single button deforms as the **glass** rather than its icon; native Menu opens/presses/dismisses with expected system feel; correct 44pt hit targets and right alignment; no icon lag, geometry jump, touch-through or lost actions; Copy can toggle multiple without dismissal; Move dismisses after one choice; VoiceOver, Reduce Transparency, light/dark, narrow/wide.
- **Do not assert successful Liquid Glass morph or single-button press on device from source compilation or Vercel READY**. If the Expo grouping doesn't render as desired, report the exact failure and consider only a bounded native bridge after verifying available Expo APIs, not more RN animation timing.
- This package does not modify native bottom navigation, login, nutrition calculations, data persistence, scenario models, or deployment configuration.
