# Library home — Recently Added section heading rhythm

**Date:** 21 November 2026  
**Pinned GitHub baseline:** `7c1c34f01974f6916e613006ca8f43099ebac7e2`  
**User screenshot:** iPhone Library home screen with the Foods / Recipes / Meals grouped card followed by `Recently Added`. The user identified inconsistent section spacing relative to Logs.

## Source audit and precise cause

`app/(main)/library.tsx` already renders the two **outer sections** using the shared `sectionStackGap=14`, exactly as Logs and other section lists. The visually mismatched part is the section header *inside* the second section: Library used a bare `<Text style={{fontSize:18,fontWeight:'500'}}>` with intrinsic text height, followed by the existing `spacing.xs=4` gap. Logs' `MealSection` and Log Food's section headings instead use the canonical `sectionHeading={minHeight:44,fontSize:18,fontWeight:'500'}` — the heading text is centered within a 44pt heading region, then the group starts after the established 4pt intra-section gap. Library therefore had materially less **vertical heading clearance**, even though its outer gap was already correct.

**Corrective:** In **Library home only**, import `sectionHeading` from the canonical `src/ui/tokens.ts` and put `Recently Added` in a `<View style={{minHeight:sectionHeading.minHeight,justifyContent:'center'}}>` with font size/weight also sourced from the same heading token. Keep the existing nested `gap:spacing.xs` and outer `gap:sectionStackGap`. Do not invent another pixel constant, increase per-row height, add custom list geometry, new background or extra modal.

## Preservation and shared ownership

- Preserve exactly the first Foods/Recipes/Meals `ListGroup` as the first child beneath the existing `Shell` header; **do not alter its top placement or native-scroll edge strategy**. That was corrected previously to prevent collision with the page title/action.
- Preserve `SharedList.ListRow` and `ListGroup` row sizes, icons, chevrons, corner radius, dividers, menu actions, counts, and recently added item navigation/editor.
- Preserve the current existing multiline Quick Search, four-row cap and consolidated empty search handler; Library secondary categories, settings, notifications, native tab bar and Logs are not modified.
- The canonical section spacing is still 14pt outer / 44pt heading / 4pt heading-to-group. This is **presentation alignment**, not new functionality.

## Regression and validation

`tests/app/appSectionSpacingAndFoodHoldContract.test.ts` now checks Library's import and exact shared token use, that the first grouped menu remains the first section below `Shell`, that no alternative native list or negative-offset workaround was introduced, and that only `Recently Added` receives the heading wrapper. The active source doctor checks the same contract.

GitHub source inspection and detached-commit diff are **not** executable React Native tests or real iPhone evidence. The next Mac build should run `npm run ios:doctor`, `npm run typecheck`, `npm run test:app` and the usual installer before visual acceptance. On-device, compare Library's `Recently Added` title region against Logs' meal headings and Log Food's `Favorites/Recents/Search`, and confirm no unexpected hard top border, shifted first menu group, clipped rows, increased row height or introduced console/accessibility warnings. Preserve the first-section screenshot baseline.
