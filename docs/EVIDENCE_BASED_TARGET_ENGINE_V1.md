# fitmacros — Evidence-Based Target Engine v1: Complete Engineering Baseline

**Prepared:** 19 October 2026
**Status:** **Assistant-selected research-grounded implementation recommendations, documented for engineering handoff.** User-approved product rules are identified separately. Numeric choices and safety rules here are defensible **product/engineering defaults**, not claims that a study proved an exact fitmacros coefficient, nor a substitute for clinical care. No application, Firestore schema, authentication, production or deployment changes are authorized or performed.

**Canonical product requirements:** [Onboarding & Goal Management](ONBOARDING_AND_GOAL_MANAGEMENT_SPEC.md), [37 nutrition metrics](NUTRITION_TRACKING_SPEC.md), [Burn-only native health](HEALTH_INTEGRATION_SPEC.md), [universal cloud account architecture](STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md).

**Reuse versus redesign:** The locked [Production Logic Reuse & New UX Policy](PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md) permits auditing and adapting correct production domain calculations, never inheriting production onboarding, profile, Insights or Modernization Preview UI. Reusing an equation does not approve its old presentation.

## A. What is already approved by the user vs chosen here

**User-approved:** Eight onboarding inputs (provider-verified email; DOB; explicitly chosen male/female BMR equation selection; height; current weight; activity level; lose/maintain/gain goal; target weight). Age, estimated BMR and TDEE plus recommended calories/macros must be generated, editable later. Weight logs are **unrestricted, every real entry displayed**; weight-change **goal and progress are expressed per week**. Cloud-backed Free/Premium accounts and dated calorie/macro target histories preserve old-day results; formulas rely on scientific research, not generative AI.

**Engineering baseline selected in this document:** exact user-friendly PAL mapping; weekly pace options/defaults; starting calorie energy adjustment and bounds; macro algorithm; numeric tolerance/smoothing; safe eligibility and future-version policy. These are **implementation-ready proposals** rather than invented user approval or universal medical standards. Product only needs a new decision if the user rejects an outcome or tradeoff, not because an engineer could not pick a multiplier.

## B. Input normalization and age / eligibility

- Use Firebase Auth UID as account key; provider-verified email is an identity attribute, never a calorie-calculation input. Google and verified magic-link remain login **candidates**, pending native iOS App Store review; do not silently lock providers.
- Store date of birth as `YYYY-MM-DD` civil date and age as completed birthdays at the user's current local date. Adopt February 28 birthday anniversary in non-leap years for February 29 DOB as a **deterministic engineering choice**, not a medical convention.
- Store explicit `bmrCalculationSex` as `male` or `female` selected by user; never guess from the auth provider/name. Store height cm and weights kg independent of display unit.
- **Initial automated nutrition-target eligibility:** adults **19 years or older** within original Mifflin–St Jeor adult validation ages for starting estimates; ages 18 may still use tracking but should receive a caution/manual-target path until a validated adult-18 policy is reviewed. For users under 18, do not generate adult weight-loss/surplus advice; allow appropriate age-gated tracking only subject to privacy/child-safety policy. No inference of pregnancy/breastfeeding or health condition from sex; explicitly label the automated planner **not intended for pregnancy, breastfeeding, or medical/clinical nutritional treatment**, offer a manual-target alternative and seek professional guidance where relevant. The original Mifflin validation cohort had ages 19–78; beyond its population, display model-limitation caution.
- For weight-loss goal, decline automatic loss target when current BMI <18.5 or requested target BMI <18.5; continue ordinary logging/manual tracking. BMI here is only a basic screening guardrail, **not diagnosis**. Do not silently force target weight to a suggested number.
- Values must be within independently tested sensible schema ranges and consistent with lose/maintain/gain direction. Unit conversion, finite numbers, nonfuture DOB and timestamps need validation. Onboarding's original **eight required fields are unchanged**.

## C. Resting energy and activity/TDEE model (deterministic, no AI)

Mifflin–St Jeor **resting energy expenditure (REE)** in kcal/day:
- male: `10 * weightKg + 6.25 * heightCm - 5 * ageYears + 5`
- female: `10 * weightKg + 6.25 * heightCm - 5 * ageYears - 161`

