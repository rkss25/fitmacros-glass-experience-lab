# fitmacros — Health integration scope (Burn only)

**Decision date:** 19 October 2026  
**Status:** **Approved and locked product scope; documentation only.** Native integration, permissions, synchronization, and Burn calculations have **not** been implemented or validated.

**UI/logic boundary:** Follow the locked [Production Logic Reuse & New UX Policy](PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md). Existing health read and Burn logic may be reused after privacy/scope verification. The new Lab's Health/Burn presentation must be designed independently of existing production screens.

## 1. Purpose

**The only approved reason for connecting Apple Health and Android Health Connect is to help fitmacros better estimate calorie burn (Burn).** These integrations are an optional source of activity and body-weight observations, not a general health dashboard, nutrition synchronizer, fitness tracker, or replacement for fitmacros' own Burn logic.

- **iOS:** read approved observations from **Apple HealthKit** with user consent.
- **Android:** read corresponding observations from **Android Health Connect** with user consent.
- **Web, mobile browser, and installed PWA:** may display authorized Burn-related values when they become available through the future product architecture, but cannot assume direct access to native HealthKit/Health Connect APIs. Universal personal nutrition-account cloud sync is approved separately; that does **not** authorize uploading or syncing raw HealthKit/Health Connect observations. Health-derived data storage, server transport, cross-device distribution and display still require a distinct privacy decision.
- **Read-only** as approved scope: no writing nutrients, weight, workouts, calorie targets or other records back into either health platform.
- **Unrestricted manual weight logging versus weekly goal evaluation:** The [canonical onboarding and goal-management specification](ONBOARDING_AND_GOAL_MANAGEMENT_SPEC.md) requires an initial body weight, allows users to log and display every weight measurement at **any frequency**, and evaluates **weight-change goals/progress** on a weekly basis. This does not authorize new native health permissions or repurpose optional raw health weight reads; their merging/sync policy remains undecided.

## 2. Exactly five approved imported measurements

| # | Measurement | Why Burn needs it | Apple HealthKit type/source | Android Health Connect type/source |
|---|---|---|---|---|
| 1 | **Steps** | Inform daily movement/activity estimate | `HKQuantityType(.stepCount)` | `StepsRecord` / `READ_STEPS` |
| 2 | **Workouts** (type + occurrence) | Understand exercise activity context | `HKObjectType.workoutType()` / `HKWorkout` | `ExerciseSessionRecord` / `READ_EXERCISE` |
| 3 | **Workout duration** | Understand how long each observed session lasted | `HKWorkout.duration` | Duration derived from `ExerciseSessionRecord` start/end times; **not a separate permission** |
| 4 | **Active energy burned** | Compare observed device/wearable activity energy with Burn estimates; potentially calibrate | `HKQuantityType(.activeEnergyBurned)` | `ActiveCaloriesBurnedRecord` / `READ_ACTIVE_CALORIES_BURNED` |
| 5 | **Body weight** | Improve weight-sensitive baseline expenditure estimation | `HKQuantityType(.bodyMass)` | `WeightRecord` / `READ_WEIGHT` |

**Important:** This is **five logical measurements**, but **four read-permission categories** on each platform: workout duration is part of workout records. Only workout type, dates and duration are in scope; workout routes, GPS tracks or other sensitive workout samples are not.

**Technical terminology:** Active energy burned is **not** total daily energy burned. Workouts, steps and active energy may represent overlapping activity, so adding them together as independent calorie expenditures would double-count. Activity calories are estimates, not clinical measurements. Weight is imported only for Burn, not to silently establish a separate weight-tracking product feature.

## 3. Platform and permission boundaries

### HealthKit (iOS)

Request **read access only** to:
- Step count
- Workouts
- Active energy burned
- Body mass

HealthKit supports fine-grained authorization; the app must handle data that is denied, absent, incomplete, revoked, or unavailable without treating it as zero. Do not ask for share/write authorization. Use HealthKit's native privacy and authorization patterns.

