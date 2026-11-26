> **26 NOV 2026 — CL-0B INDEXED RUNTIME.** [Runtime/search](CURATED_LIBRARY_CL0B_RUNTIME_AND_SEARCH_2026_11_26.md) describes SQLite items/profiles/aliases/FTS/GTIN/legacy/composition tables; reference catalog independently versioned, personal state unchanged. No full-catalog JS hydration in future integrated search. Native packaging and actual offline installation not verified.

> **26 NOV 2026 — CL-D01–D03 APPROVED FOR CURATED LOCAL LIBRARY.** SQLite/FTS5 selected subject to native feasibility; master separate from runtime; USDA-first and licensed international coverage. Prebuilt catalog must ship offline from installation. Personal storage, cloud architecture, extended catalog and barcode fallbacks unchanged. See [CL-0A](CURATED_LIBRARY_CL0A_2026_11_26.md).

# fitmacros — universal cloud storage, offline experience, food catalog and cost architecture

**Discussion checkpoint:** 19 October 2026  
**Status:** Approved local USDA and barcode architecture plus **universal signed-in Free/Premium cloud account sync**, Free-ad-supported/Premium-ad-free business direction and cross-stack cost optimization. Mechanisms, quotas, ad service, retention and pricing remain undecided. **Documentation only**, no production change.

**Implementation/UI boundary:** The [Production Logic Reuse & New UX Policy](PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md) is locked. Firebase data/services, security, Auto-Log and ads infrastructure are logic reuse candidates; existing production screens, navigation, styling, placements and Modernization Preview are **not UX templates**. Connect independently designed Lab experiences through UI-neutral contracts.

## 1. Decision ledger — no silent approvals

### Approved directions

1. A **compact, high-quality curated USDA-based core food library** should be available **locally** on iOS, Android, web and installed PWA, rather than requiring an API call for routine food searches.
2. **Do not bundle the entire USDA/branded catalog** into the app. Keep an extended **shared indexed online food catalog** for searches missing locally.
3. **Barcode lookup is optimized for cache hit, accuracy, response time and cost**, rather than hard-coded to USDA-first source ordering: (1) a local UPC/EAN/GTIN lookup index of previously resolved branded products from permitted sources and any local USDA branded data; (2) a single fitmacros shared indexed barcode lookup across curated USDA branded products and independently licensed, permitted cached Open Food Facts results; (3) a rate-controlled live Open Food Facts product lookup on a miss; (4) manual entry for unresolved or inadequate product data. **No generative AI calls are needed or approved for barcode lookup.** On-device ML-based decoding is allowed as a camera-reading technique, not as generative product inference.
4. Keep the previously approved **37-metric nutrition catalog** in [NUTRITION_TRACKING_SPEC.md](NUTRITION_TRACKING_SPEC.md). Do not represent missing nutrient data as zero.
5. HealthKit/Health Connect readings remain **limited to improving Burn estimation** under [HEALTH_INTEGRATION_SPEC.md](HEALTH_INTEGRATION_SPEC.md).
6. **Normal food search never invokes Gemini or any AI system**, even for zero results or ambiguous food names. It uses the local library, then the shared curated online USDA catalog. **Only three explicit AI-assisted logging modes may invoke Gemini/AI: photo scan, text logging, and voice logging.**
7. The user wants a cost-conscious experience across web/PWA/iOS/Android, not redundant backend work for everyday actions. The **local food library design and lookup routing are approved; implementation is not**.

### Additional approved account and business directions (19 October 2026)

