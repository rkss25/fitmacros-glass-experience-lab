# 2026-10-21 — focused floating navigation, flat widgets and pill feedback

**Authorized scope:** exactly the four refinements approved after the bottom-nav screenshot. This document supersedes earlier attempts that misidentified the capsule itself as the problem. No other UI flow or provider/domain logic should change.

## Root causes and owned corrections

1. **Unwanted full-width solid bottom strip.** `src/ui/Shell.tsx` set `marginBottom:88` on the entire ScrollView. This carved out a blank slab of `colors.canvas` beneath the content, making the nav appear docked in a wrapper. **Remove the margin**, keep ScrollView extending below the nav and use *contentContainer* bottom padding (safe-area aware) to scroll the last controls into reach. Keep the existing floating 4-tab capsule and independent green Plus button in their original positions.
2. **Incorrect bottom treatment.** Use one `EdgeBlur` owner in Shell for both screen ends. Top has a top-down fade; bottom has the corresponding upward-fading backdrop blur. These are noninteractive absolute overlays **behind** floating actions, with CSS backdrop-filter/masks in web browsers; native fallback behavior must be verified on devices. Do not paint a full-width solid background behind bottom navigation. **Preserve** the previously approved moving **neutral gray** active-tab highlight inside the capsule—specifically not the later white treatment; do not change active icon/label accent.
3. **Widgets appear elevated/inconsistent.** `src/ui/tokens.ts` exposes `flatCardSurface` shared by `src/ui/MetricTile.tsx` (both compact Food Logs and larger Insights modes) and `src/ui/MealSection.tsx`. Consistent white paper, 22-point corners, zero border/elevation/shadow; press interactions remain independent from idle card appearance. Keep Food Logs compact and Insights detailed, do not merge screen-specific widget presets.
4. **Date selection should be simple solid green.** In `src/ui/DayCarousel.tsx`, retain the smooth reused Animated highlighter and weekday/date logic but remove glass border, stroke, inset highlight, and shadow. Only solid accent fill and white selected text.
5. **Top action feedback affects the whole pill.** The existing `usePressPop` animation used to attach to each icon separately. `ScreenHeader` now owns one common scale value for the entire `Animated.View` wrapping `GlassSurface` and all actions. Any action triggers the common pop; individual icon wrappers only manage their entrance opacity. Maintain width transition and existing action behavior.

## Verification and delivery

- Focused browser regression in `tests/browser/floating-navigation.spec.ts` checks the bottom scrim, actual scroll overlap, safe last-entry scroll padding, tinted indicator, white flat cards, solid date fill and grouped top action pill.
- Source guards verify shared EdgeBlur usage, absence of 88px bottom margin, no glass date borders, common action scale and unchanged separate Plus.
- **Workflow A:** single GitHub `main` working copy, one guarded non-force main commit, Vercel auto deployment, user visual validation. No feature branches, preview builds or changes to `fitmacros-prod`.
- Responsive browser tests, native iOS/Android glass fallbacks, scroll capture and actual visual quality require recorded runtime/device results to claim PASS. Vercel READY does not equal visual acceptance.
