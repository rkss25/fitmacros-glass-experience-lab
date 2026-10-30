# Historical snapshot — docs/DECISIONS.md

**ARCHIVED / NOT ACTIVE:** Exact former content at `3a442b144fa736bc1cabef51b285a4ed5d735e01`. Preserve previous chronological claims as evidence only. Current rules: `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`; current status: `docs/CURRENT_STATE.md`.

---

# Historical Background — not an active instruction override

**STATUS:** Archived explanatory history and implementation evidence. The current user's instruction and [Active Engineering Constitution](ACTIVE_ENGINEERING_CONTRACT.md) govern all workflow and source authorization; the current UI/material authority is [Interaction and Theme Consistency](GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md). Older statements describing something as LATEST/ACTIVE or discussion-only are superseded. Never execute an old authorization or infer user visual acceptance from historical text. Preserve factual architecture/domain constraints where still consistent.

---

# Durable decisions — 20 October 2026

**LATEST BINDING MODAL DECISION — `TWO_MODAL_TYPES_PLUS_CAMERA`, 22 October 2026:** [Canonical modal contract](MODAL_PRESENTATION_CONTRACT_2026-10-22.md) and [detailed plan](MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md). **LOCKED:** FloatingModal for brief tasks (center unless menu anchored and intelligently flipped, frosted glass/rim, no X, outside/action/downward-drag dismiss); FixedModal for sustained tasks (bottom-attached full width ~90% height, top-left X, top-right solid green white Check, protect drafts); FullscreenCamera sole exception. Prior four-way OverlaySheet geometry, X on confirmation, floating Widget Manager, and one-style-for-everything are superseded. Preserve six outstanding top blur/date/confirm/menu/Insights/rim corrections. **Implementation PENDING; no UI source changed in this documentation update.**

**LATEST BINDING USER DECISION (22 October 2026) — `NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT`:** [Native iOS First: Material and Motion](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md). Apple-native Liquid Glass and its interaction/motion are the design source of truth; web/PWA/Android get faithful fallback renderers. Use glass selectively for functional floating controls and frosted compact popups, with calm solid cards, virtually no shadow, no concentric outlines or glowy selected labels. Remove the distinct bottom blur-fade next UI correction; retain/recalibrate gradual top fade. Neutral silver-gray moving nav selection with crisp green text/icon. **WORKFLOW_A_STRICT_DIRECT_MAIN stays active, Workflow B opt-in only. No running UI has been changed or user-accepted by this documentation decision.** Older contradictory material and bottom-fade decisions below are historical, superseded.

## Current objective supersession
**User approved 20 October 2026:** Lab development is **UI/UX-first implementation of a genuinely functional cross-platform application using local sample data**, not mockup screens and not yet a production-integrated service. This redirects priority, **not** the engineering architecture, eight agents, 17 skills or seven canonical product specifications. The prior Phase 0 foundation is retained.

| Decision | Authority | Status |
| --- | --- | --- |
| Phase 0 build multi-agent harness only in Lab main | user 20 October handoff | COMPLETED; foundation commit `3485c32ee65f1c9ebdc0e7029fb049a0d5e8320f` |
| Real, polished UI/UX is active product goal; not static facades | user follow-up 20 October | LOCKED ACTIVE PRIORITY |
| All interactions and app state real, external services simulated | user follow-up 20 October | LOCKED ACTIVE IMPLEMENTATION MODE |
| Sample data locally persistent across restarts (edits, profiles, logs, widgets) | user follow-up 20 October | LOCKED ACTIVE IMPLEMENTATION MODE |
| Demo account skips repeated onboarding; full onboarding still testable; reset/restart controls | user follow-up 20 October | APPROVED IMPLEMENTATION APPROACH |
| Insights widgets are functioning: add, reorder, remove, configure and persist | user example 20 October | LOCKED FEATURE EXPECTATION; NOT IMPLEMENTED |
| Small in-app curated authentic USDA dataset, with verified real barcode values | user follow-up 20 October | REQUIRED; NOT IMPLEMENTED |
| Advanced caching/sync and live Firebase integration deferred | user follow-up 20 October | DEFERRED, not deleted from architecture |
| Seven canonical product specifications retained | Lab original docs | PRESERVED |
| Earlier design-only AGENTS/README execution prohibitions | superseded by current user authorization | REWRITTEN |
| Single Expo + React Native app, feature-first TypeScript | user technical default | ARCHITECTURE SELECTED; compatibility NOT TESTED |
| Quiet premium content-first HIG-informed UI / adaptive by platform / no background imagery | user 20 October | LOCKED DIRECTION; render QA REQUIRED |
| Logic reuse from prod, no visual reuse | Lab product reuse policy | LOCKED |
| 37 exact nutrients, target history, future cloud Free+Premium, food/AI boundary, five Health measurements | seven product specs | LOCKED FOR FUTURE LIVE SERVICES |
| Claude adapters generated from one canonical role/skill registry | Phase 0 implementation decision | CONFIG VERIFIED; runtime launch NOT TESTED |
| Direct main, preflight, independent QA, exact Vercel SHA verification | user handoff | ENGINEERING POLICY; project-scoped access blocked |
| Production Firebase/ads/billing/user data | separate authorization needed | OUT OF SCOPE |

**Important:** Local persistence for functional demo user data does not mean implementing advanced caching, personalized cloud synchronization, Firestore migrations or production offline replay. Product specs continue to determine actual production behavior once integration is separately authorized.

Past instructions demanding user approval for every normal design detail are retired. UX quality is release-blocking even if automated engineering tests pass.

