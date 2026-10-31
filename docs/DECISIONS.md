# Glass Lab — Durable Current Decisions

**Status:** Current decision register, updated 30 October 2026. New explicit user approvals override this register. Historical full register is preserved at `docs/archive/DECISIONS_THROUGH_2026-10-24.md`; it is not active execution authority. Verify live `main` and `docs/ACTIVE_ENGINEERING_CONTRACT.md`.

| Decision | Current rule | Evidence / supersession |
| --- | --- | --- |
| Repository/release | `rkss25/fitmacros-glass-experience-lab`; Workflow A direct GitHub guarded `main` is default; Workflow B only by explicit user selection; no branch/PR/force push | Upstream workflow skills unchanged; active constitution |
| Cost | GitHub Actions intentionally absent; no new workflows | Governance and quality gates |
| UI decisions | User selects **1–3** visual/functional issues, agent discusses understanding/proposal, user approves, then implementation | 30 October approval-first continuation |
| Cross-platform parity | Same visual/semantic content and canonical roles across iOS, Android, desktop/mobile web, PWA; allow **justified** platform-adaptive layout and genuine native Liquid Glass | `SHARED_UI_EXPERIENCE_CONTRACT.md` |
| Typography | Purpose-specific reading/form/widget/log/chart roles; no blanket global font enlargement; compact widgets stay compact | Approved rollback and 30 October parity |
| Selection | Shared pale-silver neutral selection and opt-in tap feedback; iOS bottom selector becomes horizontally elongated clear, silver-tinted refractive lens only during interaction; period tabs stay neutral, active bottom destination accent, Food Logs calendar green exception | Latest accepted scope; native optical retest pending |
| iOS native-tab direction | Prior custom selector attempts failed user iPhone checks; native Expo Router system tabs are now the isolated first test for naturally pill-shaped glass on both tap and hold. Live four tabs and separate Plus remain unchanged pending device proof and integration approval | 31 October explicit native-first evaluation; pilot only |
| iOS optical selection | Retain three states (58pt rest, 58pt quick-tap +16% width, ~72pt tall hold/scrub) and watery springs; place glass **under** glyphs; continuously crossfade silver underlay; accent follows lens position and route commit waits for spring completion. Never teleport on drag start or snap back while router state catches up. Period tabs keep existing motion and layering | 30 October user iPhone video corrective; native acceptance pending |
| iOS bottom nav | Restore 65pt capsule / 62pt tabs / 62pt Plus, 9pt gap and 12pt horizontal gutters; place assembly 4pt lower than preceding build with `max(insets.bottom-10,10)` | Newest 30 October user device feedback supersedes smaller 58/54/58 geometry; native retest pending |
| List geometry | Widget Manager uses one rounded outer card, **straight internal row separators**, and separately rounded 12pt temporary moving-row fill | 30 October user corrective approval |
| Compact chart/widget | Role-specific tokens, widget dimensions 174/180, daily 112; chart labels 11–12; charts may adapt density by context but share data semantics | 30 October parity batch 2 |
| Date labels | Consistent `en-US` metric selection date; UTC-safe calendar-day interpretation; no arbitrary environment-order drift | 30 October parity batch 3 |
| Simulator PDF | Same canonical A4 report from web and native source; web print, native generated PDF + save/share (native runtime pending) | 30 October approved source implementation |
| Data/simulation | No chart math/aggregation/projection alteration by visual work; preserve local demo identity and known/null nutrient semantics | Domain/product contracts |
| Modal/header | Preserve existing FloatingModal, FixedModal, native camera, shrinking primary header and fixed modal glass row; scope ownership matters | Current source and UI contract |
| Visual acceptance | Source checks, npm tests, browser renders, native device, Vercel and user approval are **distinct gates** | Quality gates |

**Next discussion**: improve charts visually in small approved batches; no predefined chart style, new calculation path, or blanket redesign approved.

Historical decision history remains accessible in Git and `docs/archive/ENGINEERING_DECISION_CHRONOLOGY_2026-10-30.md`. Only current user instructions authorize implementation.
