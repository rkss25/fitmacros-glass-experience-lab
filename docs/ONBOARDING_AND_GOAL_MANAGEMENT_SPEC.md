# fitmacros — Onboarding, Personalized Targets & Weight-Goal Management

**Decision checkpoint:** 19 October 2026  
**Authority:** User-approved onboarding field requirements, BMR calculation selection, editable calculated recommendations, historical target integrity, **unrestricted individual weight logs + weekly weight-change goals/progress measurement**, and a research-backed calculation standard in the fitmacros Glass Experience Lab discussion.  
**Status:** **Approved product requirements + explicitly labeled implementation proposals/open decisions. DOCUMENTATION ONLY.** No application code, Firebase security rules, runtime calculation implementation, subscriptions or authentication settings changed.

> **This is the canonical onboarding and goal-management design specification.** The former `ONBOARDING_BMR_CALCULATION_SPEC.md` is a pointer to this document, not a second source of truth. Do not silently interpret examples, proposed field names, formulas beyond the agreed BMR equation, thresholds or UX step boundaries as fully approved implementation requirements.

## 1. Product intent and approved decisions

- Collect **only the user information required** for personalized starting targets; do not ask for a legal/full name, profile photo, address or phone number as onboarding requirements.
- **Required initial information (8 fields)**: (1) account email populated through verified authentication; (2) birthday; (3) Male/Female BMR calculation selection; (4) height; (5) current weight; (6) activity level; (7) goal (lose/maintain/gain); (8) target weight. Every non-auth field must be explicitly reviewable/editable by the user.
- Use the inputs to calculate **age, estimated BMR, estimated TDEE and proposed daily calorie, protein, carbohydrate and fat targets**. Show and save a coherent starting recommendation after onboarding rather than pretending the user's entries are already measured energy expenditure.
- Calculated recommendations and applied targets are **distinct**. Users may change targets later. A manual target override must not be silently replaced by a recalculation.
- **Maintain target history by effective date**. Changes to user profile, body weight, activity or goals must not retroactively change historical daily calorie/macro goals and Insights evaluations. Avoid overwriting a single global target and reapplying it to the past.
- **Unlimited-frequency weight logging:** Users may record actual weights whenever they wish (daily, multiple times per week, weekly, irregularly). Show **every valid recorded measurement** in weight history. **Weekly is exclusively the weight-goal rate and progress-evaluation unit**, not a logging requirement or reminder schedule. Derive weekly progress from actual time-stamped records without inventing missing observations, coercing weekly entry or overwriting daily measurements. Exact aggregation and smoothing are implementation proposals pending review.
- **Scientific evidence is mandatory:** BMR, PAL-based activity/TDEE factors, weight-goal pace, calorie deficit/surplus, macro distribution and adaptive target rules must cite primary studies, major scientific/clinical guidelines or authoritative consensus sources. Do not treat a common internet calculator coefficient as a research-backed standard without tracing its origin.
- Retain the approved **universal signed-in Firebase account cloud data/synchronization** for Free and Premium with offline-capable interaction, privacy and cost optimization. See `STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md`.
- **No Gemini/remote generative AI** is required for ordinary onboarding, BMR/TDEE, target calculation, weigh-ins or target adaptation.

## 2. Complete onboarding input contract

Fields are **required to complete personalized onboarding**, not necessarily required to authenticate or to initialize an account shell. Avoid duplicated identity/profile information. All personal fields are private to the account.

