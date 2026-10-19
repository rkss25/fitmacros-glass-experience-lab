# fitmacros — Onboarding, Personalized Targets & Weight-Goal Management

**Decision checkpoint:** 19 October 2026  
**Authority:** User-approved onboarding field requirements, BMR calculation selection, editable calculated recommendations, historical target integrity, **unrestricted individual weight logs + weekly weight-change goals/progress measurement**, and a research-backed calculation standard in the fitmacros Glass Experience Lab discussion.  
**Status:** **Approved product requirements + researched v1 engineering choices documented, including exact calculations and policies. DOCUMENTATION ONLY.** No application code, Firebase security rules, runtime calculation implementation, subscriptions or authentication settings changed.

> **This is the canonical onboarding and goal-management product specification.** The corresponding [Evidence-Based Target Engine v1](EVIDENCE_BASED_TARGET_ENGINE_V1.md) is the single source of truth for assistant-selected **exact technical defaults and research references**. The former `ONBOARDING_BMR_CALCULATION_SPEC.md` remains only a pointer, not a second source of truth. Preserve the distinction between **user-approved product needs**, **researched engineering choices**, and **deployed/tested behavior**.

**Presentation migration boundary:** The [Production Logic Reuse & New UX Policy](PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md) is locked. Existing production onboarding screens and Modernization Preview are functional/validation references only; do **not** reuse their name step, visuals, navigation or question-by-question UI. Create the new Lab-designed onboarding experience for eight required fields and versioned targets; selectively adapt domain logic only after research and data-history checks.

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

## 4. Complete computation contract — linked evidence-based engineering baseline

**Specific numeric and algorithmic decisions have been made by the engineering assistant rather than returned to the user as unanswered questions.** The implementable v1 baseline, formula provenance, safety constraints, example fixtures and limitations are now detailed in [Evidence-Based Target Engine v1](EVIDENCE_BASED_TARGET_ENGINE_V1.md). The user approved the requirements, not every arithmetic coefficient individually.

| Stage | Chosen v1 solution | Research basis / qualification |
|---|---|---|
| Age | Completed birthdays on local civil date; date-of-birth retained, not redundant mutable age | Calendar rule; 19+ initial automated REE model validation boundary, special-population caveats |
| Resting energy | Mifflin–St Jeor male/female selected by user's explicit required BMR calculation input | Mifflin 1990, predicted **REE** (not directly measured BMR) |
| Activity / TDEE | PAL user choices **1.45 / 1.60 / 1.80 / 2.10**, respectively sedentary, lightly active, moderately active and very active; `TDEE ≈ REE × PAL` | Chosen representative numbers inside FAO/WHO/UNU published adult category ranges; not exact WHO-recommended coefficients |
| Weekly weight goal | Lose: selectable **0.25%, 0.50%, 0.75% BW/week**, default **0.50%**. Maintain **0**. Gain **0.125%, 0.25%, 0.50% BW/week**, default **0.25%** | Gradual pace anchored in CDC and sports/physique research; exact options are conservative fitmacros product engineering, not individual guaranteed safe rates |
| Starting calories | Modest goal-based deficit/surplus bounded by TDEE %, absolute daily caps and adult loss low-intake guardrails; maintenance at estimated TDEE | AHA/ACC adult obesity guidelines, NIDDK evidence that body weight responds dynamically; `7700 kcal/kg` used **only for initial goal-energy approximation**, never long-term linear projection |
| Core macros | Weight-informed protein by goal, constrained to adult AMDR, fat ≤30% with ≥20%, carbohydrate remainder ≥45%; exact formulas in Engine v1 | National Academies AMDR, ISSN protein position statements; no invented micronutrient targets |
| Unrestricted weight logs; weekly progress | Keep/show every real measured weight; compute robust weekly trend from time-stamped 28-day observations | Actual observations/uncertainty, not mandated weekly weigh-ins; fitmacros smoothing and minimum-data rules are engineering choices |
| Target adaptation | Conservative trend-based **suggestion** with evidence minimums, cooldown/caps and user confirmation; profile edits recalculate locally, only meaningful applied changes create new effective-date versions | Research supports caution about fluctuations and adaptation; exact thresholds are **transparent app defaults**, not directly validated optimal clinical values |
| Privacy & cost | Client/local deterministic math, cached results, versioned settings/targets, minimal writes; no generative AI | Approved Firebase all-tier cloud sync; engine version + history safety |

### Source hierarchy and scientific integrity

- The numeric **v1 engine document is prescriptive for subsequent *authorized engineering design*** unless superseded by test evidence or a user instruction. Do not keep asking the user to select coefficients: research, choose and validate reasonable defaults independently.
- Explicitly differentiate **published scientific ranges/guidance** from selected within-range coefficients, short-horizon heuristics and anti-noise safeguards. A paper supporting an approach does not prove a product-specific threshold.
- Avoid medical overclaiming: adult eligibility, underweight-loss safeguards, pregnancy/breastfeeding and other clinical caveats are documented in the engine. Do not treat a nutrition tracker as clinician-directed medical therapy.
- BMR/TDEE remain estimated; day-specific applied targets are recorded as history, with versioned algorithms enabling future improvements without retroactive grade changes.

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

