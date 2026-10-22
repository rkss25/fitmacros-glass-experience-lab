# 22 October 2026 — Liquid Glass material and meal-card corrective delivery

> **HISTORICAL REJECTED CANDIDATE — not current design authority.** This earlier report documents `3015ed7` implementation; its conspicuous rim outlines, shadows, ringed buttons, active-nav glow and bottom blur overlay were rejected by the user. Current binding direction: [NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md), native iOS proper glass AND motion first, web/Android fallbacks second. Keep this file as a historical source description; the docs-only contract update does not change the running UI.

## Scope and authority
Workflow A on \`rkss25/fitmacros-glass-experience-lab\` only. \`fitmacros-prod\` untouched. The latest user's iPhone Safari screenshots supersede the previous dull neutral-control treatment. This is a corrective source candidate, not a visual acceptance claim.

## Canonical ownership
- \`src/ui/GlassSurface.tsx\` is the single source of truth for interactive material, native iOS GlassView (Expo SDK 57) runtime guards, non-iOS/web translucent fallbacks, luminous rim and restrained elevation, and reusable GlassControl.
- \`src/ui/tokens.ts\` owns flat white content-card appearance. Goal, meal, chart and four mini-meal cards stay flat, non-glass; mini cards now use the canonical card surface/radius.
- \`src/ui/Shell.tsx\` owns persistent top action and bottom navigation motion, and uses the shared glass material. The Animated.Value and navigation callbacks remain unchanged; the active highlighter uses the same native/fallback material in its existing animated wrapper, no glow on labels/icons.
- \`src/ui/PeriodNavPill.tsx\` owns weekly/insights period control. \`app/metric.tsx\` uses the same material for its segmented period selector.
- \`src/ui/NutritionFacts.tsx\`, \`app/today.tsx\`, and \`src/ui/MealCopySheet.tsx\` use one shared GlassControl for close, check, cancel, destructive and copy actions.
- \`src/ui/MealSection.tsx\` owns the anchored Copy/Delete All action menu: ellipsis is in the Total header, the balanced Entries divider is restored with no extraneous spacer or changed text width. Entry-row actions remain untouched.
- \`src/ui/HeaderChrome.tsx\` retains the mirrored continuous gradient blur treatment. Existing date-selection authority and bottom highlight animation logic are not modified.

## Platform contract
On a compiled iOS 26+ native runtime with the glass effect API and Liquid Glass enabled, use Expo GlassView. The component does not set animated opacity to zero. On iOS Safari/PWA, Android and desktop browser use bright translucent surfaces, WebKit backdrop blur when available, inset reflections, white rim, soft contour and shadow. Ordinary content cards are not glass. No native iOS verification is claimed without device/runtime evidence.

## Validation gates
Source-level targeted contract review: new surface owner, all touchpoints, chart/date state unchanged, menu geometry and code references. Run typecheck, lint, app tests, browser rendering and Expo web export where the existing project CI/runtime permits. Treat \`NOT TESTED\` as distinct from \`PASS\`. Vercel READY is separate from user visual approval. **USER REVIEW PENDING.**

## Additional shared modal consistency
The logging sheet Close control, voice recording Restart/Close, food editor Close/Back and Insights metric Back action now share GlassControl. The existing primary action logic and food-entry validation are untouched. The progressive edge blur preserves 10/17/29px mask bands and mirrored top/bottom treatment while increasing concealment density smoothly, without introducing an opaque panel or conditional date hiding.

## Cross-platform and user signoff
- Expo SDK: 57.0.22; expo-glass-effect: ~57.0.3. Native implementation needs a compatible iOS 26+/supported binary; unsupported runtimes receive a fallthrough View with common glass styling.
- Browser/UI regression fixtures assert bright navigation material, glass highlighter stroke, card fill, no icon/label glow, correct ellipsis hierarchy and symmetric Entries divider, Copy/Delete All, modal, period controls, and date/highlighter behavior.
- Full npm CI, real Safari screen comparison, signed native iOS/Android, and user acceptance remain separate gates unless results are observed after publication.
