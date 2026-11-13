# Native iOS corrective Phase 2 — Headers, menus and actions

**Date:** 13 November 2026. **Baseline:** `81167176a5de7c4549321e98f1cf553231293e20` on isolated `rkss25/fitmacros-glass-experience-lab/main`. **Scope:** Phase 2 of the user-approved six-phase corrective roadmap, not the older 11–13 November development phases. No production application, domain, provider or billing changes.

> Source candidate only. Physical iOS / Xcode / touch / accessibility / user visual acceptance remain PENDING. Do not call any of the 36 audit findings visually closed on source or Vercel evidence.

## Verified root causes and shared correction

| Concern | Shared owner / affected consumers | Phase 2 change |
| --- | --- | --- |
| One-action iOS header invisible touch area | `Shell.PersistentHeaderActions` + `NativeAdaptiveHeader.ios.tsx`; Insights, Outlook, Library, Logs | Previously, every SwiftUI `Host` occupied the full 209pt four-action width, even when the visible capsule was only 44pt; the wrapper also used `pointerEvents="auto"`. Keep the root reservation transparent to touch, right-align the SwiftUI Host and give it exactly the visible capsule width. Do not add an overlay or fake glass. |
| Parallel header slot and icon geometry | `headerMaterialMath.ts`, new `HeaderActionGlyph.tsx`, `Shell.tsx`, `NativeAdaptiveHeader.ios.tsx`, `PageHeader.tsx` | One action-slot sizing, gap, capsule-width formula and Lucide optical glyph renderer for all main-header native/fallback and secondary Back/Create consumers. Preserve 44pt touch targets, the existing navigation controls and ordinary cross-platform presentation. |
| Native menu may have no actions during first paint | `ScreenHeader` registration and `PersistentHeaderActions` subscription in `Shell.tsx` | Install the existing same-semantic action registration/subscription in React layout effects before painting native SwiftUI menus; retain stable registration key and latest-callback forwarding to prevent stale route/scroll callbacks. No new menu state owner. |
| Header native material/press | `NativeAdaptiveHeader.ios.tsx` | Retain one real SwiftUI interactive glass capsule with OS-managed animation and native `Button`/`Menu` controls; no individual icon wrappers with artificial glass bloom or JS press timers. The width correction changes layout/hit geometry, not business callbacks. |
| Native menu icons | Native `Button.systemImage`, shared `HeaderMenuAction.Icon` | Preserve all six supported native menu icons from Phase 1 and the exact original Lucide category icons in Library rows and fallback menus. Expo's SwiftUI `Menu` does not reliably render RNHostView inside an action row; SF Symbols are the supported adapter. **Exact Library glyph identity remains OPEN for real iOS review, not falsely passed.** |

## Protected functionality

Logs Share, Notifications, Settings and More actions; Go to Date, Copy Day and Clear Day; Library New Food/Recipe/Meal; Insights Edit; Outlook Configure; secondary navigation Back/Create; Calendar and modal source from Phase 1; saved log IDs; nutrition/persistence; simulator/report/export; camera/voice; five native tabs; fallback interaction. No arbitrary style-geometry snapshot tests are added.

## Verification matrix

- **Source:** exact pinned-base blobs, one shared geometry and glyph owner, menu action/callback identity, 44pt targets, no invisible full-width SwiftUI Host, no new alternative header or menu presenter; inspect exact candidate diff before release.
- **Web:** TypeScript, lint and web export on exact published SHA if Vercel completes. These checks cannot validate the iOS `Host`, UIKit touch routing, native Menu symbols or animation.
- **iOS native:** install a fresh build, compare Logs four-action capsule, Insights one-action Edit, Outlook one-action Configure, Library one-action Create, and secondary Library Foods Back/Create. Check tap hitboxes on both sides of the one-action capsule; quick route transitions, repeated first-tap menu opening, share/notification/settings callbacks, menu icon visibility, Reduce Motion and Transparency, light/dark and VoiceOver.
- **Rendered acceptance:** consistent icon scale, material and whole-capsule response without independent icon shine; menu remains native with correct icon semantics, placement and destructive actions. None of this is marked accepted without user screenshots/confirmation.

**Next planned source phase:** Phase 3 — shared modal and form consistency. Phase 4 — calendar. Phase 5 — lists/feedback. Phase 6 — comprehensive owner/consumer cleanup, then integrated native acceptance. Any Phase 2 iPhone failure remains open and should be corrected at the canonical owner, not screen-by-screen.
