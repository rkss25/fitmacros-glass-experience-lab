# 05 — Technical Architecture & Engineering Standards
Status: Proposed implementation design with required Phase 0 toolchain spike. 2026-10-18.

## 1. Why this architecture
Deliver a polished, maintainable full-demo ecosystem while preserving consistent behavior and subtle platform differences. **Shared means consumed**, not a directory of duplicates. Prevent domain/business logic in React rendering, false simulated integrations, runtime overhead and stale UI forks.

## 2. Proposed stack (lock after Phase 0 spike)
- Monorepo with npm workspaces initially; adopt a task runner only if build graph warrants it.
- \`apps/web\`: React + TypeScript framework suited to **crawlable public marketing, authenticated app, PWA and Vercel**. **Next.js proposed**, contingent on verified repo scaffold/build/SEO/PWA compatibility spike. Avoid migration because of fashion; justify complexity.
- \`apps/mobile\`: Expo + React Native + TypeScript for true iOS and Android shells, configured without production bundle IDs or provider keys. React Native screens share contracts and selectively universal UI components.
- \`packages/domain\`: pure typed/validated nutrition/entry/schedule/weight/target/simulator semantics and tests. Existing \`packages/domain/src/nutrition.mjs\` is an early JS contract; migrate or wrap incrementally **without rewriting behavior or losing tests**.
- \`packages/features\` (after justified reuse): shared selectors, view-models, interaction state machines, provider-neutral intent contracts.
- \`packages/design\`: one semantic token source, theme resolver, typography/spacing/radii/motion; deterministic adapters for CSS variables and React Native StyleSheet values. No parallel hardcoded palettes.
- \`packages/mock-data\`: versioned scenario seed sets, typed local repositories, sample media metadata and state migration.
- \`packages/ui\` (after a real cross-platform spike): shared universal components where practical; web DOM/accessibility and native component variants for genuinely different mechanics, **not whole product forks**.
- Optional \`packages/platform\` capability ports: photo picker/camera, barcode, microphone, file export/share, offline, haptics, storage.
- CI: Node version pinned; lint + TS typecheck + domain tests + component tests + web builds + static security checks; web E2E and native runtime evidence on appropriate hardware.

A shared codebase does not mean rendering all web screens inside WebView. Reusability target is semantic/domain logic, tokens, view-models, interaction contracts and proven universal components. Platform specialists may use \`.web\`/\`.native\` modules where necessary.

## 3. Candidate folder layout
\`\`\`text
apps/
  web/
    app/ (marketing / auth / app route groups)
    components/ (DOM-specific composites)
    public/ (PWA icons, static licensed assets)
  mobile/
    app/ (Expo Router screens)
    components/ (native-only adapters)
packages/
  domain/ (definition, log, adjustment, schedule, weight, scenario)
  features/ (selectors, workflows, view-models, shared contracts)
  design/ (tokens, light/dark/system, motion, charts)
  mock-data/ (seed, scenarios, repository, reset)
  ui/ (only genuinely shared cross-platform primitives)
  platform/ (camera/audio/barcode/export/storage ports)
docs/product/
  01_SOURCE_AUDIT.md through 07_...
.agents/skills/
\`\`\`
Actual file ownership must follow **responsibility, not screen name**. Create owners only after searching for equivalent behavior. Shared components must be imported by all in-scope relevant consumers.

## 4. Canonical domain contracts
### Food Definition
Identity id, name/description/details/ingredients, defined **one base serving** with amount/unit and per-base-serving nutrition, optional photo reference, favorites/enabled/source. No category, log timestamp, servings consumed or Auto-Log schedule inside this entity.
### Food Log
Stable id, food id, immutable log-time snapshot of name/unit/nutrition (or equivalent versioned reference), selected local date/time with timezone handling, category, finite positive quantity/multiplier, origin method, optional real photo, createdAt/updatedAt. Total nutrition derived from source snapshot × quantity, with documented rounding/precision policy. Changes to definitions never silently rewrite historic snapshots. Independent adjustment/delete/undo semantics.
### Auto-Log Schedule
Own id, food reference, enabled, day pattern, date range and **multiple occurrences** each with time, category, quantity. Dedupe key includes schedule + occurrence + scheduled date and exception state; modification never retroactively changes already recorded events except through explicit correction. Paused/expired/deleted states distinct.
### Daily adjustment
Separate entity/ledger layer for manual total corrections or deltas when production supports them. Explicitly classify as adjustment, not a fake food definition. Aggregator combines entries + adjustment according to verified canonical reference behavior and avoids double counting.
### Weight log and goals
Dated check-ins, optional notes/media, unit conversion; profile/targets separate from simulation.
### Simulator
Pure \`ScenarioInput → ProjectionOutput\` contract, with bounded deterministic simulation fixture or tested engine-adapter approximation. UI and PDF renderer consume the **same immutable output model**.

**Important unresolved source reconciliation**: production templates include default-servings/category and auto-log timing values, while new target defines category on the log. Resolve via explicit migration/view-model mapping in lab; no accidental deletion of legacy capabilities.

## 5. State, persistence and deterministic mock policies
- Domain store is independent of UI components. A normalized state graph or event reducer owns foods, entries, schedules, weight, targets, scenarios, settings and demo session.
- User actions dispatch typed domain commands: CreateFood, UpdateFood, RecordFoodLog, CorrectLog, DeleteLog, SetSchedule, ApplyOccurrence, RecordWeight, SaveScenario. A command either succeeds atomically or produces a visible error; no silent partial states.
- Versioned browser IndexedDB or appropriate browser persistence for lab (small preferences can use localStorage); native AsyncStorage/SQLite adapter per genuine need. Test migrations/reset and corrupted storage. **Do not keep only useReducer ephemeral state**.
- Seed dataset is generated relative to deterministic demo clock/date, covering new user, regular user, heavy history, various Auto-Log schedules, free/premium, offline/errors.
- Daily, range and chart selectors derive from the same ledger using pure functions. Cache by stable inputs; no charts with unrelated manually entered arrays.
- Routes should support direct navigation, back, deep links and state recovery after reload as practical.
- Provider simulations must be clearly labeled (No actual AI, speech transcription, Firebase auth, billing, mail, push or camera inference), and never access production credentials. Browser camera/photo may use real user permission and files locally, but recognition is simulated.

## 6. UI responsibility graph
1. Primitive inputs / buttons / surface / icons / chart primitives / modal shell / list row / navigation.
2. Reusable composites: nutrition metric, food media, food row, meal group, food editor, log settings editor, AI review, date chooser, scenario editor, schedule occurrence editor.
3. Domain-facing view models: per-serving nutrition, selected date totals, range aggregates, progress view, report model.
4. Screens compose primitives and view models; screens do not invent data relationships.
5. Platform ports handle camera/voice/barcode/file system/safe area and user permission.
6. Orchestrators (capture→review→commit, onboarding, auto-log) are state machines with explicit states and tests. Capture source varies, unified review is singular.

## 7. Product-specific optimized flows
### AI capture transaction
\`Select Method → Capture Input → Simulated Processing → Draft(s) → Review/Edit → Optional Save Definition → Log Event(s) → Confirm\`.
The AI draft is **not** a Food Definition until explicitly saved, nor a Log until confirmed. Optional photo actions do not silently trigger reanalysis. Multiple items may share one transaction id but create distinct logs. Keep manual edits across retry/refine unless user accepts a diff.
### Date log event consistency
\`Create/Edit/Delete dated event → store update → Today selector recalculation + Insights ranges recalculation + Adjustment selected-day recalculation\`. Unit tested in domain; E2E click tested in browser.
### Auto-Log
Schedule occurrence applied idempotently and traced to origin schedule; disabled/expired state respected. History does not regenerate on view if events already exist.
### Simulator
Separate in-memory draft vs persisted scenario vs profile. Never write to real goals. Report is generated from the same view model, with guide expanded and A4 print adaptation.

## 8. Performance, build and resource budgets (target, not measured results)
- Measure actual page load / LCP, CLS, INP and route transitions on representative mobile throttling; set phase-specific budgets based on observed baseline. Prefer good Core Web Vitals thresholds (LCP <=2.5s, CLS <=0.1, INP <=200ms on representative conditions), not unconditional guarantees.
- Lazy route chunks, prefetch critical navigation only, limit chart point density, bounded lists and virtualization where needed, responsive/re-encoded images, font loading strategy, no large animation libs without value.
- Use native-composited transforms and opacity, avoid unbounded blur/backdrop layers, no unnecessary always-on shaders, observe smooth UI under real interactions and low-power modes.
- Prevent updates to unrelated components via selectors, stable props and targeted memoization after profiling; don't blanket memoize everything.
- Use accessible native inputs, focus/reduced motion, debug warnings/no console errors, leak-free media handles/audio streams, cancellation of async results after dismiss.
- PWA service worker caches **only safe static/offline shell** by default; no uncontrolled caching of personal or mocked sensitive records; versioned update prompt and offline state. Ensure app manifest/icons display correct standalone identity.
- Version/license/security audit for dependencies; do not add a dependency purely to render a simple icon/animation.

## 9. Error boundaries and security
- No \`fitmacros-prod\` imported implementation, API base URL, production Firebase config, Vercel env, Paddle/RevenueCat keys, account tokens or payment routes.
- Mock submissions do not send user input to real vendors. Local sample storage excludes personally identifying real user information. Uploads are local and not transmitted; clear on demo reset.
- Destructive actions require clear confirmation and correctly persisted result; show explicit simulated provider boundaries.
- No admin privilege imitation that accidentally reaches real backend. Static demo role switch is labeled mock.
- Accessible errors, retry and safe state recovery at capture/file/pdf/offline boundaries.
- CI checks for suspicious production endpoints/secrets in the lab output, bundle and environment.

## 10. QA layers and evidence types
| Gate | Required evidence |
| --- | --- |
| Pure contract | Unit tests on semantics, rounding, dates, schedules, immutable history |
| Feature | Component + integration tests for add/edit/delete, multi-method review, states |
| Web E2E | Real browser journeys for public/auth/onboarding/food/insights/simulator |
| Layout/visual | Actual screenshots in light/dark at desktop/tablet/phone; independent design evaluation |
| PWA | Service-worker/manifest test + genuine iPhone/Android home-screen install tests |
| Native | Expo/Xcode/Android build and actual app launch/navigation/keyboard/media shell evidence |
| Performance | Measured Web Vitals/bundle/animation traces and resource budget exceptions |
| Privacy/QA | Static safeguards, no live provider calls, no console warnings, feature parity |
| Product acceptance | Explicit accepted vs rejected visual/functional results, updated decision log |

Mark each separately. Native device tests cannot be declared passed by CI running only on Linux.

## 11. Architecture decision gates
- ADR-001 (provisional): Next.js web and Expo RN native; final selection after building/installing a simple shared token+domain+navigation spike.
- ADR-002 (agreed): One shared product and branded mobile composition, subtle platform-specific interactions.
- ADR-003 (agreed): Complete mock isolated from real services.
- ADR-004 (agreed): Food definition/log/Auto-Log schedule are separate semantic entities.
- ADR-005 (agreed): Date Today + Insights replaces redundant History primary route; preserve daily adjustment.
- ADR-006 (agreed): User values modern UI **and** clean, optimized maintainable architecture.
- ADR-007 (proposed): IndexedDB browser storage + AsyncStorage/SQLite native adapter; prove storage migration prior to locking.
- ADR-008 (proposed): Published GitHub source drives Vercel builds after explicit link; no manual preview drift.

Review/record deviations in 07_DECISIONS_AND_GATES.md. Design quality is not conferred by passing typechecks.