## 7. Weekly weight goals with unrestricted weight entries — implementation baseline chosen

**User-approved behavioral correction:** Record and display **all authentic weight measurements at any frequency**. **Weekly** refers only to the chosen weight-change goal and how progress is evaluated. Never demand weekly weigh-ins, generate weekly placeholder readings or hide daily records.

**Selected technical design:** The [v1 engine](EVIDENCE_BASED_TARGET_ENGINE_V1.md) now defines weekly-rate goal choices, a 28-day lookback for derived trend, Theil–Sen median pairwise slope over daily representatives, minimum data sufficiency, guarded future-only adaptive recommendations, cooldowns and user confirmation. Those numerical safeguards are engineering proposals supported by conservative design judgment—not exact coefficients dictated by a study.

The UI must retain every source measurement separately from its smoothed weekly trend, handle sparse history honestly, and keep historic target versions unchanged when logged weights or future recommendations change. No per-week required write, scheduled weekly weigh-in job or arbitrary Firebase request is necessary.

## 8. UX and privacy requirements for future development

- Follow the Lab's Apple-HIG-first simplicity and shared five-context structure. Collect information when needed; avoid long explanations, arbitrary extra onboarding fields, dense formula panels or duplicate identity questions.
- Use Google/verified magic email as login **candidates**, not finalized production entitlements; resolve iOS acceptance/privacy and email linking. No mandatory name. Email is required as an authenticated account attribute, not a target-calculation variable.
- Provide accessible metric/imperial conversion and clear units. Use honest estimate labels for BMR/TDEE, recommended calories/macros and weight projections; allow later profile updates and target edits without altering past dates.
- Store birthday, BMR sex selection, weight, activity and targets privately under account scope; never use nutrition/health-profile attributes for advertisement targeting.
- Separate manual user weight logs from approved optional native Health reads and do not introduce nutrition exports, new health read types or additional data collection.
- Handle account switch, missing data, invalid input, out-of-range values, eligibility, offline restart, failed saves and duplicate/retried submissions safely. Consent/privacy controls, data export/deletion and retention integrate with universal sync architecture.

## 9. Implementation work packages and required tests (no authorization to implement)

1. **Evidence-backed engine implementation:** Start from the [complete v1 technical specification](EVIDENCE_BASED_TARGET_ENGINE_V1.md)—including age/eligibility policy, four activity multipliers, goal pace presets, capped initial calorie math, coherent macro formulas and rounding. Independently test published formulas and engineered safeguards on boundary cases. One deterministic versioned engine must calculate recommendations on every platform; do not independently reinvent coefficients.
2. **Auth and onboarding:** provider-compliance review; Firebase UID/email treatment, create/resume flow, data entry validation and normalized storage; skip optional identity fields; save first weigh-in and initial target revision idempotently.
3. **Profile and target revisions:** decide schema/indexes/security rules, profile migration, manual overrides, effective-day resolution, correction policy and multi-device edit semantics; ensure low read/write overhead.
4. **Weight logs and weekly goal progress:** Implement unrestricted timestamped logging and every-entry display; derive a weekly trend using the v1 28-day robust slope baseline and apply bounded, reviewed recommendation suggestions rather than automatic changes on each reading.
5. **Offline and costs:** avoid repeated BMR/TDEE recomputation writes; use date-scoped historical target reads/cache, load only changed revisions, bound listeners and test simultaneous devices, offline edits, timezone change and subscription expiry without losing target history.
6. **Cross-platform QA:** desktop browser, mobile browser, installed PWA, native iOS and Android. Verify conversions, local-day boundaries, birthday changes, same-day vs next-day target policies once decided, edits to historical logs, invalid/missing fields, cached browser eviction, account linking and data privacy.
7. **Acceptance invariants:** A 2,000-kcal historical day remains attached to that target after a future change to 1,800; old macro targets also remain unchanged. Missing/unknown nutrients never become zeros, a user override survives recalculation, and a new weight log never rewrites prior applied targets; all raw weight logs remain visible while weekly goals use only valid derived trend evidence. Report implemented, runtime-tested and deployed status separately.

## 10. Decisions now made by the assistant vs remaining implementation validation

The prior list of unanswered activity coefficients, goal rates, macro formulas, change thresholds and calculator details is **superseded by [Evidence-Based Target Engine v1](EVIDENCE_BASED_TARGET_ENGINE_V1.md)**. These are no longer questions to bounce back to the user. The assistant has supplied research citations, explicit working formulas, constraints and tests.

**Remaining engineering tasks, not user homework:** Verify exact Firebase schema/rules and current production migration, run independently checked calculation fixtures, test offline multi-device date-effective targets and rounding, validate potential clinical/safety and privacy limitations with relevant expertise, implement compliant authentication choices (including iOS sign-in rules) and conduct actual cross-platform performance/UX validation. Formal release requires explicit coding/deployment authorization.

**User approval remains relevant for actual product tradeoffs** such as substantially altering the selected onboarding flow, paid features or health-data scope; the user should not be asked to choose arithmetic coefficients without a reason.

**Documentation complete as a handoff; runtime implementation and deployment not performed.**