| # | Input / UI label | Required? | Source | Proposed canonical representation | Validation and behavior |
|---|---|---|---|---|---|
| 1 | **Email** | Yes | Verified authenticated Google account or confirmed email magic link; no extra email form after verified auth | Firebase Auth UID as stable key; verified email from provider/auth | Never key nutrition records by email. Account UID remains stable when a provider changes email. Name not required. |
| 2 | **Birthday** | Yes | Explicit user date selection | `dateOfBirth` = `YYYY-MM-DD` civil date | Validate real calendar date, not future; age computed as of an explicit local/target date, not permanently persisted as editable age. Eligible ages/safety policy remain undecided. |
| 3 | **Sex (for BMR calculation)** | Yes | Explicit Male or Female selection | `bmrCalculationSex` = `male` / `female` | No inference from Google identity/email/name. Used to select Mifflin–St Jeor equation; no separate gender-identity question needed for this calculation. Editable later. |
| 4 | **Height** | Yes | User entry | `heightCm` positive number, normalized to cm | Allow understandable metric/imperial UI and safe conversion; exact min/max and precision policy need validation. |
| 5 | **Current weight** | Yes | User entry | `currentWeightKg` positive number, normalized to kg; record dated initial weigh-in | Keep measurement history, source, time and unit; allow later edits and unrestricted weight entries. Don't overwrite the original starting measurement silently. |
| 6 | **Activity level** | Yes | Explicit selection | `activityLevel` enumerated value | Present human-readable activity descriptions. Exact labels/factors and handling of wearable Burn estimates are to be decided; do not double-count activity. |
| 7 | **Goal** | Yes | Explicit selection | `goal` = lose / maintain / gain (stable mapping to be defined) | First choose direction: Lose Weight, Maintain Weight, Gain Weight. Validate consistency with target weight. Do not infer goal merely from weight difference. |
| 8 | **Target weight** | Yes | User entry or explicit confirmation of sensible default for maintenance | `targetWeightKg` positive number, normalized to kg | Distinct from current weight. For maintenance, **propose** pre-populating current weight but require explicit review/confirmation. For lose/gain, check direction consistency and show actionable guidance. |

**Required count: eight fields, including automatically obtained authenticated email.** The Firebase user UID is an implicit account identifier, **not a ninth question**.

**Authentication choice is not yet locked:** user is considering **Google Sign-In and email magic-link only** for ease of implementation. Validate native iOS App Store third-party sign-in/equivalent privacy requirements and account-linking before making the provider list final. Do not silently reintroduce Facebook, Apple, passwords or other providers in this new Lab; equally, do not claim Google+magic-link alone is confirmed App Store compliant. Masked/relay email can only be supported where the selected provider actually offers it; do not promise Apple private relay from Google or magic links.

**Optional/non-required:** name, nickname/display name, picture, phone, address, manual birth-year text, ad demographic information, Apple Health/Health Connect permissions. Avoid collecting more information merely to improve ad targeting.

## 3. Onboarding information architecture (structure proposal for UX review)

A compact, progressive flow is recommended; exact screen count, text, visual composition and components are **not approved art/UI**.

1. **Authenticate:** Google / magic email link candidate, verified email inherited automatically; no name screen.
2. **About you:** birthday, required Male/Female BMR selection, height and current weight; units offered without extra permanent questions.
3. **Lifestyle:** clearly explained activity level.
4. **Your goal:** lose / maintain / gain, then target weight; optional/necessary pace choice discussed below.
5. **Recommended targets / confirmation:** preview estimated age, BMR, TDEE, calories and macros with explanation that these are estimates and will evolve; allow user adjustment and explicitly confirm the first applied target revision.
6. **Enter app:** save canonical profile and initial dated weight measurement and target version atomically or through an idempotent recoverable workflow, with honest offline/sync state; avoid duplicate onboarding saves.

The app should never claim onboarding is complete if necessary inputs or its first applied target version failed to save. Recover drafts safely if connection is interrupted. Exact UX screens, permissions, user-facing formulas and fallback messaging require design review.

## 4. Computation contract — facts, approved behavior, unresolved policies

| Derived data | Dependency | Formula / rule | State |
|---|---|---|---|
| **Age in years** | Birthday + as-of date | Completed birthdays elapsed on the relevant date; account for leap birthdays/time-zone date boundaries | Required derived input; exact leap-day rule to finalize |
| **Estimated BMR (kcal/day)** | Age, current weight (kg), height (cm), explicit BMR calculation sex | Mifflin–St Jeor: Male = 10W + 6.25H − 5A + 5; Female = 10W + 6.25H − 5A − 161 | **Calculation branch approved**; guardrails and estimate presentation need review |
| **Estimated TDEE (kcal/day)** | Estimated resting energy, habitual activity and optional separately approved Burn inputs | **Evidence-based PAL approach**: TEE ≈ resting energy × physical activity level. FAO/WHO/UNU adult PAL ranges are 1.40–1.69 sedentary/light, 1.70–1.99 moderate/active, 2.00–2.40 vigorous. These are published ranges, **not approved exact default coefficients**; mapping to UX options, Mifflin REE versus measured BMR distinction, and wearable double-count handling need review. | Required output; established reference approved as basis, final implementation mapping open |
| **Goal-based recommended calories (kcal/day)** | Estimated TDEE, lose/maintain/gain, selected pace/timeframe, safety policy | Maintenance close to estimated TDEE; deficit for losing and surplus for gaining, with validated individual bounds | Required output; actual deficit/surplus mathematics, safety floors and pace presets **OPEN** |
| **Recommended macros (g/day)** | Recommended calories, goal and future nutrition policy | Protein/fat/carbs allocation must be energy consistent (conventional 4/4/9 energy factors as applicable); exact ratio, per-kg strategy, floors and rounding **OPEN** | Required outputs, algorithm not yet approved |

