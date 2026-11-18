# iOS Log Food native transition and safe-area corrective

**Date:** 18 November 2026
**Source baseline:** `0672b6f420734235900a7c008e9f7da84b5a38f7`
**Product scope:** iOS-only Glass Lab; no web or Android UI work

## User-reported iPhone evidence

The Search-role detached Plus brings up Log Food while UIKit hides its bottom tab bar. The Quick Search dock visibly starts above the tab bar, then drops as the content viewport expands. In the final dark-mode screenshot its bottom glass edge nearly touches the display edge, unlike the established side gutter. The route and dock do not feel like one transition. The prior 0-pt Shell bottom correction was incorrect.

## Shared-first ownership and correction

- **Native tabs / visibility:** `app/(main)/_layout.ios.tsx` + `src/ui/modalChromeVisibility.ts` remain the sole native tab visibility owners. A `tabPress` request and a subsequent route reconciliation update the **same** stored token; `NativeTabs.hidden` reads only `taskPresented`, with `disableHiddenAnimation`. Do not add a second `hidden={... || pathname}` Boolean or an independent animated tab-bar overlay. Preserve Apple's detached system `role="search"` control, plus icon, canonical light/dark dynamic accent, and active tabs Logs / Insights / Library.
- **One dock motion role:** `src/ui/BottomTaskDockTransition.tsx` wraps the existing `quick-add-dock` in `LoggingModal.tsx`. Only the native `/log` tab route waits for a stable layout/JavaScript idle frame using React Native 0.88-supported `requestIdleCallback`, `onLayout`, and `requestAnimationFrame` before a shared **opacity-only** reveal on the native animation driver. The removed `InteractionManager` API is forbidden. It never animates position, height, scale or padding. The root-stack `/log-entry` route remains immediate. Respect iOS Reduce Motion and cancel pending animation work on unmount.
- **One safe-area owner:** `src/ui/taskDockGeometry.ts` defines `max(0, safeAreaBottom - spacing.screen)`. The shared Shell adds this *remaining* bottom clearance for full-screen task routes only, because `LoggingModal` already supplies `spacing.screen` to the bottom dock and both screen sides. Effective dock bottom clearance becomes `max(safeAreaBottom, spacing.screen)`, not zero and not `safeAreaBottom + spacing.screen`. This specifically corrects the unsafe almost-zero bottom gap, without changing Logs, Insights, Library or other screen vertical spacing.
- **One motion preset:** `src/ui/interactionMotion.ts` defines the modest reveal duration for this semantic role; no screen-local competing timer or manually positioned dock.

Original Log Food page, Back, suggestions, Search or Ask, photo/library, barcode, voice, Ask, Manual Entry, review/save, status and existing native search-role layout are preserved. No new search bar, no route redirect, no React Native fake navigation surface.

## Vercel failure cause and mitigation

The **live Vercel deployment logs** for `fitmacros-glass-experience-lab` (GitHub `main` commit `0672b6f`) report `Missing script: "build:web"`; the project remains Git-linked for automatic production deployments despite **web builds being retired by the active iOS-only architecture**. The latest 50 deployment records inspected contain 24 ERROR results. This is an obsolete deployment configuration, not a native iOS build/compile failure.

On 18 November 2026, the project's Vercel **Ignored Build Step** setting was updated to `exit 0` using the connected project API. Per Vercel, exit 0 skips the build; it is reversible and preserves the project and Git link. Do not restore `build:web`, add a Vercel config, or deploy web artifacts to satisfy the legacy command. The project settings mutation was acknowledged; **next-Git-push skipped-deployment status still needs verification**. GitHub iOS source delivery and native build/install must remain independent of Vercel.

## Evidence and release gates

| Gate | State |
| --- | --- |
| Pinned source, identified shared owner / consumers, inspected device screenshots | SOURCE REVIEW |
| Single hidden-bar owner; dock reveal scheduled after layout/idle; no positional animation | SOURCE ASSERTIONS |
| One shared safe-area formula with pure numeric regression checks | SOURCE ASSERTIONS |
| Vercel error reproduced from authenticated build log; ignored-build project setting updated | LIVE CONFIG ACTION |
| Vercel next deployment is SKIPPED rather than ERROR | PENDING NEW COMMIT |
| Executed TypeScript, lint, test suites, native Pods, Xcode, installed iPhone and keyboard/VoiceOver QA | NOT RUN |
| No initial dock movement, no visible white/black flash, matched bottom/sides, reverse transition | PENDING PHYSICAL IPHONE |

**Mandatory device checks:** tap and hold native Plus repeatedly from Logs/Insights/Library in light and dark; use back and cancel; open keyboard / dismiss; transition suggestions ↔ search ↔ review; use direct `/log-entry`; verify the Quick Search and Scan glass dock stays in its final correct safe-area location from its first visible frame. **Do not mark visual acceptance from source checks.**

## Technical reference

- Expo SDK 58 NativeTabs system search role: https://docs.expo.dev/versions/v58.0.0/sdk/router/native-tabs/
- Vercel Ignored Build Step: https://vercel.com/kb/guide/how-do-i-use-the-ignored-build-step-field-on-vercel
