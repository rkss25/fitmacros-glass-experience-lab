# Glass Lab — Durable Current Decisions

**31 October final source corrective (Batches 1–3):** Restores user-approved bottom capsule/Plus geometry and period control while keeping true iOS GlassView material. UIKit's private system UITabBar transition is not promised as identical. Real iPhone optical and crash QA remain pending. See `docs/NATIVE_GLASS_CORRECTIVE_BATCH2_3_2026-10-31.md`.


**Status:** Current decision register, updated 30 October 2026. New explicit user approvals override this register. Historical full register is preserved at `docs/archive/DECISIONS_THROUGH_2026-10-24.md`; it is not active execution authority. Verify live `main` and `docs/ACTIVE_ENGINEERING_CONTRACT.md`.

| Decision | Current rule | Evidence / supersession |
| --- | --- | --- |
| Repository/release | `rkss25/fitmacros-glass-experience-lab`; Workflow A direct GitHub guarded `main` is default; Workflow B only by explicit user selection; no branch/PR/force push | Upstream workflow skills unchanged; active constitution |
| Cost | GitHub Actions intentionally absent; no new workflows | Governance and quality gates |
| UI decisions | User selects **1–3** visual/functional issues, agent discusses understanding/proposal, user approves, then implementation | 30 October approval-first continuation |
| Cross-platform parity | Same visual/semantic content and canonical roles across iOS, Android, desktop/mobile web, PWA; allow **justified** platform-adaptive layout and genuine native Liquid Glass | `SHARED_UI_EXPERIENCE_CONTRACT.md` |
| Typography | Purpose-specific reading/form/widget/log/chart roles; no blanket global font enlargement; compact widgets stay compact | Approved rollback and 30 October parity |
| Selection | Real iOS GlassView refraction under selected main destination/compact neutral period; movement by one iOS-only owner with no lens stretch. Only active bottom icon/label uses accent. Non-iOS fallback remains unchanged. | 31 October corrective Batches 2/3; iPhone optics pending |
| Native iOS tab/Plus layout | Main Slot + shared Shell 65pt capsule/62pt controls, 9pt gap, 12pt gutters, four Lucide destinations and separate 62pt accent Plus. No mounted NativeTabs accessory or fifth tab. | 31 October corrective Batches 2/3; native QA pending |
| Native period and actions | 44pt neutral period tabs use the one iOS GlassView selection owner; metric math/date untouched. Native glass actions keep 3–4% growth and feedback recovery. | 31 October corrective Batches 1–3; motion acceptance pending |
| List geometry | Widget Manager uses one rounded outer card, **straight internal row separators**, and separately rounded 12pt temporary moving-row fill | 30 October user corrective approval |
| Compact chart/widget | Role-specific tokens, widget dimensions 174/180, daily 112; chart labels 11–12; charts may adapt density by context but share data semantics | 30 October parity batch 2 |
| Date labels | Consistent `en-US` metric selection date; UTC-safe calendar-day interpretation; no arbitrary environment-order drift | 30 October parity batch 3 |
| Simulator PDF | Same canonical A4 report from web and native source; web print, native generated PDF + save/share (native runtime pending) | 30 October approved source implementation |
| Data/simulation | No chart math/aggregation/projection alteration by visual work; preserve local demo identity and known/null nutrient semantics | Domain/product contracts |
| Modal/header | Preserve existing FloatingModal, FixedModal, native camera, shrinking primary header and fixed modal glass row; scope ownership matters | Current source and UI contract |
| Visual acceptance | Source checks, npm tests, browser renders, native device, Vercel and user approval are **distinct gates** | Quality gates |

**Next discussion**: improve charts visually in small approved batches; no predefined chart style, new calculation path, or blanket redesign approved.

Historical decision history remains accessible in Git and `docs/archive/ENGINEERING_DECISION_CHRONOLOGY_2026-10-30.md`. Only current user instructions authorize implementation.