8. **Cloud-backed personal account records for ALL signed-in Free and Premium users**. Every account's nutrition history is available across desktop web, mobile web, PWA, iOS and Android, with automatic cross-device synchronization. No Premium gate for core account data or cloud sync.
9. **Offline-capable, responsive logging and Insights** with a useful local working set/cache; cloud is authoritative after synchronization. Never promise that a pending offline edit has already been backed up.
10. **One common cloud synchronization system**, rather than separate Free snapshot/restore/download or Premium-only sync. Premium cancellation/expiry must not pause ordinary account history synchronization; Premium-specific privileges remain separate.
11. **Free ad-supported / Premium ad-free**. Premium offers higher allowances for the three explicitly selected AI logging modes and server-backed scheduled Auto-Log. Free retains ordinary logs, Insights, history, food-name and barcode lookup, and cloud sync. Ads must not interrupt primary logging/scanning.
12. **Strong cost efficiency and sustainable unit economics**, including measured Free advertising receipts and Premium net subscriptions, alongside Firestore, Functions, AI, catalogs, API requests, egress, stored histories, security and developer maintenance costs.

**Explicitly superseded:** Free local-only histories; Premium-only cloud record storage/sync; separate Free backup snapshots; routine backup downloads for device switches; cloud sync pausing on Premium expiry. Do not revive those as approved plans.

### Open details (NOT approved)

- Choose between secure owner-scoped Firestore SDK offline sync and retaining current server-owned daily-log Functions with an explicit sync layer; exact native/web/PWA cache, queries, conflict/deletion/idempotency design and migration remain open.
- Backup/disaster recovery beyond live sync, account deletion, inactive history retention and user export policy are open. No permanent storage guarantee.
- Exact ads SDK/network/placements/format/consent, eCPM and fill, subscriber fees, ad privacy and age/region compliance, usage quotas and sync cadence are open.
- Monthly **$6** and annual **$48** Premium prices remain proposals, not approved billing configuration.
- Previous costs/revenues are illustrative assumptions, not audited fitmacros production bills or actual ad receipts.
- AI remains limited to explicitly selected Photo/Text/Voice assisted logging; normal search and barcode lookup never invoke Gemini.

**This approval changes product/documentation direction, NOT deployed code or Firebase behavior.**

## 2. Separate databases by purpose

| Data layer | Contents | Role | Cost principle |
|---|---|---|---|
| **Local curated catalog** | Cleaned common USDA foods, normalized nutrients and serving data, version/attribution metadata | Offline searchable master catalog | No per-query backend request |
| **Local personal working set** | Cached account entries, recent history, favorites and locally computed Insights; eligible pending offline edits | Instant/offline interaction reconciled with cloud | Prefer reliable SDK cache over duplicate custom stores |
| **Shared online catalog** | fitmacros curated extended USDA catalog and USDA branded barcode index; any permitted Open Food Facts cache remains distinctly attributed/licensed | Search beyond local coverage; second barcode stage | One shared catalog, not copied into each user's Firestore tree |
| **Firebase user cloud (Free and Premium)** | Per-account entries/history, templates, entitlements and server Auto-Log | Canonical shared history and cross-device access for all signed-in users | Owner-scope, bounded reads/listeners, eliminate redundant triggers |
| **On-demand provider integration** | Open Food Facts barcode fallback; Gemini for dedicated photo, text or voice assisted logging only | Final barcode lookup; separate explicit AI logging workflows | Per-source throttling, caching and AI budgets |

**Separate catalog from account data:** SQLite on native and IndexedDB on web/PWA are candidates for the **locally searchable curated USDA food catalog**; these do not mandate a second personal-record database. Evaluate built-in Firestore offline persistence for personal history first. Browser cache may be evicted/cleared; successful server sync and truthful status matter.

Catalog pack updates should be versioned, integrity-checked, delivered efficiently (including static/CDN hosting where appropriate), and not require reinstalling the entire application. The app must still work with the last valid pack when offline. Avoid assuming every USDA food has all 37 nutrients.

## 3. Food lookup sequence

### Normal food-name search — never AI