**Critical gap:** Goal direction + target weight determine *what* weight outcome is desired but **do not by themselves determine the daily calorie deficit/surplus**. To produce a defensible individual calorie target, the engine needs an explicit **weekly weight-change **goal rate** (e.g., kg/week), target date, or an approved scientifically justified default**. The user likes Foodnoms' lose/maintain/gain goal structure; **exact required pace control, choice options and safeguards have not yet been approved**. Do not silently invent a universal 0.5 kg/week prescription or a fixed calorie floor.

For ages or conditions outside validated adult equation usage, the implementation must adopt an approved eligibility/safety/fallback policy; do not silently present adult-derived recommendations as reliable for everyone.

**No hidden redefinition of the approved 37 nutrition metrics.** Protein, carbohydrate and fat here are target quantities for the approved core metrics, not new dietary fields or invented micronutrient targets. A BMR estimate is not directly measured Burn, and TDEE is not itself a measured wearable calorie result.

## 4A. Scientific foundation and multiplier provenance — mandatory engineering evidence

**Research standard LOCKED:** All numerical recommendations must be traceable to high-quality scientific evidence, with reference URL/DOI, publication year, target population, exact formula/units, limitations, and the chosen local implementation/mapping version. Scientific **ranges** are not secretly exact user-facing defaults. Review updated reputable guidance when implementing and document why alternatives were not chosen.

| Subsystem | Primary published source | Directly supported | What still requires a fitmacros decision |
|---|---|---|---|
| **Resting energy / BMR estimate** | Mifflin MD et al., *American Journal of Clinical Nutrition* (1990), DOI 10.1093/ajcn/51.2.241 — https://pubmed.ncbi.nlm.nih.gov/2305711/ | Sex-specific Mifflin–St Jeor formulas with measured reference population of healthy adults aged 19–78. The paper calls the measured quantity resting energy expenditure (REE), close to but not technically identical with strictly measured basal rate. | Eligibility limitations, estimates/uncertainty text, clinical exclusions and corrections |
| **Activity multipliers / physical activity levels** | FAO/WHO/UNU *Human Energy Requirements*, §5.3/Table 5.3 — https://www.fao.org/4/y5686e/y5686e07.htm ; PAL definition https://www.fao.org/4/y5686e/y5686e05.htm | PAL = TEE / BMR; **1.40–1.69** for sedentary/light, **1.70–1.99** active/moderate, **2.00–2.40** vigorous. These are **ranges**, not universal fixed activity values. | UI activity choices and defensible selected points in ranges; REE/BMR proxy uncertainties; safely integrate optional observed Burn without double counting |
| **Weekly weight-goal pace** | CDC, *Steps for Losing Weight* (2025) — https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html | Adults pursuing weight loss often benefit from a gradual pace; CDC cites about 1–2 lb/week as general guidance, **not** a blanket safe prescription for every age/body/condition or for gaining weight. | Personalized safety thresholds, lose/gain rate options, direction/target consistency and eligibility |
| **Adaptive body weight and calorie changes** | NIDDK, *Research Behind the Body Weight Planner* — https://www.niddk.nih.gov/research-funding/at-niddk/labs-branches/laboratory-biological-modeling/integrative-physiology-section/research/body-weight-planner | Human weight response and energy use adapt over time; not justified to predict long-term progress from a permanently fixed 3,500 kcal/lb rule. | Which practical model to implement, calibration/testing, uncertainty and safe update thresholds |
| **Macronutrient evidence** | National Academies, *Dietary Reference Intakes*, adult AMDR table — https://www.nationalacademies.org/read/27957/chapter/5 | General adult intake ranges: **carbohydrate 45–65%**, **fat 20–35%**, **protein 10–35%** of energy. These are population ranges, **not** a personalized ratio or automatic athlete/weight-loss macro formula. | Recommended percentages or protein g/kg strategy by goal, rounding, minimum nutrition requirements and opt-in manual overrides |

