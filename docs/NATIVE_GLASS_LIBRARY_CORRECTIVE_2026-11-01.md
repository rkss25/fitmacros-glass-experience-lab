> **HISTORICAL / SUPERSEDED PRESENTATION (4 November 2026) — NOT CURRENT IMPLEMENTATION AUTHORITY.** See [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). Prior separately grouped native glass-button designs are history. Supported iOS uses one interactive SwiftUI glass capsule, never an independent glass surface per action. No source rollback, deletion or user visual acceptance is implied.

---

# Native Glass and Library System — Corrective Delivery, 2026-11-01

> **NATIVE-FIRST GLASS OWNER (1 November 2026 — supersedes prior header/Pover mechanics):** [Native-first header and menus](NATIVE_FIRST_HEADER_AND_MENUS_2026-11-01.md). Header uses ONE SwiftUI Host/GlassEffectContainer with native glass Buttons/Menu and system spring, not a manually stretched RN GlassView or delayed glyph slots. Destination Meals is SwiftUI Menu with native Copy Toggle and Move Button items, not a React Native Popover. Outlook subtitle: Scenarios & Projections. Source implementation does NOT prove native device rendering. Older contradictory header/dropdown paragraphs in this file are historical.


Status: source implementation. A successful web build does NOT validate real iOS animations, modal/navigation integration, or accessibility; iOS and Android device testing pending.

## Locked scope
- Primary native system tabs remain Logs · Insights · + · Outlook · Library; selected tab text and icon blue, center Plus neutral, original glass selector/bouncy behavior retained.
- iOS header stays one persistent right-anchored native GlassView. Its width animates with a small settling spring; shrinking removes surplus actions first and expansion reveals new actions only when the glass fits. Do not animate GlassView opacity or create independent buttons.
- Native contextual action menus (header, Library create, meal bulk and food long press) delegate system presentation and tap highlighting to one `NativeActionMenu` using `@expo/ui/community/menu`. Do not fake press highlights on top of SwiftUI menus. Web/PWA/Android retain their existing anchored actions with the canonical MatteAction press-recovery behavior. A native SwiftUI Popover still owns the destination-meal selection because Copy requires *persistent multiple selection*. The system may choose a different compact-iPhone presentation; do not assert identical appearance without device evidence.
- Press feedback is functional: navigable list rows use shared `MatteAction feedback="darken"` with its real tap window, rather than `immediate` dismissal that prevents the highlight from painting.
- Center Plus is still one native tab. SDK58 tabPress events **cannot** prevent default navigation. Do not claim a genuine no-selection action tab. The source avoids additional tab-bar hide/unhide and presents the existing Log Food modal after the previous tab route is restored. Real iOS verification must check whether any residual tab switch is visible; no custom UIKit overlay or setTimeout masking may be introduced without approval.
- `SharedList.tsx` is the canonical list vocabulary: `ListGroup`, `ListRow`, `ListEmptyState`, `sharedListRowStyle`. Adopted in Library categories, recent items, Settings, and Widget Manager. Shared style includes group silhouette, dividers, regular/compact density and flexible icon/row action slots. Preserve screen-level content and semantics.
- Library canonical icons are Apple / CookingPot / UtensilsCrossed. Remove redundant description. Show Recently Added, not Recently Modified. Save `createdAt` on newly-created personal foods/collections and preserve it through edits, including persistence. Older records with missing creation time remain unknown and sort after known timestamps by stable ID, never inventing creation from last edit.
- Category screens retain their own back header and show one 44pt native-glass +. Empty pages use one centered reusable state with No Foods/Recipes/Meals, category icon, short guidance and a blue Create button; creation flows are unchanged.
- Shared FixedModal scroll owns the full visual sheet, with bottom safe-area padding INSIDE scroll content. The last row must scroll into view; no empty spacer below a clipped ScrollView. The top blur/header stays as approved.
- Preserve category/nutrient colors, charts, logging and scenario logic, existing navigation/URLs, and all screen-specific shortcuts.

## Evidence and remaining gates
- Source contracts must cover correct native ownership, creation timestamps, ordered sort, shared rows, modal bottom bounds, menu callbacks and Plus route restore.
- Execute TS typecheck, lint with zero warnings, source tests, web export and browser QA where possible; no new touched-scope accessibility/console noise.
- Physical iOS validation REQUIRED: the 1→4→1 glass morph, 44pt singleton, system menu item feedback, Copy/Move multiple selection, flash-free Plus, tab bar stability, floating FixedModal last-item visibility, light/dark, Reduce Transparency, VoiceOver, device widths. Verify no double action, touch-through, or stale pressed states.
- SDK58's native tab action limitation is still a known caveat; if the + is not truly flash-free on device, further work must be based on confirmed iOS behavior, not an invented API.
- Cross-platform browser/mobile/PWA/Android: create and edit item paths, accessibility and line wrapping, list row feedback, scroll behavior, empty states and stable navigation.