1. Match **locally** against the curated USDA food catalog and applicable user-created/recent/favorite food records, with ranked names, aliases and serving formats.
2. When needed, query the **fitmacros shared online curated USDA catalog**, with bounded requests, debouncing and eligible local caching.
3. Food data imported to a log becomes an **independently stable food-entry snapshot**, so later catalog corrections don't silently rewrite historical nutrition.
4. **No Gemini or any AI at any point in normal search, including empty results, spelling issues, ambiguity or unavailable databases.** Never silently transfer the user into an AI service. Normal food search does not fall back to Open Food Facts.

### Barcode scan — optimized lookup, no generative AI

**Stage 0 — decode on device:** Read the barcode identifier via a conventional barcode decoder or on-device machine-learning detector/decoder. Normalize UPC/EAN/GTIN variants carefully and preserve the original code. Neither technique requires a Gemini request.

1. **Local identifier index:** Check the compact local barcode cache and any locally included branded-product barcode records (USDA or legally cached other sources) for a high-confidence hit. A locally cached Open Food Facts product can be returned immediately: **do not needlessly require a USDA request first**.
2. **Shared indexed identifier lookup:** On a local miss, query a **single fitmacros online barcode index** against curated USDA branded products and independently attributed/licensed eligible reusable Open Food Facts records. This avoids separate sequential round trips to multiple fitmacros datasets. Maintain provider attribution and quality/freshness metadata.
3. **External source only on miss:** Use the **Open Food Facts live product-by-barcode endpoint** through a rate-controlled service when absent from both indexes, or when an indexed product is unusable and needs refresh. Cache legally permissible responses with TTL/version, source attribution and license boundaries.
4. **Not found / insufficient nutrition:** Offer **manual entry**. If the user separately elects the existing Photo AI-assisted logging flow, that is a **new explicit user action**, never an invisible barcode fallback.

**Source quality ≠ request order.** A direct barcode identifier match is authoritative for product identity, but the user's serving/nutrient data still needs validation; discrepancies may warrant user confirmation or a separately managed refresh. Prefer fresh, credible records and avoid duplicate products. The exact tie-breaking source precedence can be decided based on measured catalog coverage/quality. Preserve Open Food Facts ODbL/share-alike obligations; do not silently merge incompatible licenses into a proprietary catalog.

**AI separation:** No Gemini/generative analysis, generated product guessing, or AI-driven barcode lookup. On-device ML used solely to locate/decode barcode geometry is allowed.

### AI-assisted logging — the only AI invocation routes

- **Photo scan logging:** explicit photo-assisted flow may invoke Gemini/AI.
- **Text-assisted logging:** explicit AI text-entry flow may invoke Gemini/AI; this is **not the ordinary food search box**.
- **Voice logging:** explicit voice-assisted flow may invoke Gemini/AI.

These three entry points are separate, usage-metered features. **No generative-AI food search, generative barcode fallback, background automatic enrichment or invisible AI rerouting is approved.** On-device barcode recognition may use machine learning to decode the printed identifier without calling Gemini. Any new generative-AI entry point requires separate user approval.

Search quality matters as much as size: deduplication, food normalization, serving-to-grams conversion and transparent incomplete-nutrient coverage require their own implementation validation.

## Onboarding, profile, weight and target history linkage

The [canonical Onboarding & Goal Management spec](ONBOARDING_AND_GOAL_MANAGEMENT_SPEC.md) defines the **eight required profile/onboarding fields**, derived age/BMR/TDEE/target pipeline, manual user overrides, **unrestricted per-measurement weight history with weekly weight-goal trend evaluation**, and **date-effective immutable-applied historical targets**. Keep profile inputs, measured weight history, calculated recommendation and applied target revisions distinct while fitting them to a single all-tier Firebase account sync model. Never calculate historical target adherence using the user's newest target. Cost-optimize by storing one record per genuine user-entered weight measurement, deriving weekly progress from actual timestamps in local/cache reads (not inventing weekly documents), caching calculated metrics and writing target versions only when targets change; no full-history rereads, unnecessary weekly reporting jobs or gratuitous daily target documents. Scientific evidence for activity coefficients, weekly weight-goal models and macro recommendations must be recorded and versioned.