**Important multiplier accuracy:** Do not label the familiar online 1.2/1.375/1.55/1.725/1.9 preset sequence as "the FAO/WHO standard"; it is not the above FAO/WHO adult PAL category table. The exact UX-level multiplier set requires an explicit mapping and evidence review, with sedentary population, activity intensity and uncertainty considered. **Do not add wearable active calories on top of a TDEE that already incorporates that activity.**

**Scope and safety:** The NIDDK Body Weight Planner applies to adults 18+ and excludes pregnancy/breastfeeding; the original Mifflin cohort studied ages 19–78. Do not claim these formulas are automatically suitable for all ages/physiological circumstances. Formulas and weekly rates are **estimates** rather than diagnoses, guarantees, or individual medical advice. No Gemini or paid AI needed for calculations.

## 5. Model current profile, recommendations and applied targets separately

**Architecture proposal — logical entities and suggested keys, NOT an approved physical Firestore schema or a statement of existing implementation.**

- **Authentication identity:** `uid` (immutable account identity), provider-verified email and auth status; email is not the Firestore document key.
- **Current profile:** `dateOfBirth`, `bmrCalculationSex`, `heightCm`, `currentWeightKg`, `activityLevel`, `goal`, `targetWeightKg`, optional units/time zone and relevant profile revision metadata.
- **Body-weight measurements:** append/correct individually dated records with `measurementId`, `effectiveAt`, `weightKg`, `source` (user entry versus any future permitted integration), and record revision. Initial onboarding weight is the first measurement; **all subsequent user-recorded weights at any frequency** are preserved as individual time-stamped records, not collapsed into weekly records.
- **Calculated recommendations:** values `ageAsOf`, `bmrKcal`, `tdeeKcal`, `recommendedKcal`, `recommendedProteinG`, `recommendedCarbsG`, `recommendedFatG`, plus `calculationVersion`, input revision/source, policy version and calculation as-of date. Can be computed/cached locally and need not become a new cloud document each time a UI opens.
- **Applied target revisions:** stable `targetVersionId`, `effectiveFromDayKey` in the user's chosen day-timezone, goals and applied kcal/protein/carbs/fat, source (`engine_recommended` vs `user_override`), relevant input/reference versions, creation timestamp, revision and non-retroactive correction policy.
- **User override semantics:** keep the actual **calculated recommendation** distinct from the **currently applied user-selected targets**, potentially per field. If user overrides a value, an input change may update the recommendation but must not silently clobber the manual applied override.
- **Profile revision / goal event:** capture which input changed, when, optional reason and recomputation version to explain why later targets differ. Do not log redundant/no-op changes or write an entire new historical profile on each page view.
- **Historical daily evaluation:** food entries retain their own dated nutrient/quantity snapshots; compare daily intake with the applied target **effective on that date**, not today's current target. Avoid duplicating per-day targets unnecessarily unless a materialized cache is justified and invalidated safely.

**Production migration mapping (read-only audit):** At audited `fitmacros-prod` commit `86d83e80d25dc0d50a86540606d21b313c5ad6b9`, Firestore rules show `profile.sex`, `profile.dateOfBirth`, `profile.heightCm`, `profile.currentWeightKg`, `profile.targetWeightKg`, `profile.activityLevel`, `profile.goal`, an `activeTarget` with `effectiveFromDayKey`, `users/{uid}/targets/{targetId}` and `weight_logs/{dayId}`. The actual source/runtime conversion, target read rules, deployed schema, invariants and fields must be audited before migration. **Do not assume `profile.sex` already equals the new `bmrCalculationSex` field or that existing target records satisfy the new history contract.** Do not double-store independently mutable weights without a reconciliation policy.

## 6. Target-history invariants — product requirement, not optional