## User-confirmed workflow choice — 20 October 2026

Keep **both** proven workflows. **A — ChatGPT Direct GitHub: ACTIVE** for current Lab implementation; **B — Codex Local GitHub-Connected Repo: AVAILABLE** especially for native apps, device testing and difficult bugs where Codex helps. Intentional selection and task-to-task switching; never silently switch mid-delivery. [Canonical procedures](DEVELOPMENT_WORKFLOWS.md). No change to 8 roles, 17 skills or product contracts; no application changes in this decision-only delivery.

## Superseding session decisions — 20 October 2026

The original table's “not implemented” statuses for the Expo app, functional widgets and substantial USDA library are **historical and superseded**. App source commit `8cd4ec69f4c6407fe8aa1285a8c4e3af53fc7214` implements real demo workflows and **12,682** genuine bundled USDA FNDDS/SR Legacy records with 37 nutrient slots. Functionality, desktop/mobile browser tests and Vercel deployment were verified; the user has **NOT approved the visual design**. The standalone deployment-verifier CI job failed because its Vercel Actions configuration is blank, although the deployment itself is READY at matching SHA. Native and PWA runtime still NOT TESTED.

**New instruction from user:** next development is screen-by-screen revision, **Food Log / Today diary first**. The user personally verifies aesthetics on a live Lab preview; passing tests never imply visual approval. Publish one complete, functionally tested screen iteration via **Workflow A** and gather user feedback before the next screen; **Workflow B** remains available for native/Codex or difficult debugging when selected. Learnings and latest handoff in [SESSION_LEARNINGS_2026-10-20.md](SESSION_LEARNINGS_2026-10-20.md) and [HANDOFF.md](HANDOFF.md). This decision is a documentation update; no application features are modified by it.

## 20 October 2026 — approved circular icon/navigation revision
The user reviewed deployed diary screenshot and rejected the dashboard-heavy style, then explicitly approved a **bounded first update** for icon/navigation craft. Use bright filled round nutrient badges with white Lucide outlines: Flame for kcal (#F04438), Ham for protein (#F28A36), Carrot for carbohydrates (#4DA3F5), Droplet for fats (#44B85A), Droplets for water (#38BDF8). Food rows, meal totals and search/library use the same compact five-metric composition. Four logged nutrient totals are distinct from missing/unknown.

Shared header layouts: Food Logs (Share, Notifications, Settings), Insights (Edit), Library (none), Simulator (none); focused Add Food closes via a circular control and hides bottom navigation. Floating capsule nav has Logs / Insights / unlabeled circular Plus / Library / Simulator with enlarged bold Lucide icons and close labels; selection indicator slides between destinations. Simulator route is an explicitly non-computational Lab placeholder to prevent inventing projections. Existing demo workflows and 12,682 USDA records remain unchanged. This is a visual review candidate, **NOT user approved** until actual live feedback.

**Other discussed but not implemented in this first update:** daily centered gesture carousel, compact independent daily metric widgets with shared details, full Nutrient Totals modal and percent modes, and tapping a food for the new all-nutrient detail modal separate from the existing functional serving editor. Do not imply they are done; prioritize after user verifies this pass. Native runtime/PWA installation remain NOT TESTED.

## Correction: scope and QA ownership, 20 October
The published 51be87f6 candidate was only a partial navigation/icon update even though full Food Logs and Insights UX had been authorized. Several unnecessary full CI/USDA/browser cycles lengthened delivery. Do not repeat. User explicitly owns manual functionality and visual validation; executor owns completed scope, clean source/repo and prompt direct Lab release. Updated docs DEVELOPMENT_WORKFLOWS.md and APPROVED_FOOD_LOG_INSIGHTS_SCOPE.md override previous narrow icon-only and one-small-screen delivery instructions.

## 20 October — approved complete redesigned Lab delivery candidate
Read docs/NEXT_DELIVERY_SCOPE_2026-10-20.md. User approved full cohesive Food Logs + Insights + logging modal, not an icons-only revision. Workflow A remains direct GitHub tree/candidate and one guarded nonforce push; no destructive changes. Preserve prod repo read-only. AI/provider, native camera/speech and photo estimation are not connected to this Lab: do not present them as functioning. User personally validates UI and behaviors after deployment, which is USER REVIEW PENDING until explicit approval. Green Vercel/build alone is not acceptance. Do a source/type/import hygiene pass before handoff. Keep true black/green palette, glass fallback, meal/Goal modal behavior and search/library nutrition integrity.

## 2026-10-24 FixedModal / Dark semantic refinement
See docs/FIXED_MODAL_ELEVATION_AND_DARK_SEMANTICS_2026-10-24.md for the active scoped material, dismissal and brighter semantic-color contract. User visual sign-off remains pending; prior dark-surface work is preserved.

## 2026-10-24 — Dark material hierarchy corrective checkpoint
See docs/DARK_MODAL_SURFACE_ROLLBACK_2026-10-24.md for the latest approved semantic FixedModal/card roles and exact color rollback; this supersedes earlier broad sheet illumination and bright semantic-color suggestions. Preserve dismissal recovery and all approved motion. User visual sign-off remains pending.

## 2026-10-24: Canonical interaction/theme consistency
The current source of truth is docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md. It supersedes conflicting previous guidance: one general accent green, dark neutral navigation selectors, shared pressed feedback, Dark matte-card dimming, no FixedModal top rim, neutral glass halo, direct share with final recovery, theme-aware inputs. Protect navigation motion, Light Mode and app scope. Visual sign-off remains pending.
