# fitmacros — Onboarding BMR Calculation Basis

**Decision date:** 19 October 2026  
**Status:** **Approved and locked product/data requirement — documentation only.** No production app, authentication, Firebase schema, calculation engine, or deployed behavior was changed or validated.

## Approved decision

1. During onboarding, ask the user to select **Sex (for BMR calculation)**, with exactly two required selections: **Male** and **Female**.
2. Explain briefly that this selection determines which sex-specific basal metabolic rate (BMR) equation is used to estimate resting energy expenditure. This is a **calculation input**, not a separate question about gender identity.
3. Save the user's **explicitly chosen** value in their own authenticated profile as `bmrCalculationSex`, with the normalized values `male` or `female`. This is a proposed stable field key for the approved data concept, not a claim that the production schema already contains it.
4. **Do not infer, guess, prepopulate or derive this selection** from display name, email, Google account, profile image or other characteristics. It must be user-selected. Do not collect a second identity field solely for BMR.
5. The user may **change the saved selection later** in Profile settings. Recalculate relevant *future* BMR/TDEE and nutrition recommendations using the newly selected calculation basis, subject to the separately designed recommendation-update policy.
6. **Preserve past applied targets and assessments.** Changes to this or other profile inputs must not silently recalculate the targets effective on prior dates. Use date-effective target versions/snapshots when the goal-management system is designed.
7. Maintain account ownership, private storage, cross-device synchronization, and appropriate access controls. The value must **not** be used for advertising targeting.

## Equation choice covered by this approval

Use the **Mifflin–St Jeor** sex-specific BMR calculation when this initial estimation method is employed:

- **Male:** `10 × weightKg + 6.25 × heightCm − 5 × ageYears + 5` kcal/day.
- **Female:** `10 × weightKg + 6.25 × heightCm − 5 × ageYears − 161` kcal/day.

These equations provide **estimated** resting metabolic rate, not a directly measured result. TDEE, calorie recommendations, macro distribution, age eligibility, optional alternate estimation methods, clinical caveats and safety bounds require further specification; they are not silently approved by this single field decision.

## Onboarding context — under discussion, NOT newly locked here

The user's working onboarding field inventory is: automatic authenticated email, birthday, required BMR calculation selection, height, current weight, activity level, goal and target weight. Goal pace, weekly weigh-ins, precise field controls, target formulas, target update timing and recommendation stability remain topics for future agreement. This document specifically locks the **Male/Female BMR calculation selection and its saved-profile/history behavior**, rather than all surrounding proposals.

## Implementation and quality checks (only if later authorized)

- Verify required selection and clear explanatory label on desktop web, mobile web, installed PWA, iOS and Android.
- Verify explicit choice is stored privately and synchronized with the account; absence/invalid values must not silently default to male or female.
- Test both Mifflin–St Jeor equation branches and unit/age conversion once the full calculation contract is approved.
- Test an edited calculation choice updates future estimates without silently rewriting prior effective calorie/macro targets or past log/Insights assessments.
- Confirm no identity inference, ads targeting, unexpected new permissions or production behavior changes.

**Approved requirement is not implemented functionality.** No deployment, rules change, or schema migration is authorized by this document.
