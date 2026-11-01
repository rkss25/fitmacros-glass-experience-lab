# Major-screen navigation and shortcuts — 1 November 2026

Status: source implementation candidate; direct-device/Xcode, browser interaction and user visual acceptance NOT TESTED.

## Approved destinations
- Exactly five primary tab positions: Logs, Insights, center Log Food (+), Outlook, Library. iOS owns the system native Liquid Glass tab bar and blue active tint; no UIKit split bar, custom iOS tab overlay or separate Plus.
- Outlook is the user-facing name for the existing Simulator. Use Lucide sliders-horizontal with 24×24 transparent PNG sources at 1×/2×/3× on iOS and the Lucide React Native glyph in the shared web/PWA/Android bar.
- Outlook is a first-class native-tab route `/(main)/outlook`. The old `/simulator` page and its PDF, data, editor, and incoming deep links are retained. Do not duplicate projection logic.
- The former More page is renamed **Settings** and accessed through Logs' header shortcut at `/settings-hub`. A legacy `/more` URL redirects to it, preserving old links and navigation to Profile, Goals, Appearance, Pages, Help, About and Demo Tools. Simulator is no longer redundantly shown in Settings.
- The persistent header glass pill must derive its width from 44pt hit slots and the same 7pt gap + 6pt lateral padding, so 1 and 4 actions never overflow or leave an unexplained empty pillar. Retain scroll-triggered title shrinking and subtitle reveal.

## Route-specific actions
- Logs: Share, Notifications, Settings, More actions. Settings opens the former More destination; ellipsis is a native SwiftUI-backed menu with **Go to Date**, **Copy Day** second, and destructive **Clear Day** third, preserving confirmation. Copy Day opens FixedModal with native multi-date selection and compact per-meal food preview, duplicating source entries without meal remapping. **Edit Widgets is absent from this header menu**; the existing Goals/Edit widget manager is still functional.
- Insights: a single Pen icon opening the existing insights Widget Manager; remove Widgets page heading and the duplicate text Edit action. **Analytics** appears as the scrolling header subtitle; no Share/Notifications/menu in the header.
- Outlook: a single Settings-2 icon opens the existing scenario-configuration editor; all scenario projection and PDF functionality is identical.
- Library: one Square-Pen icon opens **New Food**, **New Recipe**, **New Meal** with their existing modal editors. This replaces the redundant inline Create chooser. Native iOS uses the shared MenuView and platform symbols; web/PWA/Android use the existing popover with Lucide row icons. It is not the Log Food +.
- Library categories and saved-item editing stay unchanged; all primary actions retain accessible labels and 44pt tap targets.

## Independent QA / native evidence
- Verify actual iOS tab order and system selector; selected blue accent, Plus neutrality, Outlook icon asset sizes and labels, tab-switch / Plus return behavior.
- On device check Logs four-item native capsule fits all iPhone widths and no title overlap; native menu animates toward its ellipsis, shows Go to Date / Clear Day icons, confirms destructive actions, and Settings navigates/back correctly.
- Verify Insights Pen and scroll-to-Analytics, Library Square-Pen choices and editor lifecycle, Outlook Settings-2 and scenario persistence with no user profile mutation.
- Verify web/mobile web/PWA/Android equivalent actions, 44pt controls, menu dismissal, title/viewport safe areas, dark/reduced-transparency, VoiceOver and no newly introduced console/accessibility noise. Do not report browser or device success from source-only checks.
- Out of scope: migrate MealSection floating menus, nested destination-meal picker, and complex FixedModal/FloatModal presentation to new native ownership. Discuss/approve as subsequent dedicated migrations.