The UI can label this estimated BMR for familiarity but technical records should distinguish predicted REE from a measured basal metabolic rate. This is not a direct measurement, has individual error and should not be re-evaluated by network call.

**Physical activity levels (PAL) — chosen UI mapping:**

| UI option | Proposed multiplier | User-readable description | Evidence status |
|---|---:|---|---|
| Sedentary | **1.45** | Mostly sitting; very little routine physical activity | Selected near low end of FAO/WHO sedentary/light 1.40–1.69 |
| Lightly active | **1.60** | Mostly light movement and some walking/exercise | Selected inside FAO/WHO sedentary/light 1.40–1.69 |
| Moderately active | **1.80** | Regular movement and exercise throughout week | Selected inside FAO/WHO active/moderate 1.70–1.99 |
| Very active | **2.10** | Sustained physically demanding work or frequent intensive training | Selected inside FAO/WHO vigorous 2.00–2.40 |

**Provenance warning:** FAO/WHO/UNU publishes **category ranges, not the four precise numbers**. These four representative multipliers are transparent fitmacros engineering defaults. Do **not** misattribute widely circulated `1.2 / 1.375 / 1.55 / 1.725 / 1.9` calculator presets to FAO/WHO. `estimatedTDEE = estimatedREE * PAL` is a pragmatic estimator: PAL in FAO/WHO is strictly `TEE / BMR`; predicted REE is only a practical proxy for BMR, so uncertainty must be acknowledged.

**Double-count protection:** Because PAL includes habitual activity, never add HealthKit/Health Connect active-energy data on top of this estimate as an extra burned-calorie sum. Future consent-based Burn calibration is separately designed and should replace/adjust, not double count, the activity component. No default native health data import/sync is authorized.

## D. Weekly goal pace and first calorie recommendation

**Weight logging is unlimited-frequency; weekly applies ONLY to the goal-rate and trend.** Weekly rates below are not claims of universal safety and must be adjusted/disabled when basic eligibility checks fail.

| Goal | Selectable WEEKLY pace | App-selected default |
|---|---|---|
| Lose | **0.25%, 0.50%, 0.75%** of starting/current kg per week | **0.50% / week** |
| Maintain | **0 kg/week** | Maintain |
| Gain | **0.125%, 0.25%, 0.50%** body mass per week | **0.25% / week** |

The weekly pace converts to an illustrative target `abs(weightKg * rateFraction)` kg/week. These percentages are **fitmacros product options**, grounded in gradual-loss guidance and cautious physique/sports literature, **not exact population-standard clinical prescriptions**. CDC's common adult gradual-loss advice is ~1–2 lb/week; higher-rate sports examples do not authorize aggressive losses across all bodies. Evidence for gain rates is chiefly from resistance-training/bodybuilding literature, **not an all-population medical recommendation**. The UI should explain that outcomes vary and require sufficient nutrition.

**Practical starting-calorie engine (baseline, not long-term physiology simulation):**

1. Estimate `TDEE = REE × PAL`.
2. Convert the weekly goal rate into an **initial energy-change heuristic**: `rawAdjustment = abs(weeklyKg) * 7700 / 7` kcal/day. **7700 kcal/kg is a short-horizon starting approximation only, not a claim of linear weight loss or a scientifically sufficient long-term predictor**. NIDDK/Hall shows energy expenditure and body composition change dynamically.
3. **Lose:** `deficit = min(rawAdjustment, 500, 0.20*TDEE)`; `recommendedKcal = TDEE - deficit`.
4. **Maintain:** `recommendedKcal = TDEE`.
5. **Gain:** `surplus = min(rawAdjustment, 350, 0.15*TDEE)`; `recommendedKcal = TDEE + surplus`.
6. **Loss guidance lower guardrail:** If computed loss recommendation is below **1,200 kcal/day for female BMR equation selection** or **1,500 kcal/day for male selection**, decline the automated recommendation rather than forcing it to an arbitrary floor and misrepresenting the requested weekly pace. Offer a less aggressive goal, maintenance/manual target, or professional assessment. These thresholds are conservative **app guardrails informed by adult obesity-treatment calorie bands**, not universally appropriate prescriptions or sex-specific physiological minima.
7. For any cap on the deficit/surplus, display the resulting pace as **not guaranteed**; label the goal rate as an aspiration and disclose that initial recommended intake may not attain it. Never promise an arrival date from `7700` arithmetic.
8. Store unrounded floats internally; display recommended calories rounded to nearest 10 kcal (implementation policy), without changing the energy arithmetic or manually entered targets.

