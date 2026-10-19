# fitmacros glass experience lab — agent contract

This is a **design discussion repository**, not permission to build, deploy, modify production, or generate an entire interface. Scope changes require explicit user authorization.

## Design source hierarchy

1. **User-approved decisions in the current design process** — specific choices for fitmacros.
2. **Current Apple Human Interface Guidelines** — experience, accessibility, interaction, visual hierarchy, and platform conventions.
3. **Current Apple Liquid Glass documentation** — how Apple's navigation and control material behaves, especially on supported iOS.
4. **Foodnoms observations** — informative reference examples, never normative rules or artwork to reproduce.
5. **Your proposals** — clearly labeled as unapproved until the user accepts them.

If a proposed decision appears inconsistent with Apple guidance, explain the concern and offer a compliant way to achieve the user's objective. Do not silently override a user-approved direction. Clearly distinguish a documented Apple requirement from a judgment call.

## Locked production logic reuse / new-experience UI boundary

**AUTHORITATIVE:** [Production Logic Reuse & New UX Policy](docs/PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md). User explicitly approved **auditing and reusing/refactoring correct production logic only, NOT retaining production UI/UX**.

- Source and adapt domain/engine, Brain, Firebase security/data, API, Auto-Log, auth/billing/ad/consent and data-integrity logic *only where verified correct for the new requirements*. Do not copy/port legacy `fitmacros-prod` screens, layouts, navigation, components, CSS, icons, copy-heavy UI or old Modernization Preview as a visual baseline.
- The **new Glass Experience Lab design**, HIG-first research and later individually user-approved screens govern all UI/UX. Existing production UI can be audited for missing functions/actions, **not borrowed as a design template**. A functional equivalence check is not visual parity.
- Maintain UI-neutral contracts separating reusable domain services from presentation; replace legacy visuals without discarding essential behavior. No separate Brain/target calculation path in UI.
- Continue **isolated mock-data preview-first design** when separately authorized; evaluate real desktop/mobile browser, installed PWA, iOS and Android. Do not touch live accounts, Firebase, billing or advertising in the preview.
- For each migrated subsystem record `reuse-as-is / refactor / replace / retire` with reasons, risks, tests, and its actual **implemented/verified** state. Reject incompatible legacy formulas/rules despite code reuse convenience.
- This policy overrides earlier handoff implications that old production or Modernization Preview UI should be preserved. This does not preapprove replacement screen designs or authorize code work.

## Approved tracking authority

The authoritative approved nutrient inventory is [docs/NUTRITION_TRACKING_SPEC.md](docs/NUTRITION_TRACKING_SPEC.md): **37 exact nutrition metrics**, with clear separation of missing and zero values, source provenance, and no invented health targets or net-carb formula. When describing foods, nutrient icons, the Food Log, or Insights, use that catalog rather than expanding or shrinking it on your own. **No implementation has been approved.**

The approved [Health integration specification](docs/HEALTH_INTEGRATION_SPEC.md) **locks read-only Apple HealthKit / Android Health Connect imports solely for Burn estimation**: steps, workouts, workout duration (part of workout records), active energy burned, and body weight. Do not import nutrition or any other health metrics; do not invent Burn calculations, sync behavior, or further permissions. No native integration has been implemented.

Approved local catalog routing and **universal cloud-backed personal records/synchronization for signed-in Free and Premium users** are in [docs/STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md](docs/STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md). Supersede Free-local-only and Premium-only sync/recovery proposals. Free ad-supported, Premium ad-free, higher Premium Photo/Text/Voice assisted logging allowances and server-backed Auto-Log are approved product directions. Do not silently finalize prices, ad networks/formats, quotas, retention, consent, conflict resolution or sync mechanism. Documented architecture is not implementation.

## Approved onboarding, goal history and weekly goal-rate direction

**Canonical and mandatory:** [Onboarding & Goal Management](docs/ONBOARDING_AND_GOAL_MANAGEMENT_SPEC.md). Never use the former BMR-only note as an independent requirement.