**Numerical recommendation engine:** The [Evidence-Based Target Engine v1](EVIDENCE_BASED_TARGET_ENGINE_V1.md) supplies complete, sourced engineering defaults for initial REE/TDEE, calorie/macro goals, weekly-rate progress analysis and guarded future recommendation updates. These calculations run deterministically in shared/local code without Gemini or a per-weight-entry Cloud Function; only changed applied target revisions require sync writes. Its sample values are engineering proposals, not individually user-locked clinical standards.

## 4. Universal cloud synchronization — approved product behavior; exact implementation pending

- Free and Premium both retain cloud account history, accessible on other signed-in devices; keep responsive/offline log and Insights from locally available data, with truthful pending sync/errors.
- A consistent all-tier sync path should propagate edits, deletions and server-created Premium Auto-Log without duplicating records. Use stable IDs, safe retries and conflict/deletion rules. Firestore last-write-wins by itself is not adequate for competing edits.
- **Actual production constraint:** `functions/index.js` serves server-owned food logs, and `firestore.rules` currently blocks direct client read/write of `users/{uid}/daily_logs` and nested entries. Firebase SDK offline persistence does not automatically synchronize custom HTTP Function responses. Compare SDK-native owner-scoped security/migration against preserving server APIs with an explicit reliable offline sync adapter. Do not loosen rules or bypass entitlement/validation safeguards merely to save money.
- Candidate optimization: Firestore native offline persistence, safe browser cache on trusted devices, narrow/paginated query/listener windows, local derived Insights, safe aggregate updates and avoiding whole-history rereads, idle listeners, duplicate writes and redundant local persistence frameworks.
- Keep all 37 nutrients nullable when unknown; preserve serving conversion/provenance and historical snapshots in sync and Insights. Never equate missing with zero.
- Trial cancellation retains Premium-only features until actual entitlement expiry; after expiry, basic cloud records and sync **continue**. Only Premium-specific benefits (ad-free, higher AI allowance, server Auto-Log) change under later approved policy.
- Server-side disaster recovery, export, account deletion/retention, recovery from permanent deletion and simultaneous edit conflict rules require separate review. Cross-device sync alone is not guaranteed backup from destructive mistakes.
- Approved HealthKit/Health Connect imports are read-only/Burn-only; do **not** automatically cloud-sync raw imported health records without separate privacy approval.
- Future validation: iOS, Android, desktop/mobile web and PWA; offline edits/reconnect, browser eviction, multi-device race, auth switching, time zones, unknown nutrients, failed sync, duplicates, deleted entries, server Auto-Log and tier transitions.

## 5. Server-owned Auto-Log — existing production audit and proposed improvements

**Read-only audit of `rkss25/fitmacros-prod` at main commit `86d83e80d25dc0d50a86540606d21b313c5ad6b9` (19 October 2026):**

- One shared `scheduledAutoLogBackfill` Cloud Scheduler job runs every **30 minutes**.
- It queries **eligible due schedules** in shared `autoLogSchedules`, not every user.
- For a normal new scheduled log, a transaction writes **entry**, **auto-log slot**, and **daily summary** (three Firestore documents), then updates **next schedule** (fourth write). Additional reads and shared job bookkeeping are separate.
- Duplicate/deleted-slot checks and premium eligibility gates are present.
- Profile `onDocumentWritten('users/{uid}')` always invokes `syncAutoLogSchedulesForUser(...)`, which reads the user's templates and rewrites associated schedule documents without first checking whether scheduling-relevant profile fields actually changed.
- Template writes already have a `hasTemplateBusinessFieldsChanged` guard.
- The scanner's current backend uses **Open Food Facts**, with Firestore barcode caching; Gemini food-photo estimation defaults to **gemini-2.5-flash-lite**. This is a source audit, not a guarantee deployed Cloud Functions match main.

**Cost-first optimization priorities, not approved code changes:**

