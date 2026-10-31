# Glass Lab — Durable Current Decisions

**31 October corrective decision supersession:** The table's iOS NativeTabs, SF icon/accessory and SwiftUI period entries describe **source currently shipped, not visual approval**. The user expressly rejected the geometry/icon/control redesign while accepting the new system Liquid Glass optical quality. Batch 1 is limited to shared interaction feedback lifecycle and native glass-action growth/recovery; restoring navigation and period structure requires separately scoped Batches 2/3. No silent compromise to Apple optics or approved layout is authorized. See `docs/NATIVE_GLASS_CORRECTIVE_BATCH1_2026-10-31.md`.


**Status:** Current decision register, updated 30 October 2026. New explicit user approvals override this register. Historical full register is preserved at `docs/archive/DECISIONS_THROUGH_2026-10-24.md`; it is not active execution authority. Verify live `main` and `docs/ACTIVE_ENGINEERING_CONTRACT.md`.

| Decision | Current rule | Evidence / supersession |
| --- | --- | --- |
| Repository/release | `rkss25/fitmacros-glass-experience-lab`; Workflow A direct GitHub guarded `main` is default; Workflow B only by explicit user selection; no branch/PR/force push | Upstream workflow skills unchanged; active constitution |
| Cost | GitHub Actions intentionally absent; no new workflows | Governance and quality gates |
| UI decisions | User selects **1–3** visual/functional issues, agent discusses understanding/proposal, user approves, then implementation | 30 October approval-first continuation |
| Cross-platform parity | Same visual/semantic content and canonical roles across iOS, Android, desktop/mobile web, PWA; allow **justified** platform-adaptive layout and genuine native Liquid Glass | `SHARED_UI_EXPERIENCE_CONTRACT.md` |
| Typography | Purpose-specific reading/form/widget/log/chart roles; no blanket global font enlargement; compact widgets stay compact | Approved rollback and 30 October parity |
| Selection | iOS uses real OS-native bottom tab glass selection and a system segmented metric period control, not a custom animated refraction layer. The activated bottom tab icon/label uses accent; period selection remains neutral. Other platforms keep shared pale-silver selection and original navigation. | 31 October authorized direct native migration; iPhone review pending |
| Native iOS tab/Plus layout | Four real native tab destinations in `app/(main)/_layout.ios.tsx`; the independent Plus is in `NativeTabs.BottomAccessory` and opens the existing logger. UIKit controls tab/selector geometry, including regular accessory above bar, which is a disclosed platform difference. No fifth or fake Search tab. | 31 October direct native implementation; actual iOS placement pending acceptance |
| Native period and actions | Weekly/Monthly/Yearly use `@expo/ui` system segmented control on iOS (known Expo limitation: exact Liquid Glass optics may differ from native tab bar); genuine interactive glass action response is retained with small 3–4% growth. | 31 October; native appearance pending |
| List geometry | Widget Manager uses one rounded outer card, **straight internal row separators**, and separately rounded 12pt temporary moving-row fill | 30 October user corrective approval |
| Compact chart/widget | Role-specific tokens, widget dimensions 174/180, daily 112; chart labels 11–12; charts may adapt density by context but share data semantics | 30 October parity batch 2 |
| Date labels | Consistent `en-US` metric selection date; UTC-safe calendar-day interpretation; no arbitrary environment-order drift | 30 October parity batch 3 |
| Simulator PDF | Same canonical A4 report from web and native source; web print, native generated PDF + save/share (native runtime pending) | 30 October approved source implementation |
| Data/simulation | No chart math/aggregation/projection alteration by visual work; preserve local demo identity and known/null nutrient semantics | Domain/product contracts |
| Modal/header | Preserve existing FloatingModal, FixedModal, native camera, shrinking primary header and fixed modal glass row; scope ownership matters | Current source and UI contract |
| Visual acceptance | Source checks, npm tests, browser renders, native device, Vercel and user approval are **distinct gates** | Quality gates |

**Next discussion**: improve charts visually in small approved batches; no predefined chart style, new calculation path, or blanket redesign approved.

Historical decision history remains accessible in Git and `docs/archive/ENGINEERING_DECISION_CHRONOLOGY_2026-10-30.md`. Only current user instructions authorize implementation.
