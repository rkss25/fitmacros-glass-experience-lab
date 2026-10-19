# fitmacros — local-first storage, food catalog and cost architecture

**Discussion checkpoint:** 19 October 2026  
**Status:** Approved food-catalog direction recorded; recommended storage and subscription behavior identified separately. **Documentation only**; no production implementation, pricing change, billing-tier migration, or Firestore restructuring authorized by this specification.

## 1. Decision ledger — no silent approvals

### Approved directions

1. A **compact, high-quality curated USDA-based core food library** should be available **locally** on iOS, Android, web and installed PWA, rather than requiring an API call for routine food searches.
2. **Do not bundle the entire USDA/branded catalog** into the app. Keep an extended **shared indexed online food catalog** for searches missing locally.
3. **Barcode lookup is optimized for cache hit, accuracy, response time and cost**, rather than hard-coded to USDA-first source ordering: (1) a local UPC/EAN/GTIN lookup index of previously resolved branded products from permitted sources and any local USDA branded data; (2) a single fitmacros shared indexed barcode lookup across curated USDA branded products and independently licensed, permitted cached Open Food Facts results; (3) a rate-controlled live Open Food Facts product lookup on a miss; (4) manual entry for unresolved or inadequate product data. **No generative AI calls are needed or approved for barcode lookup.** On-device ML-based decoding is allowed as a camera-reading technique, not as generative product inference.
4. Keep the previously approved **37-metric nutrition catalog** in [NUTRITION_TRACKING_SPEC.md](NUTRITION_TRACKING_SPEC.md). Do not represent missing nutrient data as zero.
5. HealthKit/Health Connect readings remain **limited to improving Burn estimation** under [HEALTH_INTEGRATION_SPEC.md](HEALTH_INTEGRATION_SPEC.md).
6. **Normal food search never invokes Gemini or any AI system**, even for zero results or ambiguous food names. It uses the local library, then the shared curated online USDA catalog. **Only three explicit AI-assisted logging modes may invoke Gemini/AI: photo scan, text logging, and voice logging.**
7. The user wants a cost-conscious experience across web/PWA/iOS/Android, not redundant backend work for everyday actions. The **local food library design and lookup routing are approved; implementation is not**.

### Proposed architecture for final product approval

- **Local-first personal records and local Insights calculations** for all tiers, with automatic Premium cloud synchronization and backup.
- **Free:** local food logging/history/Insights with essential manual export/import; **Premium:** automatic cloud backup, cross-device sync and server-owned scheduled Auto-Log. AI logging should have tier-aware allowances.
- **Controlled/event-driven sync instead of always-on per-entry cloud writes** wherever safe.
- **Keep Firebase** for authentication, entitlements, owned records, sync and scheduled Premium jobs until actual cost telemetry justifies re-platforming.
- **Hard generative-AI boundary:** Gemini and other generative/remote AI analysis are permitted **only** in explicitly initiated **photo-scan logging, text-assisted logging, or voice-assisted logging**; never in ordinary food search, barcode product lookup or automatic fallbacks. Conventional image-processing or on-device ML barcode decoding does not count as a Gemini request. Meter and budget only the three approved assisted-logging routes.
- Proposed prices: **$6/month monthly** or **$48/year ($4/month equivalent)**. These are a pricing intention, **not approved billing configuration**.
- **Cloud retention after cancellation, manual backup format, precise sync cadence and Free/Premium gates** require explicit approval before being considered locked.

These proposed items are the working cost-optimized plan requested by the user, **not** confirmation that product tier behavior, pricing or lifecycle policies have been individually accepted.

## 2. Separate databases by purpose

| Data layer | Contents | Role | Cost principle |
|---|---|---|---|
| **Local curated catalog** | Cleaned common USDA foods, normalized nutrients and serving data, version/attribution metadata | Offline searchable master catalog | No per-query backend request |
| **Local personal store** | Logged food, dated entries, user templates/favorites, cached recent products and locally derived Insights, pending sync mutations | Immediate application source of truth | Avoid cloud reads/writes per UI interaction |
| **Shared online catalog** | fitmacros curated extended USDA catalog and USDA branded barcode index; any permitted Open Food Facts cache remains distinctly attributed/licensed | Search beyond local coverage; second barcode stage | One shared catalog, not copied into each user's Firestore tree |
| **Firebase user cloud** | Premium synced changes, authenticated user scope, access entitlements, scheduled Auto-Log and job state | Restore and cross-device continuity | Sync only changed records, avoid redundant triggers |
| **On-demand provider integration** | Open Food Facts barcode fallback; Gemini for dedicated photo, text or voice assisted logging only | Final barcode lookup; separate explicit AI logging workflows | Per-source throttling, caching and AI budgets |

