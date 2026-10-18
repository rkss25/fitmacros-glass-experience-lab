# 01 — FitMacros source audit and modernization gap assessment
Status: Research-backed baseline for the isolated Experience Lab, 2026-10-18.
Source of truth audited: read-only [rkss25/fitmacros-prod at 86d83e80d25dc0d50a86540606d21b313c5ad6b9](https://github.com/rkss25/fitmacros-prod/tree/86d83e80d25dc0d50a86540606d21b313c5ad6b9).
Separate delivery repository: rkss25/fitmacros-glass-experience-lab. No source or configuration changes authorized in production.

## 1. Audit method and confidence
- Retrieved GitHub main branch SHA and its entire recursive tree: 2,065 paths; tree response not truncated. Read existing AGENTS.md, engineering constitution, fitmacros alignment and architecture-quality skills; key public, auth, feature, domain, preview route/state/reducer, presentation and projection source files.
- **Verified source presence and selected logic paths** is not equivalent to a complete execution trace of every production feature. This is a source-audit baseline; runtime, third-party service state, full test suites, iOS/Android behavior and current deployed fitmacros were not independently tested.
- Current modernization preview is under \`src/modernization-preview/**\` and is intentionally independent of production feature implementation. This lab is an entirely separate repository.
- Do not import production implementation, credentials or .env files. Review production public assets individually for safe licensing/provenance before reuse.

## 2. Primary evidence pointers
All paths below refer to the pinned source commit above.
- Existing routes: \`src/app/(public)/**\`, \`src/app/(auth)/login.tsx\`, \`src/app/(onboarding)/**\`, \`src/app/(protected)/**\`.
- Registry of protected feature routes: \`src/features/protected/universal/protectedFeatureRegistry.ts\`.
- Public page implementation: \`src/features/public/modern/pages.web.tsx\`; published content/menu in \`src/features/public/publicNavConfig.js\`.
- Authentication: \`src/features/auth/universal/AuthLoginScreen.web.tsx\` and \`AuthLoginScreen.native.tsx\`.
- Real onboarding: \`src/features/profile/OnboardingFlowScreen.jsx\`, \`profile/onboarding/renderStepContent.jsx\`.
- Production food: \`src/features/quick-log/QuickLogScreen.jsx\`, \`src/features/templates/FoodLibraryScreen.jsx\`, \`src/domain/templates.js\`, \`src/domain/dailyLogs.js\`.
- Assisted entry: \`src/features/assisted-entry/**\`; current preview \`src/modernization-preview/assisted/previewAssistedProcessing.ts\`.
- Existing historical adjustment: \`src/features/history/HistoryScreen.jsx\`, \`src/features/history/components/HistoryAdjustmentEditor.jsx\`, \`src/features/history/lib/historyViewModel.js\`.
- Insights/Brain: \`src/features/insights/**\`, \`src/core/engine/**\`; projection/report: \`src/features/projection/**\` and \`src/features/projection/lib/projectionReportPdf.js\`.
- Real Auto-Log template timing: \`src/features/templates/components/RecurringTemplateSettingsCard.jsx\` and \`src/domain/templates.js\`; modernization recurrence: \`src/modernization-preview/state/types.ts\`.
- Preview routing and modes: \`src/modernization-preview/navigation/routes.ts\`, \`state/types.ts\`, \`screens/Preview*.tsx\`.
- Preview data semantics: \`src/modernization-preview/state/previewReducer.ts\`, \`components/PreviewFoodOverlays.tsx\`, \`components/FoodLogComposer.tsx\`.
- Existing preview documentation: \`docs/architecture/modernization-preview-mockup-coverage.md\`.

## 3. Product map: present navigation is not target IA
Production exposes onboarding, profile, Today, History, Quick Log, Meals, Insights, Projection Simulator, Premium, Notifications, Feedback, Install App, Admin and Wiki as protected routes. The public router exposes home, features, pricing, about, methodology, article library + detail, roadmap, careers, contact, FAQ, support, troubleshooting, service status, terms, privacy, cookie management and delete-account information.
Modernization preview primary navigation is Home/Today, History, Food, Insights, More. **Within Food** Quick Log/Auto-Log/Manage are modes; **within History** History/Adjustment are modes; **within Insights** Insights/Simulator are modes. Secondary preview pages cover profile, premium, subscription, notifications, consent, support, legal and account lifecycle.
This was inspected from actual route and component code, not inferred from screenshots.

## 4. Confirmed product-level discrepancies (not cosmetic differences)
| ID | Source observation | Explicit desired behavior / corrective interpretation | Class |
| --- | --- | --- | --- |
| F01 | Preview \`PreviewManualFoodOverlay\` takes category when creating and \`SAVE_MANUAL_FOOD\` also inserts a food log. | Creating a food definition must be independent of logging and always describe one base serving, without category. Optional Save & Log is two explicit sequential operations. | **Domain/flow correction** |
| F02 | Preview Quick Log launches manual food creation as its fourth assisted shortcut, while source assisted-input union only supports photo/barcode/voice. | Move Create Food under Food; promote four *distinct* AI capture methods: photo, barcode, voice and **text**, with a unified review. | **Functional addition in lab** |
| F03 | Preview Today component filters a hard-coded \`2026-09-27\` despite \`homeDate\` existing in state. | Functional Today date navigation and consistent daily records. | **Functional correction** |
| F04 | Preview Insights view model reads fixed \`previewInsightsSemanticFixture.trends\`; Preview History summary/daily fallback uses canned totals even while logs mutate. | Same mutable sample ledger must drive Today, historical inspection/Adjustment and Insights, not disconnected summaries. | **Functional correction** |
| F05 | Separate historical correction semantics exist in production: \`HistoryAdjustmentEditor\`, adjustment deltas and snapshots in \`src/domain/dailyLogs.js\`. | Moving Adjustment must retain both entry-level historical edit/delete/add and supported **daily adjustment/target correction** semantics; do not collapse these concepts. | **Parity preservation** |
| F06 | Preview \`PreviewAutoLogOccurrence\` has independent category/time/servings; production recurring template data also has legacy category/timing fields. | One user-facing separate Auto-Log workspace supporting multiple timed occurrences, days/range/status and proper exception handling. Mark live backend migration beyond lab. | **Target functional extension vs current production** |
| F07 | Production template domain \`normalizeTemplateInput\` currently includes category and default servings; preview food definition includes one base serving but separate log stores servings/category. | Preserve conversion compatibility in documentation, but for the new demo formalize food definition, food log and schedule as **separate entities**. | **Domain realignment** |
| F08 | Existing preview's simulated speech handler documents there is no real STT provider; photo/barcode preview inference is simulated. | Explicitly label simulated AI analysis; editable user review for all four methods, optional actual photo attachment per entry, opt-in reanalysis, no invented real AI capability. | **Honest capability boundary** |
| F09 | Preview simulator is in Insights mode while production has dedicated \`projection-simulator\` route and PDF report code. | Dedicated Simulator screen; scenario-only editing, same scenario/output between screen and printable report. | **Navigation + parity** |
| F10 | Preview History duplicates trend/summary concepts already found in Insights, but includes daily detail and Adjustment. | Remove History from **primary** navigation; retain date-wise browsing on Today, historical breakdown in Insights, and separate Adjustment workspace. | **Information architecture** |
| F11 | Native login sources vary by platform (Apple availability checks on iOS, Google, Facebook, email link). | Simulated provider journeys retain accurate platform presentation and account/error/retry states; never claim real auth in lab. | **Parity + platform** |
| F12 | Production Brain/Insights, weight logs, billing entitlements and guided content are richer than preview fixture. | Contractually enumerate scores, targets, coaching, progress, premium limits, weight entries and report detail; do not replace with meaningless placeholder KPIs. | **Feature-parity risk** |

## 5. Proposed structural optimizations (not functionality gaps by themselves)
- Remove History from top-level destinations; relocate unique detail and editing operations rather than delete them.
- Place dedicated Simulator, Adjustment, Auto-Log and Manage Meals routes in discoverable IA; fewer bottom tabs does not mean fewer features.
- Shared AI review composer eliminates parallel monolithic manual entry UIs, but each capture method retains own capture behavior and attribution.
- Shared semantic design tokens and component skeletons; platform-specific affordances limited to supported mechanics, input, keyboards, sheets and motion.
- Solid content surfaces + selective glass navigation; expressive chart data is intentionally colorful.
- Visual, layout and navigation changes are **modernization work**, not product gaps. Product gaps are changes to behavior/domain/data/capabilities.

## 6. Additional parity-sensitive responsibilities to track
- Premium feature limits, subscription status/restoration and free vs premium previews; legal/consent/account deletion; notifications and reminders; Ads/consent surfaces if encountered in source; admin and Wiki restricted routes.
- Metadata/SEO, article filtering/detail and source credibility on public site; forms, bot-protection *presentation* and mock success/error states without real submissions.
- Weight logs/check-ins with date, optional user photo, comparisons and deletion.
- Accuracy of per-serving calories/macros, recurring Auto-Log schedules, library source/favorite/enabled states, editing of existing definitions without rewriting old logs.
- Support for empty/new/rich demo personas, loading, permission-denied and failure demonstrations; functionality on touch and keyboard.
- Dark/light/system theme and reduced motion; desktop/tablet/mobile browser, PWA, native iOS/Android remain distinct validation categories.

## 7. Current lab status and critical limitations
At planning start, laboratory main contains an engineering foundation commit with \`AGENTS.md\`, \`packages/domain/src/nutrition.mjs\`, tests, CSS tokens, preliminary experience architecture and feature inventory; GitHub Actions tests passed. No full web application, installable PWA or native shell exists in the lab. Existing Vercel Glass Lab still serves the **older rejected visual experiment** and is not linked automatically to the new GitHub source. This audit does not imply that project is deployed.
The initial shared nutrition module is an **early contract prototype**; build-out must reconcile missing capabilities (unit conversions, edits/deletions, reconciliation, calorie calculation precedence, timestamps and multiple diary entries) rather than pretending it is the complete product domain.

## 8. Audit sign-off criteria before UI implementation
- Every route and use case in \`docs/product/02_FEATURE_INVENTORY.md\` mapped to proposed home, responsible phase and verifiable behavior.
- Document differences between current production contract, modernization intent and lab simulation; no silent semantic merges.
- Confirm candidate frontend architecture in technical spike, verify safe Vercel repository linking, isolate mock data, and ensure no credentials copied.
- Current baseline is strong enough to plan phases, **not** proof of exhaustive parity, actual device runtime or visual acceptance.