**Why this compromise:** An exact NIDDK dynamic body-weight solver is not the same as a trivial daily `kcal → kg` formula and involves substantial model inputs and validation. The lightweight bounded heuristic is the initial **MVP estimate**, with real-trend feedback rather than pretending its long-term predictions are precise. A later validated dynamic model can be versioned in without rewriting past targets. Do not brand this rule as the NIH Body Weight Planner implementation.

## E. Evidence-aware default macro allocation (all numbers coherent)

**Research boundaries:** For adults, National Academies AMDR ranges: protein **10–35%**, fat **20–35%**, carbs **45–65%** of calories. ISSN guidance for general fat-loss populations supports roughly **1.2–1.6 g/kg/day protein**; resistance-training populations may need **1.4–2.0 g/kg/day**. Exact body-weight-based defaults are **fitmacros engineering choices**, individualized by goal, not claims that each number was proven superior for every user.

**Engineering default protein targets by goal:**
- Lose: `1.4 g/kg current weight/day`, a midpoint in the general fat-loss literature.
- Maintain: `1.0 g/kg/day`, above the adult ~0.8 g/kg/day RDA as a practical choice, not a universal requirement.
- Gain: `1.6 g/kg/day`, aligned with resistance-exercise protein research **when users are actually resistance training**; otherwise frame as a configurable starting preference, not medically necessary for every gain goal.

**Deterministic macro math:**
1. Let `K` be the approved recommended calories; `W` the currently accepted weight in kg.
2. `proteinPct = clamp((proteinGPerKg[goal] * W * 4) / K, 0.10, 0.35)`.
3. `fatPct = min(0.30, 0.55 - proteinPct)` (automatically stays at least 0.20 while proteinPct ≤0.35).
4. `carbPct = 1 - proteinPct - fatPct` (≥0.45 and ≤0.65 by construction).
5. `proteinG = K * proteinPct / 4`; `fatG = K * fatPct / 9`; `carbsG = K * carbPct / 4`.
6. Rounding for presentation: display whole grams; preserve unrounded values and an explicit ≤10–15 kcal display-rounding tolerance. `4P + 4C + 9F` should reconcile to `K` within the documented rounding tolerance, otherwise mark a calculation defect.
7. If the 35%-of-energy ceiling prevents the intended protein g/kg amount, display the achieved target honestly; avoid silently claiming adequate sports-specific protein. Keep all macros user-editable. A user's manual override must never be replaced by automation without consent.
8. The AMDR boundaries apply to the initial standard preset; they do **not** make an adult's voluntary alternate dietary pattern intrinsically invalid. Individual restrictions/specific health conditions may need clinical guidance. Existing 37 nutrient definitions and unknown≠zero handling are untouched.

## F. Every weight log visible; weekly derived trend, not weekly logging

