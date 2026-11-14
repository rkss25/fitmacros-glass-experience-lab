> **HISTORICAL CHECKPOINT (14 NOV 2026):** This document predates the later approved removal of Outlook from bottom navigation. Current three destinations + separate Plus and Insights/Simulator placement are recorded in [the new current decision](INSIGHTS_SIMULATOR_NAVIGATION_2026-11-14.md). Keep this historical explanation for context, not as active instructions.

# 14 November 2026 — system-prominent Plus and selected-date blue

**Source correction only; runtime/visual acceptance pending.** Pinned base: `969f16e2c6ae365577d03ecf2c3468f97aae30ae`. Isolated Glass Lab, not production. User screenshot on 14 Nov showed the browser still had five items inside one capsule and Saturday selected in black. Both contradicted the user's current design requirement.

## Approved appearance and platform ownership

- **iOS 27 / Xcode 27:** `app/(main)/_layout.ios.tsx` uses the original four ordinary native tabs (Logs, Insights, Library, Outlook), followed by exactly one `NativeTabs.Trigger name="log" prominent`. Apple supplies the separate actual Liquid Glass surface, motion and hit area. Do not apply a custom tint to the Plus. The prominent trigger technically remains a tab; its existing route returns to the previously active content tab and opens the same full-page `/log-entry` logging flow.
- **Web/Android/PWA:** The same four destinations occupy one premium opaque capsule with four stationary hitboxes. A **separate 64-point neutral Plus** sits alongside, in its own independent hit area, with a 16pt nominal gap that remains clear under separate press-growth effects. The shared `LoggingProvider.open()` drives the same Log Food page; shared ordinary press motion, no faux Apple glass.
- **Earlier iOS / Xcode:** The prominent property is supported for actual separated system presentation on iOS 27/Xcode 27; earlier platforms may present the item inline. Never try to 'fix' that using an overlapping absolute Plus. Other iOS versions need real device evaluation before selecting an alternative.
- **Outlook:** Remains a normal tab. Moving Outlook/Simulator under Insights is still an unapproved possibility, not part of this source correction.

## Date selection

The seven-day `DayCarousel` retains its existing swipe navigation and neutral borderless `dateLens` material. The selected weekday **and numeral** use semantic fitmacros accent blue (also when selected Today); Today when not selected is blue text without its own fill. iOS glass itself is untinted; only the text is blue. The *calendar picker* separately keeps its selected-blue-fill/white and today-blue-text rules.

## Preservation, evidence and next checks

Keep original navigation icons, routes and labels, full-page Plus, individual meal/day logging, camera/voice, safe save gates, compact Goals ring, Simulator calculations and 37 nutrient/persistence contracts. This is a targeted correction rather than a redesign. Update governing docs/skills and the durable source architecture validator, avoiding premature visual snapshot tests.

**Pending:** exact-SHA TypeScript/ESLint/web build, mobile-browser screenshot and interaction, iOS 27/Xcode 27 rebuilt native app and real system Plus position/selection/press, iOS 26 behavior review, VoiceOver, safe area, keyboard and user visual acceptance. No source result counts as native/device PASS.