**Implementation-neutral packaging:** Native platforms can use SQLite. Web/PWA can use IndexedDB or a suitable SQLite-on-IndexedDB adapter. The same catalog schema and normalization/search semantics should hold across platforms. Browser storage can be cleared/evicted and must not be sold as guaranteed backup.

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

## 4. Recommended Premium synchronization contract — awaiting confirmation

- On-device log is saved and reflected in UI **immediately**; no internet request blocks normal logging or local Insights.
- Premium account sync uses a **durable local mutation/outbox queue** with stable record IDs and idempotency keys.
- Sync on meaningful **events** (e.g., app foreground/resume, return to connectivity, explicit action, sensible throttled/background opportunities), not one operation for every keystroke or UI update. A fixed cadence is **not** approved.
- **Coalesce repeated modifications** to the same unsynced record when safe, but do not lose edits, deletions or ordering; batch transport where available, while remembering Firestore still bills **per document read/write**, not per batch.
- Avoid whole-history downloads: incremental change cursors, revision metadata, authoritative timestamps, tombstones/deletion support and conflict resolution must be designed and tested. Do not rely on unsafely overwriting last-writer copies.
- Local Insights calculate from canonical local entries/aggregates and update incrementally. Reconciliation must preserve numeric consistency with cloud entries from other devices.
- A free user or expired Premium user should **not lose local records**; local logging/Insights continue to work.
- If a trial is canceled, active trial privileges last until **actual entitlement expiration**, not the cancel action. At expiry, Premium sync pauses; reconnection/re-subscription requires safe reconciliation of local edits.
- A user who used Premium on several devices may have **different local copies after lapse**. Explicitly explain that cloud-paused devices may diverge and cannot exchange updates until Premium resumes.
- **No automatic deletion at lapse** without a clearly defined retention/deletion policy, and no unconditional lifetime server retention promise. A manual export/import and recovery/retention policy is a product decision that needs approval before rollout.
- Treat offline web/PWA as **best effort** storage. A user clearing browser data without backup may lose history; users need a visible warning and manual-export route in a local-only tier.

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

## 6. Cost and measurement principles

- **AI usage is the key usage-dependent risk**: record per-tier number of requests, model, token/image/audio consumption, failures, retries and dollars. Set budgets/quotas **from measured cost per successful request**, not guesses.
- **Catalog infrastructure costs are different** from per-search API fees: account for downloads/updates, CDN egress, remote indexes, request rate, and dataset processing.
- **Firestore cost drivers** include reads, writes, stored/indexed bytes, network transfer, listener churn, transactions, Cloud Functions runtime and background trigger amplification. Delaying writes **alone** does not lower billed document-write count.
- Store **one shared catalog**, not an independent global food-data copy per user or personal log entry.
- Track cost per 1,000 monthly active users, per 1,000 Premium users, per AI call, per 1,000 searches/barcodes, per Auto-Log entry, and per active synced user.
- At proposed pricing, monitor gross-to-net revenue (platform fees, taxes/payment fees and refunds), not just gross subscription price.
- Previous conversational cost examples were **scenarios, not forecasts or verified production bills**. Review live Firebase/Gemini billing/usage before committing to thresholds.
- Retain usable manual logging when a free user's AI allotment runs out; avoid suggesting unlimited free AI calls.

## 7. Implementation sequencing, only when explicitly authorized

1. Measure current production usage/cost baseline and validate its deployed functions against repo source.
2. Create and quality-check curated USDA export with canonical 37-field nullable schema and versioned downloads.
3. Validate one cross-platform catalog schema with native SQLite and web/PWA IndexedDB search, offline/restart behavior, serving conversions and integrity checks.
4. Add shared indexed curated USDA text search; implement **on-device barcode decoding → local cross-source barcode index → one shared indexed barcode lookup (curated USDA plus separately licensed eligible cache) → live Open Food Facts on a miss → manual entry**, with source attribution, caching and rate limits. No **generative** AI on either normal food search or barcode lookup.
5. Implement on-device canonical food logs/local Insights and persistent mutation queue.
6. Decide/approve Free/Premium entitlements, trial/expiry/cloud retention, sync semantics and manual backup/restore; only then implement secure premium synchronization.
7. Preserve and optimize existing premium Auto-Log; connect server-generated log entries to local sync with duplicate handling.
8. Integrate generative-AI budgets, monitoring and cost gates **only for explicit photo-scan, text-assisted and voice-assisted logging**; verify **zero Gemini/generative-AI calls** from normal food search and barcode scanning across iOS, Android, web, mobile web and PWA.

**No code or deployment is authorized by this document. No pricing, retention period, quota count, or exact sync timer has been silently locked.**