- Persist each actual measurement with stable ID, measured timestamp, normalized kg, original display unit, source and correction version. Do not automatically collapse/remove same-day readings or require weekly entries. Show full recorded history (paged where appropriate).
- **Engineering baseline weekly-rate estimator:** take a trailing **28-day** observation window. Compute one daily representative (median if multiple genuine readings on the same local calendar date) **only for trend calculation**, not for display or storage. Require **4 distinct recorded dates spanning at least 14 days**; otherwise return `insufficient_data`. Use a median pairwise slope (Theil–Sen) over dated representatives, expressed as `kg/day × 7` for weekly progress. Preserve user-entered timestamps and all raw points.
- Track observed rate and chosen goal rate as separate values; don't label a negative slope as goal failure simply because water/salt fluctuations distort individual readings. For sparse logs show recorded weights, not invented results.
- **Adaptive suggestion gate:** Require at least **6 distinct weight-log dates across ≥21 elapsed days**, plus two separated review opportunities (~7 days apart) showing sustained mismatch of **at least 0.25% of current body weight per week** versus the planned direction. These minimums are conservative **engineering anti-noise thresholds, not directly demonstrated clinical cutoffs**.
- When gate passes, suggest at most **±100 kcal/day** to the forward-looking applied calorie recommendation, **no more than once every 14 days**; keep a combined cap of **±200 kcal/day per rolling 30 days**, and never bypass the earlier intake safety guardrails. This is a product safety/UX policy, **not a peer-reviewed optimal adjustment magnitude**. Present evidence and require user confirmation (no silent adaptive change).
- If protein/fat/carbs are automatically calculated, rebuild coherent macro targets with the newly proposed K; if current targets are manually customized, display the recommendation alongside them without overriding.
- If no active weight-change goal, sufficient measurements, or trustworthy logging adherence, retain the existing applied target and label the analysis inconclusive. A recorded change in weight does not prove energy intake data are precise.

## G. Profile-change reactions, target versioning and user control

- Three separate logical layers: **profile inputs**, **computed recommendation (with engine/inputs version)** and **applied daily target revision (with effective local date/timezone)**.
- **During onboarding**, create a target revision `V1` with initial kcal/P/C/F and canonical goal inputs, after the user confirms the reviewed recommendation.
- **If the user directly edits birthday, bmrCalculationSex, height, activity, current goal, target weight or weekly goal pace**, recompute recommendations immediately **locally**, with clear preview. If `targetMode=automatic`, default to apply the confirmed new recommended target **tomorrow** (in account-local timezone); allow user to deliberately apply **today**. No prior day target can change implicitly.
- **Recorded weight log:** persist/show the entry immediately; update current weight and derived estimates as appropriate but **do not create an applied target version for every weigh-in**. Use trend feedback thresholds and confirmation for applied adaptive adjustments.
- **Manual target override:** switching any of the calorie/macro targets places the applied kcal/P/C/F set in `manual` mode; show new formula recommendations separately and preserve the complete manually entered set until `Use Recommended Targets` is explicitly chosen.
- Birthday/age rollovers and harmless calculation noise are computed locally. Do not write new target versions for unchanged display targets or repeated app opens.
- A revised future target gets new stable `targetVersionId`, `effectiveFromDayKey`, `source`, `engineVersion`, reference inputs hash, creation stamp, and applicable timezone; old versions are immutable unless user explicitly performs a dated historical correction.
- Resolve historical days against **their effective target versions**, not current profile. E.g. Oct 18 target 2000 remains 2000 after Oct 20 target 1800; historical kcal **and** all three macro targets remain intact. No assumptions that "met" = exactly on kcal goal; separately define tolerance/adherence semantics.
- **Cost controls:** only write on actual meaningful profile/weight/target mutations, reuse cached recommendations and date-range target indexes; do not create daily target duplicates, per-weight event API calls, generative model calls, global sync listeners or a new server scheduler solely to evaluate weekly goal pace.
- Sync for signed-in Free and Premium users; maintain secure account ownership, conflict-safe revisions, durable offline writes, user deletes/exports and production migration validation. A new `bmrCalculationSex` field is a proposed canonical name; audited production `profile.sex` must be mapped only after inspecting real consumers and security rules.

## H. Testing and example fixtures (implement when authorized)

**Must-pass independent tests:**
1. Mifflin equation male/female with known fixtures and leap-day age logic; BMI/weight-unit conversions; activity PAL mapping; avoid Health double-count.
2. Calories for lose/maintain/gain with clamped deficits/surpluses and low-intake rejection; cap disclosure and energy rounding.
3. Every macro combination within standard adult AMDR, totals reconcile, unknown nutrition metrics never converted to zero, manual targets respected, no diet claim extrapolated to children.
4. Raw weights all visible, including multiple genuine same-day records; 28-day Theil–Sen detects slope, sparse logs yield `insufficient_data`, no weekly-only log collection.
5. No target version on a weight log or unchanged recomputation; adaptation suggestions require minimum observations and explicit acceptance, never backdate older days.
6. Profile activity/sex/date/goal edits recompute **future** estimated values; new target revision applies on approved start day; old historical macro and calorie targets remain unchanged.
7. All five platform contexts: account switching, offline local entries/reconnect, concurrent goal edits, timezones, old-data migration, authenticated ownership and document read/write cost counters.