Official reference: https://developer.apple.com/documentation/healthkit/authorizing-access-to-health-data

### Health Connect (Android)

Request **read access only** to:
- `android.permission.health.READ_STEPS`
- `android.permission.health.READ_EXERCISE`
- `android.permission.health.READ_ACTIVE_CALORIES_BURNED`
- `android.permission.health.READ_WEIGHT`

**Not needed for approved scope:** `READ_EXERCISE_ROUTE`, `READ_TOTAL_CALORIES_BURNED`, basal metabolic rate, or other data-type permissions. Access to older historical data or background reading may have **additional Android permissions** and policy requirements. Neither is independently approved here: discuss the exact lookback and sync behavior before implementation.

Official reference: https://developer.android.com/health-and-fitness/health-connect/data-types

## 4. Deliberate exclusions

**Do not import or sync** nutrition intake, dietary calories, macros, vitamins/minerals, water, heart rate/HRV, sleep, blood pressure, blood glucose, menstrual/reproductive data, GPS/workout routes, distance, standing time, oxygen saturation, body-fat percentage, lean mass, resting/basal energy, total calories burned, or any other health measurements under this authorization. Do not read user profile demographics from a health store unless separately approved.

Although some excluded signals could theoretically influence Burn, this is intentionally the **narrow, approved set**. Expansion requires an explicit user decision and documentation revision.

## 5. Data-handling and Burn integrity principles

These are **guardrails**, not an approved algorithm or a claim that implementation exists.

1. **Consent and minimization:** Health connection is optional. Explain that the purpose is Burn estimation; request only the four required read categories. Respect user revocation and OS authorization behavior.
2. **Preserve provenance:** Retain source app/device identity where available, time interval/time zone, units, sample IDs or platform record IDs, and whether values were supplied, deduplicated, adjusted, or calculated. The specific retention/location policy remains to be decided.
3. **Handle partial availability:** Missing samples, unavailable permissions, or days without a wearable must **not** be interpreted as zero activity. The app must have a fallback Burn estimation path that does not require connection.
4. **Avoid double counting:** Steps are activity context; workouts are sessions; active energy is observed estimated expenditure. Carefully handle overlapping records and multiple devices/sources. A workout must not add a second calorie sum on top of a matching active-energy sample.
5. **No blind replacement:** A wearable's energy estimate is not necessarily ground truth. Fitmacros owns the Burn estimate. Its source-selection, confidence, combination, calibration, and adaptation policy require later explicit design/technical approval.
6. **Preserve user control:** Availability and permission state must be understandable, with an accessible disconnect mechanism when implemented. Do not claim disconnected historical data is automatically erased without an approved retention/deletion policy.
7. **Privacy by design:** No health-data access on ordinary web/PWA via imaginary native APIs. Any future server transport or persistence must be justified, secured, and reviewed under Apple/Google platform policies before implementation.
8. **Distinguish energy types:** Imported **active energy burned** does not include all resting expenditure; **dietary calories consumed** belong to the separate 37-metric nutrition catalog.

## 6. Explicitly undecided (requires later approval)

- Burn estimation/calibration equations, weights and thresholds.
- Preferred device/source when duplicates exist, time-window aggregation and correction rules.
- Historical lookback, background sync, cache/retention/deletion, and cross-device data transport.
- When and how imported weight should affect a manually entered profile value.
- Whether and how to display imported source measurements in the user interface.
- Exact runtime permission prompts, failure states and device validation plan.
- Any permissions or measurement categories **beyond** the five above.

## 7. Future acceptance gate

If native integration is explicitly authorized later, independently confirm permissions and records on actual iOS/Android devices; verify denied/revoked access, missing data, duplicate sources, workout overlap, weight updates, unavailable wearables, time-zone boundaries, and fallback Burn calculations. Do not claim validation solely because source code compiles.

**Current status: five approved import metrics and read-only integration purpose are locked; implementation is pending.**
