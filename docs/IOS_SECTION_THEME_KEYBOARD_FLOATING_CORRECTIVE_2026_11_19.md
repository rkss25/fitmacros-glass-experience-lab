# iOS screenshot corrective — section rhythm, dark list surfaces, keyboard clearance, floating calendar

**Pinned source:** `22930fdc912c9456bc2598f358169a7122099cca` · **Scope:** iOS Glass Lab. Supersedes conflicting source claims about the 18 Nov section/dock/modal corrections, without redesigning the screens.

## Screenshot/root-cause audit

- **Sections:** Logs' actual meal stack is `gap:14`, while the new Log Food pages used `gap:spacing.md` (12). A section-to-section gap is different from the small internal header-to-list gap and compact grouped-row insets. The two pages now share `sectionStackGap=14` from `tokens.ts`; Logs references the same token with **no numeric geometry change**. `ListContentRow` reduces *only its own grouped content-row* vertical padding from 10 to 8. No margins were added to headers or other screens; `ListGroup` and `ListEmptyRow` remain shared.
- **Dark theme:** `AppearanceProvider` previously restored the saved preference in an asynchronous state update but applied the shared palette afterwards in a passive effect. The grouped `flatCardSurface` could retain its light material while the screen used dark foreground, explaining the user's white/blank-looking Favorites and Recents screenshot. Palette restoration now occurs *before* updating the stored mode, with layout-phase synchronization. Canonical `ListGroup` also resolves its background directly from the current appearance context through `cardFillForAppearance`, matching the shared palette instead of trusting a stale mutated object. No new competing theme palette or screen-specific colors.
- **Keyboard:** The previous `taskDockKeyboardPadding(bottomInset)` calculation subtracted the home-indicator reserve and returned **zero** on typical iPhones. That calculation was wrong because `KeyboardAvoidingView` already owns keyboard movement. The shared dock now retains a constant non-zero `spacing.base` (16pt) keyboard-side clearance, independent of the home-indicator compensation. Resting vs active width, native Glass surfaces, tab visibility and other screen padding remain unchanged.
- **Go to Date:** The screenshot shows excessive bottom material because both the outer floating placement and its internal footer counted the full safe inset. Shared `bottomFloatingModalInsets` now gives an outer gutter exactly `spacing.screen` (17pt), matching screen sides, while the **inner** footer only reserves the remaining safe-area requirement, minimum 17pt. Thus total clearance honors larger insets without doubling them. No changes to calendar wheel dimensions (270×224 inside 292 slot), 350pt native height, picker callbacks, Today action, X-only dismissal, other floating variants, or background treatment.

## Owner map

| Role | Shared owner | Consumers |
| --- | --- | --- |
| Inter-section gap | `tokens.sectionStackGap` | Logs `today.tsx` meal stack, Log Food Pages 1/2 `LoggingModal.tsx` |
| Compact grouped food rows | `SharedList.ListContentRow` | Favorites, Recents, Search and Page 2, without changing ordinary Library/Settings `ListRow` |
| Theme of grouped list material | `tokens.cardFillForAppearance` + `SharedList.ListGroup` | All grouped list consumers; saved preference sync in `AppearanceProvider` |
| Keyboard dock clearance | `taskDockGeometry.taskDockKeyboardPadding` | Single `LoggingModal` composer; keyboard movement stays in `KeyboardAvoidingView` |
| Bottom floating modal geometry | `safeAreaGeometry.bottomFloatingModalInsets` via `ModalPresentation.FloatingModal` | Go to Date; other modal variants retained |

## Acceptance gates

- **Source:** focused positive/negative checks for single owners, canonical section gap, theme-derived card color, nonzero keyboard gap, balanced popup geometry, preserved data/camera/voice/save/calendar APIs.
- **Executable test suite:** run `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run ios:doctor` in an environment with dependencies. No local repository checkout/Xcode/connected simulator is available to this GitHub connector. **NOT EXECUTED**, do not call PASS.
- **Physical iPhone:** light↔dark appearance without an initial white list, returning Plus from other tabs, compact grouped rows with names visible, section gap identical to Logs, dock resting/focused states and ≥16pt keyboard gap, Go to Date balanced external/internal bottom spacing, native Today focus and persistent open modal, VoiceOver and touch feedback. **NOT VERIFIED**.

Changes must be validated on device before visual acceptance or screen-finalization.
