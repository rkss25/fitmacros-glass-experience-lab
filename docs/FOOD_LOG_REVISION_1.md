# Historical revision — visually rejected/incomplete, superseded by APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md

# Food Log diary — Revision 1 preview ticket (20 October 2026)

## Scope and source
Only the Today/Food Log diary presentation is redesigned. Foodnoms was studied for scannable meal sections, inline nutrient cues, compact day navigation and one obvious logging action; Apple HIG 2026 layout principles informed hierarchy and touch size. This is original fitmacros styling, not Foodnoms artwork.

- The top action stays visibly labeled **Add food**, and meal-specific plus buttons keep logging close to context.
- Day strip has seven touchable dates and week arrows, with a return-to-today action when viewing history.
- A single calorie-first progress surface shows actual/target and three smaller protein, carb and fat meters; null nutrient values are not converted to zero and incomplete totals have a disclosure.
- Individual meal groups use compact independent sections, collapsible headings, visible serving weights, P/C/F grams, right-aligned kcal, and clear empty states.
- Editing and adding foods preserve the selected calendar date on returning from the editor; serving and nutrition calculations are unchanged.
- Responsive mobile/desktop arrangement keeps the established Shell navigation and non-diary screens unmodified.

## Engineering acceptance
One GitHub off-main candidate is to pass real candidate-branch TypeScript/lint/data/domain/browser checks, inspect Vercel preview for a matching commit and compare the complete candidate against the pinned base before guarded fast-forward. The foundation validation workflow includes a narrow 'lab-review/**' branch trigger to permit true prepublication QA in Workflow A; production main continues unchanged until successful prepublication evidence.

Status: **VISUAL REVIEW PENDING**. Only the user can approve the deployed design. Native iOS/Android and installed PWA remain NOT TESTED. This document is a specification and does not, by itself, assert CI or deployment success.
