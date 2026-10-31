> **SUPERSEDED / HISTORICAL:** Current authority is [Unified neutral five-tab Liquid Glass corrective](UNIFIED_NEUTRAL_GLASS_NAV_CORRECTIVE_2026-10-31.md). Do not restore the split UIKit bar, detached Plus, accent navigation, or 52pt modal actions.

# Four destinations + detached neutral Liquid Glass Plus — 2026-10-31

Status: authorized source correction; native and cross-platform runtime validation pending.

The current bottom navigation has exactly four destinations: **Logs, Insights, Library, More**. Simulator remains a secondary page under More. The temporary center Log tab is removed. The contextual header ellipsis and selected-date neutral glass material remain unchanged.

On iOS, Expo Router `NativeTabs` exclusively owns the navigation bar. `NativeDetachedLogAction.ios.tsx` mounts a **separate 64pt SwiftUI system glass button**, above and to the right of the native bar, without a colored glass background; only the Plus glyph is blue `#007AFF`. No duplicated UIKit tab bar, `BottomAccessory`, dummy tab, or custom refraction. The button opens the existing Log Food modal and hides during logging/keyboard presentation.

On web/PWA/Android, four items remain in the shared neutral glass capsule and an independent 64pt neutral-glass Plus is immediately to its right. Active tab/icon and Plus glyph use blue; inactive items remain neutral. No changes to charts, app features, headers, date ownership, typography or modals.

Verification: run TypeScript, lint, contract tests and web build. Real iPhone validation must separately verify glass optics, location, tap/hold, Log Food lifecycle, tab selection, safe areas, keyboard, rotation, VoiceOver, light/dark/reduced transparency. Test browser/PWA/Android and ensure no new console/accessibility warnings in touched components. Source checks do not establish native acceptance.
