# FitMacros Experience Lab — engineering constitution

## Mission
Build a fully navigable, beautiful **Minimal, Fluid & Premium** FitMacros demonstration, with consistent light/dark themes, expressive semantic colors, premium motion, and adaptive desktop/mobile/PWA/iOS/Android behavior. This is product reimagination, NOT a restyle of existing screen layouts.

## Hard safety boundary
- `rkss25/fitmacros-prod` is **read-only reference material**. Never commit, deploy, or modify production fitmacros, its Firebase, authentication, billing, secrets, or user data.
- This separate laboratory uses local, deterministic sample data only. AI recognition, billing, camera, barcode, voice and network-facing behaviors must never pretend to be connected to providers when they are mocked.
- The design illustration is direction/reference, not permission to copy its mock content or to certify device runtime.

## Working order — mandatory
1. Inspect live existing FitMacros source and its modernization preview; inventory actual features, flows, and data semantics. Preserve every feature even when its location changes.
2. Read `docs/product/01_SOURCE_AUDIT.md` through `docs/product/07_DECISIONS_AND_GATES.md` as needed: PRD, detailed inventory, UX spec, technical architecture and phase plan are canonical. The earlier `EXPERIENCE_ARCHITECTURE.md` and `FEATURE_PARITY.md` are summaries only. Read the relevant `.agents/skills/*/SKILL.md`.
3. Name the **canonical responsibility owner** and consumers before writing a component, utility, store, view-model, or platform capability.
4. Build shared foundations → shared skeletons → feature view-models → screens → platform adapters. Never duplicate nearly identical screens to style web/iOS/Android.
5. Validate domain behavior and functional flows independently from appearance. Capture actual browser/device evidence. Do not describe source checks as iOS/Android or PWA installation evidence.
6. Before delivery, check feature parity, keyboard/touch accessibility, light/dark, reduced motion, responsive geometry, contrast, no console noise, and security/isolation.
7. Record meaningful decisions, rejected approaches, results, pending evidence and next steps. Update impacted docs and tests with code.

## Product rules
- Food definition: exactly **one base serving** with identity, description/details, optional real photo, and per-serving nutrition. **No meal category** and no logged servings.
- Food log: references food identity/snapshot, has its own date/time, Breakfast/Lunch/Dinner/Snack category, positive servings, and derived nutrition; editing a log does not silently update the library food.
- Auto-Log is a separate schedule referencing a food, supporting multiple independently timed/category/quantity occurrences; it is not the food definition.
- Four prominent AI-assisted routes: photo, barcode, voice and text. Each has distinct capture and the same editable review composer. AI results require user verification; attaching a photo is always optional, and never automatically overwrites nutrition. Real provider inference is absent in lab.
- Food creation is under Food; **Quick Log is not a synonym for Create Food**.
- **Today** is date navigable and owns daily records; **Insights** owns trends and history aggregation; **Adjustment, Simulator, Auto-Log and Manage Meals** each have dedicated screens. Never remove unique historical editing capabilities.
- Simulator scenarios never overwrite real profile or targets; print/PDF uses the same model outputs as onscreen.
- Dashboard and Insights must derive from the same mutable mock ledger; no disconnected static chart fixture posing as live data.

## UX and visual quality
- Minimal in layout; rich in *meaningful* color; fluid in motion; premium in execution.
- Strong hierarchy, roomy whitespace, typography, original visual identity, polished imagery, calm surfaces; selective glass only where helpful (especially floating/navigation elements).
- Light, dark and system themes must each be designed, not mechanically inverted.
- Calories, protein, carbs, fat and other semantic metrics remain meaningfully distinguishable across modes, with labels and accessible non-color encodings.
- Shared mobile information architecture across PWA/iOS/Android; platform-specific interaction polish is allowed without radically different screens. Desktop/tablet layouts adapt intelligently.
- Prefer measured spring-like microinteractions and coherent transitions; respect reduced-motion preferences. Never use motion to conceal sluggish behavior.
- The public marketing website can be more expressive and need not use glass everywhere.
- A prototype means an interactive full product journey, not a gallery of inert screens or a two-page proof.

## Engineering guardrails
- Favor type-safe feature contracts, pure domain functions, semantic design tokens, composable UI primitives, one state owner per responsibility, small cohesive modules, and central navigation.
- Avoid copy/paste screen forks, hardcoded business totals, magic values, needless abstraction, premature optimization, needless dependencies, and hidden side effects.
- Favor route-level lazy loading, bounded lists, stable rendering, cached derived computations, optimized image sizing, and performance budgets verified with measurements.
- Use real buttons, labels, semantic inputs, focus management, safe areas, touch targets, and transparent errors/loading/empty states.
- Every state mutation must be traceable and testable. No frontend mock data writes to production services.
- Keep `AGENTS.md` concise; task-specific guidance lives in skills.

## Phase delivery gate
- Before any feature UI implementation, reconcile requirements/inventory against the **pinned real production reference** and the newest lab main, identify the exact milestone in `docs/product/06_IMPLEMENTATION_MASTER_PLAN.md`, and state canonical code ownership.
- Phase 0 audit/PRD/UX/technical/master-plan documents have been authored. The integration spike and tooling/builder verification remain **pending**; do not mark Phase 0 completely validated until they are executed.
- Update inventory statuses by evidence class. Do not declare PWA/native installed merely from a web build. Keep separate GitHub and Vercel lab in sync only via a verified linked build workflow.
- Task-focused guidance: `.agents/skills/product-audit/SKILL.md`, `.agents/skills/adaptive-platform/SKILL.md`, `.agents/skills/phase-delivery/SKILL.md`, `.agents/skills/capture-review/SKILL.md` in addition to domain/visual/QA.
