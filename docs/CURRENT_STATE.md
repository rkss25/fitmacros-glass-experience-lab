# CURRENT STATE — fitmacros Glass Experience Lab
Updated 21 October 2026. **Fetch live GitHub main SHA before every implementation.** No hard-coded old checkpoint is authoritative.

**Active approved deliverable:** Entire Food Logs + linked Insights experience in APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md. The icon/navigation-only commit 51be87f6 was an incomplete intermediate implementation; it did NOT satisfy the approved full scope.

**Engineering foundation:** Expo Router/React Native TypeScript Lab, local demo account and editable onboarding, food/search/serving CRUD and historical date-effective goals, customizable persistent Insights, 12,682 official USDA FNDDS/SR Legacy foods built at install and 37 null-safe nutrient slots. Branded UPC verified demo only; no normal-search AI, live Firebase/providers, native device validation or invented weight history.

**Delivery/acceptance:** Workflow A GitHub Direct (current); B Codex Local optional native/debug. AI owns complete clean implementation, source hygiene and one safe direct-main delivery; USER owns hands-on functionality and aesthetic validation. Vercel READY = deployed, not accepted. Native iOS/Android/installed PWA NOT TESTED. Final revision acceptance is USER REVIEW PENDING until explicitly approved.

Read DEVELOPMENT_WORKFLOWS.md, APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md and HANDOFF.md. Production fitmacros-prod is READ-ONLY.

## 20 October — approved complete redesigned Lab delivery candidate
Read docs/NEXT_DELIVERY_SCOPE_2026-10-20.md. User approved full cohesive Food Logs + Insights + logging modal, not an icons-only revision. Workflow A remains direct GitHub tree/candidate and one guarded nonforce push; no destructive changes. Preserve prod repo read-only. AI/provider, native camera/speech and photo estimation are not connected to this Lab: do not present them as functioning. User personally validates UI and behaviors after deployment, which is USER REVIEW PENDING until explicit approval. Green Vercel/build alone is not acceptance. Do a source/type/import hygiene pass before handoff. Keep true black/green palette, glass fallback, meal/Goal modal behavior and search/library nutrition integrity.

## 21 October — 12-issue corrective source candidate
The approved design platform contract is mobile web/PWA/Android/native iOS sharing information architecture; native iOS uses system Liquid Glass where available; desktop browser receives a separate wider coach-friendly sidebar layout. See `docs/REPO_HEALTH_AUDIT_2026-10-21.md` for component ownership, verified sandbox checks and outstanding runtime gates. Do not confuse source-ready with device-tested or user-approved. Real camera capture is source-implemented through expo-camera, but runtime is not device-verified. Browser transcription is conditional; native speech and AI photo inference remain unavailable. All 12 corrective issues are tracked, not yet visually accepted.

## 21 October — strict workflow lock while user tests UI
**WORKFLOW_A_STRICT_DIRECT_MAIN** is the execution policy in `docs/DEVELOPMENT_WORKFLOWS.md`. A = single ChatGPT working copy of current GitHub `main`, focused implementation/validation, **one guarded direct-main commit**, automatic Lab Vercel, rapid user review. No feature branch, detached rehearsal commit, preview deployment or optional sandbox setup; B only by explicit opt-in. The workflow revision is documentation/process-only and does not constitute additional approval of the active Food Logs/Insights UI revision.

## 21 October — complete corrective scope source update
Approval covers application-wide spacing plus Food Logs and Insights refinement; see `docs/FOOD_LOG_INSIGHTS_REFINEMENT_2026-10-21.md` for implementation contracts and canonical file owners. Real browser/PWA/iOS/Android runs are not to be relabeled passed without evidence. The user continues live visual acceptance on the Lab. WORKFLOW_A_STRICT_DIRECT_MAIN remains mandatory.

## 21 October — Superpowers corrective audit for rejected Food Logs/Insights revision
Latest user screenshots rejected the previous visual QA, despite its successful Vercel build. Corrective implementation scope and root-cause map: `docs/FOOD_LOG_INSIGHTS_REGRESSION_AUDIT_2026-10-21.md`. Food Logs and Insights must have **separate widget presets, separate sizing and distinct presentation**, while sharing math and icon/feedback utility. Food Logs has only compact nutrition goals; Streak and Combined Macros are Insights-only. Header and date strip must use a **single** scroll timeline, date selected interior stays solid green with glassy edge. Calorie detail uses fully rounded **floating** modal with vibrant distinct source colors, not a full-height bottom sheet. Save is an accent-filled check button. Verify real cross-screen browser/mobile UX before visual acceptance; never treat a green build as accepted. App-wide spacing and exact Workflow A remain in force; no changes to fitmacros-prod.