1. A target revision has a clear effective start date; for any day, resolve **the most recent applicable effective version**, with deterministic tie-breaking and timezone rules. No changes to earlier target applicability without explicit historical correction semantics.
2. **Example:** On October 18 the applied target is 2,000 kcal; on October 20 a new revision applies 1,800 kcal. Viewing October 18 **must use 2,000**, not 1,800. Both calories and macros follow the same effective version, unless the user explicitly edited separate targets under an approved override contract.
3. The calculation may show an updated recommendation before it is applied. **Pending recommendation != applied target**. Changes to height, weight, activity, birthday, sex calculation basis, goal, target weight or goal pace should deterministically recalculate relevant recommendations. Whether automatic updates are immediately applied, proposed for confirmation, or take effect next day remains **OPEN**.
4. User-entered manual calorie/macro overrides are respected; no silent reset to formula defaults on a profile edit, re-login, weight-log event or sync event.
5. No-op recalculations should not create a new Firestore target version. Persist an applied version only for meaningful target changes; derived age/BMR/TDEE can be cached with version invalidation.
6. Offline/multi-device events require stable IDs, idempotency, safe merging, client/server time reconciliation and detection of concurrent conflicting goal edits; never use unsafely naïve last-write-wins to discard a target revision.
7. Edits/deletions of food entries must continue to affect the correct day's intake totals; they **must not** silently change the target that was in effect on that day.
8. Historic target versions must remain available through Free/Premium account sync. Premium downgrade/cancellation must not erase normal target history.

### Illustrative timeline (not a locked today/tomorrow policy)

| Effective day | Version | Applied kcal | Recorded food intake | Correct evaluation input |
|---|---|---|---|---|
| Oct 18 | V1 | 2,000 | 1,950 | Compare 1,950 with 2,000 |
| Oct 19 | V1 | 2,000 | 1,980 | Compare 1,980 with 2,000 |
| Oct 20 | V2 | 1,800 | 1,850 | Compare 1,850 with 1,800 |

A pass/fail status, tolerance or adherence threshold is **not defined here**. The point is that dated targets must not be retroactively rewritten.

## 7. Weekly weight-goal pace and progress evaluation — corrected approved behavior

**LOCKED clarification:** **Weight-goal pace is expressed and assessed weekly.** Actual **weight logs have NO weekly-only restriction**; the user can enter them on any day or multiple times within a week. The Weight screen shows every actual logged value, with correct date, units and source. The weekly rate is a **derived comparison**, never the storage frequency.

**Example:** A lose-weight goal might be expressed as **−0.5 kg/week** (example, not an approved or universally safe target). A user logs 80.0 kg Monday, 79.8 kg Thursday, 79.5 kg Saturday, and 79.6 kg next Tuesday. Keep and display **all four measurements**; derive an evidence-appropriate weekly progress estimate from their timestamps. Do not require a Sunday weigh-in, omit intermediate readings or invent a weight for missing days.

**Proposed weekly progress algorithm, NOT yet approved as a fixed formula:**

1. Store every genuine measurement with measured timestamp, normalized `weightKg`, source and stable ID; permit corrections with audit safety.
2. Compute weekly progress using **recorded values over real elapsed time**, with an appropriate rolling-window, smoothed trend or robust aggregation strategy. Define day/timezone boundaries and treatment of multiple same-day measurements before coding. Never force observations into seven-day-only data rows.
3. If observations are too sparse, stale or conflicting for a reliable weekly-rate estimate, show **insufficient data** rather than generating a made-up progress number or assuming weight change is zero.
4. Compare **observed weekly trend** to the user-selected weekly **goal rate**; display all raw measurements and optionally an identifiable trend line separately. Measurements, smoothing, weekly goal and projection must remain distinguishable.
5. Do not automatically overwrite previously applied calorie/macro targets on each new log. Any recommended adjustment depends on adequate observations, uncertainty and scientifically supported thresholds; apply only via new date-effective target versions under a future approved update policy.
6. If the user edits a historical weight measurement, update affected **derived trend estimates** without silently rewriting the targets that applied in historical days.
7. **Health boundary:** These unrestricted **manual** weight logs and weekly weight-goal evaluations are separate from optional read-only HealthKit/Health Connect imported weights for Burn. Import and deduplication must not be presumed authorized to replace the manual log series.
8. Reminders are **not required or approved** merely because progress is evaluated weekly. Explicitly remove any requirement that the user weigh in once per week.

**OPEN:** exact weekly goal pace options and individualized safety bounds; rolling vs calendar week; slope/averaging/robustness method; sparse-data minimums; time-zone rules; goal target update thresholds, confirmation and frequency. Research evidence plus user approval required before locking numerical controls.