1. **Add scheduling-field change detection** to user-profile-triggered sync so irrelevant profile writes don't rewrite template schedules.
2. Minimize redundant per-template schedule updates and unnecessary read/check cycles while preserving correctness, premium entitlement, idempotence and the ability to run when user devices are offline.
3. Monitor due-queue depth, backlog/latency, per-job operations and failure rates; default job limit of **50** and write limit **100** are operational settings to test before scale.
4. Do not remove the entry/slot/summary/schedule operations merely to save tiny write fees at the cost of reliability; coalescing or redesign should be evidence-led.

## 6. Cost, advertising and measurement principles

- Budget **all signed-in accounts** (Free and Premium), not only paid ones. Measure Firestore document reads/writes/deletes, indexes, storage (including inactive history), egress, listeners, Functions invocations/CPU and redundant triggers. Batching alone does not lower per-document Firestore fees.
- Optimize local USDA library packaging, curated online search/cache, barcode shared index hit rate and Open Food Facts on-miss usage. Respect provider licensing and rate limiting; no AI on normal food search/barcode.
- AI Photo/Text/Voice logging only: meter model, image/audio/text tokens, retries, success rate and cost per successful assisted log. Enforce tier allowances without disabling conventional free logging.
- Track Free **real ad impressions, fill, opt-in/consent, geography, effective eCPM, ad blocking, network and invalid-traffic adjustments**. Estimate *net* Free contribution after Free marginal costs; do not assume every session displays ads or that any eCPM is guaranteed. Do not target using sensitive nutrition/health records.
- Track Premium monthly/annual subscription mix, store/payment fees, refunds/taxes, higher AI use and server Auto-Log. $6 monthly/$48 annual is still **proposed pricing**.
- Build 1k/10k/100k MAU scenarios varying Premium conversion, device/activity, usage, ad fill/eCPM and cloud history age. Always distinguish **published provider rates, measured production usage, assumed workload, estimated bill and unknown costs**; verify project Firebase region/free quotas and price revisions.
- Use authentication, per-user ownership, relevant app attestation, endpoint rate limits and anomaly/billing monitoring without interfering with essential Free features. Include operational/engineering complexity, not just raw cloud charges.
- Existing high-priority Auto-Log optimization: skip irrelevant user-profile-triggered schedule rebuilds while preserving central scheduler, eligibility, duplicates and safety.
- Prior conversational cost/ad projections are illustrations, **not verified invoices or revenue**.

## 7. Future implementation order — ONLY after explicit separate authorization

1. Validate deployed Firebase rules/functions/regions, usage/billing, read/write/storage/egress, active accounts/devices and available ad/AI telemetry against repository audits.
2. Choose simple secure universal cloud sync: SDK-native cache and owner-scoped access **or** server API with deliberate offline reconciliation; plan migration preserving security, entitlement, correct deletions and conflict semantics. Avoid separate Free backup product.
3. Implement and test canonical account records, accurate local Insights, bounded listeners/queries and offline/multi-device behavior on all five platforms. Track real document ops and traffic.
4. Preserve and optimize shared Premium Auto-Log, especially irrelevant profile-write trigger amplification; safely sync server-created entries to all user's devices.
5. Prepare versioned curated local USDA packs and larger shared online curated USDA catalog; verify 37 nullable nutrients, serving/provenance and bandwidth.
6. Implement on-device barcode decoding → local permitted index → shared index → rate-controlled live Open Food Facts on miss → manual. No generative AI.
7. Separately specify/approve privacy-compliant Free ads, Premium ad-free behavior, AI limits, billing, retention and recovery details; test costs, revenue and accessibility without intrusive interruptions.
8. Meter/gate only explicit Gemini Photo/Text/Voice workflows; retain functional non-AI logging.
9. Validate actual device/browser offline, account sync, conflict, security, cost, ad and recovery behavior; only then label implementation/runtime gates passed.

**No production code, Firebase deploy, ad network activation, pricing change, or exact numerical quota/retention is authorized by this document.**