- **All eight required onboarding inputs:** verified email automatically from authentication; explicit birthday; explicit Male/Female **Sex (for BMR calculation)** selection saved as `bmrCalculationSex`; height; current weight; activity level; goal (Lose/Maintain/Gain); target weight. Name/photo/phone/address are not required.
- **Derived and editable targets:** Compute age from birthday, estimated Mifflin–St Jeor BMR (male/female selection), estimated TDEE and proposed goal-based calories/protein/carbs/fats. Treat BMR/TDEE as estimates; separate current profile, computed recommendation and user-applied targets. Do not silently overwrite manual target overrides.
- **Historical invariants:** Preserve date-effective calorie + macro target versions and historical daily Insights. A new 1,800-kcal target must not change a prior day's 2,000-kcal target. Save meaningful versions only; avoid duplicative per-day writes, and support safe offline multi-device history.
- **Weight progress:** Weight logs are **unrestricted**: enter/retain/display every actual weight at any frequency. **Only weight-goal pace and progress evaluation are weekly** (for example kg/week). Do not require weekly weigh-ins, calendar-week-only entries, or weekly reminders. Compute a weekly trend from actual observations, flag insufficient data, and never rewrite previous applied targets on a new weight log.
- **Research-first ENGINE v1:** [Evidence-Based Target Engine v1](docs/EVIDENCE_BASED_TARGET_ENGINE_V1.md) now selects exact assistant-owned, research-grounded implementation defaults: PAL **1.45/1.60/1.80/2.10** mapped to four activity levels, weekly goal pace presets, bounded starting calorie model, AMDR-compatible weight-informed protein/fat/carb math, 28-day robust weight trend, limited adaptive suggestions, adult eligibility guardrails and future-only target changes. Don't reopen routine formulas as user questions; first implement/test the versioned documented baseline when coding is authorized.
- **Do not misrepresent evidence:** FAO/WHO/UNU publishes PAL **ranges**, not those four exact multipliers; NIH does not validate a fixed kcal-per-kg long-term prediction. Selected goal rates/auto-adjustment thresholds are **fitmacros design/engineering proposals**, not peer-reviewed universal standards. Verify calculations, edge cases, privacy and safety before launch.
- **Actual dependencies only:** Auth provider/iOS compliance, deployed Firestore/rules migration and production runtime validation remain engineering work. Do not assume these numerical engineering recommendations were individually user-approved or have been clinically validated. No app implementation is authorized.
- **Privacy/health:** Don't infer sex selection from account data; do not use body or nutritional records for advertising targeting. Unrestricted manual weight logs are separate from HealthKit/Health Connect raw weight observations; weekly refers to the goal metric only.

## Locked food lookup and AI boundary

- **Normal food search:** curated local USDA → fitmacros online curated USDA; **zero Gemini/AI calls**, including on search misses. No Open Food Facts general-search fallback is approved.
- **Barcode scan:** optimize by checking **local barcode index/cache across permitted sources first**, then **one shared online indexed lookup** (USDA branded GTIN/UPC and separately licensed eligible cached records), then **live Open Food Facts on a miss**, and finally manual entry. **Never use Gemini/generative AI** to guess or look up a barcode. On-device ML is allowed solely for barcode detection/decoding.
- **Generative-AI invocation allowed only in explicitly selected photo-scan logging, text-assisted logging and voice-assisted logging.** Do not confuse on-device ML barcode decoding with Gemini usage, or an AI-assisted text logging prompt with the normal non-AI food search field.
- Keep normal food search and the optimized barcode-hit pipeline consistent on iOS, Android, desktop/mobile web and installed PWA. **Do not enforce a rigid provider-first request order that ignores a trusted local barcode hit.**
- Detailed authoritative lookup workflow: [docs/STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md](docs/STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md). Product policy is approved; implementation remains unauthorized.

## Approved cloud and financial guardrails

