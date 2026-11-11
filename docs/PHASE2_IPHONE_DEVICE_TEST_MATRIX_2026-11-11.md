# Phase 2 — Physical iPhone verification matrix (user execution)

**Status:** PENDING user/device execution for the exact published GitHub SHA. Keep SOURCE/BUILD/VERCEL and physical iPhone evidence separate. Do not mark the entire phase accepted until the user's actual rendered/interaction review is complete.

## Before testing

1. Confirm the source SHA used for the installed native binary equals the latest documented Phase 2 GitHub `main` commit. A Vercel web deploy is not an iPhone build.
2. Build/link the actual iOS application with the current Xcode/Expo SDK 58 native modules, including `FitmacrosCalendar`, SwiftUI `@expo/ui`, `expo-glass-effect`, speech/camera and Expo Router NativeTabs.
3. Use a current iPhone supporting actual Liquid Glass (iOS 26 or later) and keep an exact iOS version, device model, install method and timestamp in your evidence. Mark unavailable conditions NOT TESTED, never PASS.
4. Capture one screenshot in light and one in dark theme for every changed native surface. Short screen recordings are preferable for gesture/press issues.

## Executable manual test itinerary

| ID | Surface | What to do | Expected preserved behavior / what to capture |
| --- | --- | --- | --- |
| N2-01 | Five system tabs | Tap Logs, Insights, Plus, Outlook and Library once each, including quick switches. | One genuine Apple tab bar, no duplicate custom bar; center Plus opens logging once; correct destinations and blue selection. |
| N2-02 | Header actions | Open Logs Share, Notifications, Settings, More; Insights Edit; Library Create. Tap actions once and rapidly. | Native responsive SwiftUI capsule/Menu/Buttons; no missed taps, icon loss, stale callbacks, detached glow or bad anchor position. |
| N2-03 | Native header accessibility | Toggle iOS Reduce Transparency ON/OFF with same screen. | The system adapts material; supported iOS does not revert to synthetic JS glass or lose tap behavior. |
| N2-04 | Settings hub native List | From Logs tap Settings, scroll both Account & Preferences and Pages & Resources; enter Profile/Goals/Appearance/Pages/Help/About/Demo and return. | Real system grouped rows, straight inner separators and native scroll; exact same seven destinations, subtitles and backed values; no nested scroll or stranded back action. |
| N2-05 | Library native List | Open Library, tap Foods/Recipes/Meals, scroll recents, open a saved item, edit/cancel/save, and return. | Category counts and recents update from the same data, native list taps work, editor retains state, system list doesn't freeze when the modal appears. |
| N2-06 | Library empty and create | Enter an empty library category, select Create, add a valid item, return, repeat for food/recipe/meal. | Empty state and create CTA visible, native + button works once, saved result appears in native list with correct data and no duplicate item. |
| N2-07 | Notifications native BottomSheet | Open Notifications, swipe down, close X, clear with Erase; reopen after each method. | Native sheet opens once, proper safe-area/detent/title/X/Erase, one dismissal, same content/empty state as fallback, and no frozen overlay. |
| N2-08 | Copy/Move meal | Logs meal ellipsis → Copy All and Move All; select destination days/meals and confirm/cancel. | Native menus, correct source/destination rules, no All Meals synthetic item, no duplication beyond intended copies, no loss of original IDs/entries. |
| N2-09 | Food row long press | Hold logged food row, invoke Copy/Move/Delete; test tap row separately. | Native long-hold menu vs single-tap food details, correct destructive semantics and no gesture collision or accidental edit. |
| N2-10 | Copy Day | Use Copy Day, choose one/multiple dates, source meal filters and confirm; cancel once. | Graphical MultiDatePicker (if linked), date selection and correct meal filters/data; preserve original source entry identities. |
| N2-11 | Go to Date | Open Go to Date, navigate months and years, cancel with X, confirm with check. | Genuine graphical iOS picker, correct day and selected date, single commit only on check, correct safe-area position. |
| N2-12 | Native Toggle/selection | Open date/meal/category value selectors in Copy/Move and food details. | Native Menu Toggle checks are compact, single/multiple selection behaves, anchor does not jump when label changes. |
| N2-13 | Fixed task modal geometry | Open Food Details, Manage Widgets, Copy/Move/Copy Day and simulator scenario editor. | Fixed modal protects camera safe area, covers original header as designed without unmounting it, 44pt X/Check actions aligned and tappable. |
| N2-14 | Dirty confirmation | Edit a form, try X or dismiss gesture, Cancel then repeat and Discard; tap rapidly. | Only one native alert appears at a time, cancel retains draft, discard closes; no stranded modal or duplicate action. |
| N2-15 | Widget and chart continuity | Change date, metric period, reorder widgets, expand/collapse categories. | Ordinary shared content transitions and reorder remain; no state or animation regression from native list work. |
| N2-16 | Appearance, text and accessibility | Check light/dark, largest practical Dynamic Type, VoiceOver, Reduce Motion, Reduce Transparency. | Usable labels, native list row focus/order and correct safe areas; no clipped actions, screen-reader loss or non-cancelable overlays. |
| N2-17 | Background and permission lifecycle | Camera/photo/barcode, voice, app background/foreground, keyboard and modal dismissal. | Existing capability/permission behavior unaffected; no double execution or stale sessions. |
| N2-18 | Fallback comparison | View same data on mobile web/PWA or Android if available. | Same fitmacros screen hierarchy, actions, colors, nutrition; no unnecessary flat downgrade; Phase 4 optical changes intentionally still pending. |

For each: record **PASS / FAIL / NOT TESTED**, platform/OS, exact commit, reproduction steps, screenshot/video reference, and whether the issue is native-only or shared. A native regression found here is a Phase 2 corrective; don't silently declare Phase 3.

## Known evidence gates

- **Source pin and exact diff** — measured by ChatGPT Workflow A publication only.
- **TypeScript/lint/web build** — measured by executed build logs only.
- **Native compilation and linked modules** — NOT TESTED in GitHub/Vercel alone.
- **Physical iPhone Liquid Glass and gesture/tap QA** — PENDING user.
- **Android/PWA/rendered web/a11y** — PENDING actual execution.
- **User visual acceptance** — PENDING.