**Illustrative arithmetic fixture:** 30-year-old male, 175 cm, 80 kg, lightly active (PAL 1.60), losing at 0.50%/week: `REE = 1748.75` kcal/day; `TDEE = 2798.0`; desired 0.4 kg/week → initial heuristic 440 kcal/day deficit; recommended starting intake **2358 kcal/day** (display e.g. 2360 kcal). Protein target ~112 g before rounding, fat ~78.6 g, carb ~300.7 g; these are formula outputs **not medical predictions**.

## I. Evidence register (primary/authoritative, with limitations)

1. Mifflin et al. 1990, *A new predictive equation for resting energy expenditure in healthy individuals*, AJCN 51:241–247; original cohort ages 19–78, DOI 10.1093/ajcn/51.2.241. https://pubmed.ncbi.nlm.nih.gov/2305711/
2. FAO/WHO/UNU, *Human Energy Requirements*, adult PAL classification §5, sedentary/light 1.40–1.69, moderate 1.70–1.99, vigorous 2.00–2.40. https://www.fao.org/4/y5686e/y5686e07.htm and https://www.fao.org/4/Y5686E/y5686e05.htm
3. CDC, *Steps for Losing Weight* (2025), typical gradual adult loss ~1–2 lb/week; individual exceptions matter. https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html
4. AHA/ACC/TOS 2013 obesity-management guideline, adult weight-loss restriction strategies including ~500–750 kcal/day deficits or weight/sex-adjusted calorie bands; targeted to adults with overweight/obesity who benefit from treatment, not universal floors. https://pmc.ncbi.nlm.nih.gov/articles/PMC5819889/
5. Hall et al., *Quantification of the effect of energy imbalance on bodyweight*, *Lancet* 2011; NIDDK Body Weight Planner modeling warns against constant 3500 kcal/lb long-term predictions. https://www.niddk.nih.gov/research-funding/at-niddk/labs-branches/laboratory-biological-modeling/integrative-physiology-section/research/body-weight-planner and https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/nih-body-weight-planner
6. National Academies adult AMDR: protein 10–35%, fat 20–35%, carbohydrates 45–65%. https://www.nationalacademies.org/read/27957/chapter/5
7. ISSN position stand *Diets for body weight reduction*, published online 13 October 2026; general adult fat-loss protein often 1.2–1.6 g/kg/day and aerobic/resistance context. **Sports-nutrition position statement, not universal clinical directive.** https://pubmed.ncbi.nlm.nih.gov/42867412/
8. ISSN protein and exercise position stand 2017, protein ~1.4–2.0 g/kg/day in exercising populations, not necessarily sedentary adults. https://pubmed.ncbi.nlm.nih.gov/28642676/
9. Iraki et al. 2019 off-season bodybuilding nutrition review; weight gain roughly 0.25–0.50%/week **in novice/intermediate natural bodybuilders** and surplus 10–20%; not established for all weight-gain patients. https://pubmed.ncbi.nlm.nih.gov/31247944/
10. NIDDK planner applicability: adults 18+, not designed for children, pregnancy or breastfeeding. https://www.niddk.nih.gov/health-information/weight-management/body-weight-planner

**Research transparency:** Studies support broad mechanisms, eligibility limitations and population ranges; they do not validate every fitmacros UX coefficient, slope threshold or cap. The latter are explicit conservative product/engineering defaults requiring actual test evidence, user feedback and future tuning. Publish engine version and audit any evidence-based revisions prospectively. Do not silently relabel engineer-chosen numbers as standards.

**Release criterion:** The equation and policy specification is **ready for engineering review** but **not implemented, clinically validated, deployed, or automatically approved by the user in each numerical detail**.
