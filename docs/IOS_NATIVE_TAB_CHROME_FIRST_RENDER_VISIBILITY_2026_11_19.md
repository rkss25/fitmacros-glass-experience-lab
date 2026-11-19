# Native Plus tab chrome first-render visibility — 19 November 2026

**Baseline:** `b13c785336fb4dee6922362991ebfb57b90f5601` (verified GitHub `main`).  
**Scope:** Native iOS tab-bar flicker during transition to Log Food using the genuine Search-role Plus. No additional issue or screen changes authorized.

## User-reported device failure

On tapping Plus, the existing bottom Liquid Glass navigation remains visible for a fraction of the transition after Log Food starts appearing. The user requires the chrome to be hidden before that full-screen page is visible, and restored correctly on exit. This is a device observation, not a source-only inference; no new first-frame measurements were available in the current environment.

## Cause in the code and native API limits

At baseline `app/(main)/_layout.ios.tsx` asked the shared tab visibility store to hide during `tabPress` and then, **after navigation**, used `useLayoutEffect` to reconcile the same store to `pathname==='/log'`. Since updates to React's external store and native `NativeTabs.hidden` are not guaranteed to commit before UIKit selects a tab, pre-entry intent could race with the first destination render. The pathname was known in the render but the hidden value still depended on a separate store notification/effect sequence. A route entered directly had no early tabPress request.

Expo Router SDK 58 documents `NativeTabs.hidden` and `disableHiddenAnimation`; the native `tabPress` event is typed **non-preventable**. The current API does NOT provide a reliable JS barrier that proves the UIKit tab bar has physically disappeared before a tab selection. Consequently, this source improvement alone cannot guarantee the user-visible first frame. Do not claim such a guarantee without Xcode/iPhone evidence.

## Bounded shared-owner correction

- `src/ui/modalChromeVisibility.ts` remains the ONE tab chrome state owner. A pure `bottomTaskTabChromeHidden(pathname, entryRequested)` resolves the transient early press request **or** the authoritative full-screen `/log` route. This is one final decision, consumed by one `NativeTabs.hidden` prop. It never toggles the tab UI itself or introduces a second hidden property.
- `app/(main)/_layout.ios.tsx` resolves `taskPresented` **during render**, so the route-selected first React render sends `hidden=true` even if the external store has not updated. A layout effect now only clears the *one-shot* entry hint **while `/log` itself keeps the bar hidden**, preventing a stale hint from suppressing tabs during return. The original unmount cleanup remains. An early `tabPress` request is retained for responsiveness.
- Apple's `NativeTabs`, the `role="search"` SF Plus, selected tint, `disableHiddenAnimation`, ordinary Logs/Insights/Library tabs, and one navigation store remain intact. No `router.push` redirect, duplicate/native-to-custom tab control, modal, overlay, timer, artificial opacity fade, transform, extra background, or custom native module.
- `/log-entry` stays a separate existing root Stack destination. Its root Stack already covers the underlying tab navigator; no new tab hiding logic is attached to it. All food editor, keyboard/dock, glass, safe-area, scrolling, Library, Logs, and FixedModal code is untouched.

## Regression coverage and QA gates

Focused regression tests verify that `/log` is hidden even with no pre-press event, early press intent requests hiding before the route updates, the hint clears only once `/log` owns visibility, return to an ordinary tab shows chrome again, exactly one `NativeTabs.hidden` exists, and there are no delay, opacity, fake overlay, or extra navigation paths. The iOS source doctor now checks the same transition contract. These are **source and pure-state checks, not actual UIKit frame-order measurements**.

**Device acceptance pending:** Rebuild with Xcode and test physical iPhone high-frame-rate recording of Plus entry from Logs, Insights, and Library, plus closing/back and immediate re-entry. Capture first content frame vs actual tab bar disappearance and compare with baseline; repeat light/dark and portrait, then Quick Search keyboard, 48pt glass controls and 16pt gap. Test direct `/log-entry`, camera/voice/scan, and navigation return. If there remains even one overlap frame, native tab scene sequencing or a different architecture must be evaluated with runtime instrumentation—not another JS timing/masking patch.

**Status:** source candidate; typecheck, lint, app tests, source doctor, Xcode/Pods, real iPhone, accessibility and user visual acceptance are distinct gates. Only label those actually executed as passed.

**References:** https://docs.expo.dev/versions/v58.0.0/sdk/router/native-tabs/ ; https://docs.expo.dev/router/advanced/native-tabs/ .