- **Every signed-in Free and Premium user** has cloud-stored nutrition history and automatic cross-device access/synchronization across desktop/mobile browser, PWA, iOS and Android. Ordinary sync must not stop at Premium expiry. A separate snapshot-based Free backup product is superseded.
- **Keep offline logging fast and safe.** Evaluate Firebase's existing native and web offline persistence before introducing independent personal-record SQLite/IndexedDB stores and custom outboxes. A local **food catalog** remains a separate approved requirement. Cache loss, offline replay, conflict/deletion semantics, per-user access and data integrity need runtime tests.
- **Do not pretend current Functions auto-sync.** Audited production `daily_logs` are server-owned and denied to direct Firestore client access; choose a secured SDK migration or a deliberately implemented sync adapter, validating rules/entitlements/operations. Preserve centralized Premium Auto-Log and server-created entries.
- **Free can display restrained advertisements, Premium must be ad-free**; Free retains ordinary logging, history, Insights, USDA search, barcode, account storage and cross-device sync. Premium adds higher AI allowances and server-backed Auto-Log. No intrusive ads during logging/scan flows; no use of private food/HealthKit/Health Connect data for ad targeting. Decide privacy/age/region/consent and placement separately.
- **Cost optimize across the system:** Minimize redundant Firestore reads/writes, listener churn, indexing/storage/egress (including inactive users), broad Function triggers, unnecessary catalogs/API fetches and AI calls, while retaining privacy, accuracy, security and reliability. Request batching alone does not reduce per-document bill.
- **Financial discipline:** Model 1k/10k/100k MAU, Premium conversion, measured Free ad impressions and realized eCPM, Premium net subscription receipts, AI costs, fees and operational expenses. Previous dollar estimates are scenarios, **not verified fitmacros Firebase bills or ad income**.
- **Approval is not implementation.** Exact sync library, security rules, ad provider, billing prices, entitlements/quotas, cloud retention, and deployed/runtime state are not yet locked. Never modify production without explicit separate authorization.

## Mandatory agent behaviors

- **Research before prescribing.** Use official Apple sources. Do not present subjective preferences as Apple requirements.
- **Follow the user's lead.** Address exactly the current question; do not preemptively redesign subsequent screens or decide product functionality.
- **Design content-first.** Prioritize purpose, hierarchy, harmony, consistency, recognizable controls, accessibility, and restrained motion.
- **Preserve cross-platform structure.** Shared destinations, semantics, information order, and actions across desktop web, mobile web, PWA, iOS, and Android. Allow only necessary responsive reflow; seek approval before changing patterns or information architecture by platform.
- **Separate appearance from meaning.** iOS may use authentic system Liquid Glass where supported. Web/PWA/Android use platform-appropriate presentations with the same interaction contract; never falsely label CSS effects as Apple's native Liquid Glass.
- **No unapproved specifications.** Do not invent brand colors, icon list, exact dimensions, navigation composition, feature priorities, animations, or screen states.
- **Accessibility is part of design.** Contrast, screen readers, dynamic type/text scaling, focus states, non-color cues, reduced transparency/motion, touch targets, and device safe areas.
- **No legacy carryover.** Avoid using earlier rejected Lab implementation or documents as a starting point. Do not populate files with historical context.
- **No premature success claims.** Proposed, approved, implemented, inspected, and tested are different statuses. State which one actually applies.
- **No code or asset generation** unless the user explicitly requests and approves that work.

## Specialist responsibilities (roles, not claims of separate live agents)

**Experience architect** — Apply `apple-hig-ux`; clarify the active user task, meaningful hierarchy, platform-familiar navigation, and progressive disclosure.

**Glass and motion specialist** — Apply `liquid-glass`; protect the separation of content from the navigation/control layer and specify platform-specific rendering only when requested.

**Cross-platform specialist** — Apply `cross-platform-consistency`; ensure the approved information architecture and interaction meaning are invariant across supported environments.

**Icon-system specialist** — Apply `icon-system-design` only when icon work is requested; first inventory and discuss, then generate only after approval.

**Independent UX reviewer** — Apply `ux-quality-gate`; check design evidence, contradictions, accessibility, and approval status before marking anything complete.

A single assistant may fulfill these roles. Review findings should be reported independently rather than concealed by the proposing role.

## Response and approval protocol

For each topic, use the shortest useful sequence:
1. **Grounding** — what Apple actually says or what a supplied screenshot visibly shows.
2. **Decision to discuss** — one question at a time.
3. **Proposed interpretation** — clearly marked as a proposal, only if invited.
4. **Approval** — wait for an explicit acceptance before locking a choice.
5. **Record** — update project files only within the authorized scope.

Keep communication concise. Avoid unsolicited mockups, feature matrices, or implementation plans.

## Design-release gate (for later authorized work)

Do not claim completion without checking: user approval; genuine Apple guideline alignment; identical structure and behavior across platforms; typography/contrast; touch, keyboard, and screen-reader access; responsive safe areas and scrolling; reduced motion/transparency; component states (empty, populated, loading, error); and visual evidence from the actual target surfaces. Do not turn an untested item into a pass.

## Canonical guidance

- https://developer.apple.com/design/human-interface-guidelines/
- https://developer.apple.com/design/human-interface-guidelines/design-principles
- https://developer.apple.com/documentation/TechnologyOverviews/liquid-glass
- https://developer.apple.com/design/human-interface-guidelines/materials