## 8. UX and privacy requirements for future development

- Follow the Lab's Apple-HIG-first simplicity and shared five-context structure. Collect information when needed; avoid long explanations, arbitrary extra onboarding fields, dense formula panels or duplicate identity questions.
- Use Google/verified magic email as login **candidates**, not finalized production entitlements; resolve iOS acceptance/privacy and email linking. No mandatory name. Email is required as an authenticated account attribute, not a target-calculation variable.
- Provide accessible metric/imperial conversion and clear units. Use honest estimate labels for BMR/TDEE, recommended calories/macros and weight projections; allow later profile updates and target edits without altering past dates.
- Store birthday, BMR sex selection, weight, activity and targets privately under account scope; never use nutrition/health-profile attributes for advertisement targeting.
- Separate manual user weight logs from approved optional native Health reads and do not introduce nutrition exports, new health read types or additional data collection.
- Handle account switch, missing data, invalid input, out-of-range values, eligibility, offline restart, failed saves and duplicate/retried submissions safely. Consent/privacy controls, data export/deletion and retention integrate with universal sync architecture.

## 9. Implementation work packages and required tests (no authorization to implement)

1. **Contract/engine review:** finalize age eligibility, activity categories/multipliers, weekly pace model, deficit/surplus safeguards, macro recommendation formula and rounding; validate against independent examples and boundary cases. One deterministic versioned engine must calculate suggestions for every platform, not different algorithms per device.
2. **Auth and onboarding:** provider-compliance review; Firebase UID/email treatment, create/resume flow, data entry validation and normalized storage; skip optional identity fields; save first weigh-in and initial target revision idempotently.
3. **Profile and target revisions:** decide schema/indexes/security rules, profile migration, manual overrides, effective-day resolution, correction policy and multi-device edit semantics; ensure low read/write overhead.
4. **Unrestricted weight logs + weekly-goal evaluation:** accept/show all measurements at any frequency, derive a scientifically defensible weekly progress rate only when observations support it, and avoid noisy automatic target shifts.
5. **Offline and costs:** avoid repeated BMR/TDEE recomputation writes; use date-scoped historical target reads/cache, load only changed revisions, bound listeners and test simultaneous devices, offline edits, timezone change and subscription expiry without losing target history.
6. **Cross-platform QA:** desktop browser, mobile browser, installed PWA, native iOS and Android. Verify conversions, local-day boundaries, birthday changes, same-day vs next-day target policies once decided, edits to historical logs, invalid/missing fields, cached browser eviction, account linking and data privacy.
7. **Acceptance invariants:** A 2,000-kcal historical day remains attached to that target after a future change to 1,800; old macro targets also remain unchanged. Missing/unknown nutrients never become zeros, a user override survives recalculation, and a new weight log never rewrites prior applied targets; all raw weight logs remain visible while weekly goals use only valid derived trend evidence. Report implemented, runtime-tested and deployed status separately.

## 10. Explicit decisions still to finalize before production coding

1. Age/eligibility and minors policy, supported birthday range and special leap-day rule.
2. Final Google/magic-link login decision and iOS App Store login-compliance approach.
3. Activity-level choices, calculation multipliers and Burn/Health contribution.
4. Weekly goal pace selection (required setting vs recommended default), valid lose/gain pace ranges and target-weight consistency.
5. Calorie deficit/surplus equations, safety floors, macro distribution, protein/fat policies, precision/rounding, energy consistency.
6. Which derived values, if any, can be manually overridden (BMR/TDEE vs applied kcal/macros), and per-field vs entire-set override semantics.
7. Whether changes take effect today/tomorrow; how backdated user corrections work without inadvertently shifting history.
8. Weekly **goal-rate** evaluation method, sparse-data treatment, trend interval, smoothing, adaptation thresholds, automatic apply vs confirmation and any separately approved optional notifications. Logging itself remains unrestricted.
9. Exact Firebase rules/schema, offline data/merge strategy, user time zone, legacy mapping, data retention, encryption/storage expectations and deployment validation.

**Do not convert these open items into arbitrary defaults, code, silently approved UX or clinical advice.** The approved input inventory, calculations needed, history invariants, and weekly rhythm are documented here so implementation planning can proceed coherently.
