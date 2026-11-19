# Quick Search dock: keyboard-avoiding viewport recovery — 19 November 2026

**Repository baseline:** `90a82a89a500ef57b0b828099f081186f38dbbdd`. This recovery supersedes two failed physical-iPhone source-only corrections. User's latest report is definitive runtime evidence: **Quick Search is still hidden when the keyboard opens, and a hard rectangular bottom boundary remains.**

## Why previous fixes failed

1. A separate non-scrolling footer kept the native glass controls visible but created an opaque-looking rectangular cutoff and prevented results scrolling behind.
2. Two nested absolute wrappers then collapsed the native dock's intrinsic height; the previous correction removed one absolute layer and restored its width but kept the *remaining* absolute dock directly under `KeyboardAvoidingView`. On iOS, `behavior="padding"` modifies its own bottom padding and flex content, **not the dock's absolute bottom position**. The dock could remain behind the on-screen keyboard. Source geometry patterns alone never proved device correctness.

## The single corrected ownership model

- **`LoggingModal.tsx`**: `KeyboardAvoidingView` has one `<View testID="logging-avoiding-viewport" style={{flex:1}}>` child. That **flexible viewport** contains the existing three vertical `ShellContentScrollView` pages and the single floating dock sibling. Each vertical scroller has explicit `style={{flex:1}}` and content-only bottom clearance; the native and React Native scrolling can continue underneath the dock, with no separate footer or painted strip.
- **`BottomTaskDockTransition.tsx`**: the only absolute layer is anchored `left:0,right:0,bottom:keyboardFocused?taskDockKeyboardPadding():0` inside the flexible KAV child, **not** against the keyboard-padding parent itself. When KAV adds padding, the inner flex viewport shrinks above the keyboard and the dock follows it. The 16-point keyboard gap remains separate from home-indicator clearance.
- The child docking View is normal-flow, transparent, and keeps `taskDockExtraSideInset(...)` for the pre-approved narrow resting/full-width active states. The row explicitly reserves the already-approved 48pt minimum without replacing or restyling `GlassSurface` or `SystemGlassAction`.
- No extra backgroundColor, border, shadow, material, backdrop or duplicate absolute child; no changes to Logs, Insights, Library, calendar, fixed modals, native Search-role tabs, photo, barcode, voice, save, navigation or nutrition.

## Source and native acceptance

- Regression contracts reject an absolute dock directly under KAV; require one `flex:1` child between KAV and the overlay, three flex scrollers, one absolute owner, original 48pt row and control dimensions, clear touch surfaces, scroll-behind content clearance, and 16pt gap. These **are source assertions, not runtime device tests**.
- **Open**: install/compile via Xcode; verify actual iPhone screenshot with keyboard closed and open; visually measure control width, 48pt height, 16pt keyboard gap, transparent region behind pills and no hard border; scroll to last result on both pages; verify Plus, photo, mic, Ask, Scan/X, dark/light appearance, accessibility and a native Search-tab transition. Treat physical evidence as the acceptance gate.
- Do not call the issue resolved based solely on the exact source contract. If it fails on a real device, investigate keyboard frame/UIView hierarchy with on-device instrumentation instead of inventing another arbitrary padding offset.

## Global layout rule

A structural owner may be transparent and define safe-area, keyboard or scroll geometry, but may not introduce an unnecessary filled or bordered panel behind native Liquid Glass. The existing legitimate content cards remain unchanged. Native keyboard positioning must use the KAV's **flexible content box**, not an absolute overlay anchored to the KAV's bottom padding box.

**Reference:** React Native KeyboardAvoidingView documentation (padding behavior): https://reactnative.dev/docs/keyboardavoidingview.
