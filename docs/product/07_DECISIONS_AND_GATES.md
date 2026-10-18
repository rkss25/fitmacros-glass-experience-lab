# 07 — Decision and evidence register
Status: Initial planning log, 2026-10-18. The decisions below reflect explicit user direction and the read-only source audit.

| ID | Status | Decision and reason |
| --- | --- | --- |
| D001 | LOCKED | New isolated GitHub/Vercel experience lab; production fitmacros read-only. |
| D002 | LOCKED | Minimal, Fluid & Premium: clean layout, meaningful color, microinteraction excellence, glass selective, visually coherent mobile web/iOS/Android. |
| D003 | LOCKED | Public website need not be glass-heavy; full-featured immersive public site + auth + app, not disconnected mock pages. |
| D004 | LOCKED | First-class Light/Dark/System theme and semantic nutrition charts. |
| D005 | LOCKED | Food definitions are one base serving and have no meal category; category/consumed servings belong to food-log events. |
| D006 | LOCKED | Four equally prominent assisted methods Photo/Barcode/Voice/Text; dedicated capture, shared fully editable review, optional real photo for any method, opt-in AI refinement. |
| D007 | LOCKED | Simulator, Auto-Log, Adjustment, Manage Meals get independent screens. |
| D008 | APPROVED PROPOSAL | Today date-navigation + Insights historical analysis replaces redundant History primary destination; all unique daily-history and override functions preserved. |
| D009 | LOCKED | Real production functions not removed; mock implementations transparent about absence of providers; all screens meaningful. |
| D010 | LOCKED | Shared components first, responsibility-based architecture, optimal maintainability/performance, evidence-based QA. |
| D011 | LOCKED | User accepted five-screen AI capture style study as quality direction, not literal immutable screen/layout artwork. |
| D012 | SOURCE/CI VERIFIED; NATIVE RUNTIME PENDING | Next.js web static pilot and Expo SDK 57 React Native shell consume the same domain and theme packages; Next build + native TypeScript check passed. Real native boot and Vercel browser smoke remain open. |
| D013 | PROPOSED / PHASE 0 SPIKE | IndexedDB browser mock ledger + native persistence adapter; schema/versioning tests. |
| D014 | PROPOSED | Public website first after shared system and shell; early installable PWA in auth/onboarding phase; native builds follow completion and user MacBook setup. |

## Gate policy
- Research/source inspection evidence is not functional implementation evidence.
- Unit-test pass is not browser visual approval.
- Vercel READY is not proof every route and interaction works.
- Browser PWA install is not native iOS/Android app installation.
- Generated mockup acceptance is not implementation/render validation.
- A phase may be accepted for sequencing with independent missing evidence openly recorded.
- Rejected visual styles are never silently promoted into approved patterns.

## Unresolved acceptance/detail questions for Phase 0 source reconciliation
1. Precisely map production daily adjustment deltas/target overrides into new independent Adjustment workspace.
2. Clarify backward compatibility for production template defaultServings/category when decoupling definitions/logs (lab mapping only).
3. Determine genuine supported premium/entitlement/ads/quota states and avoid showing invented prices.
4. Verify applicability of password recovery: production uses email-link sign-in and external providers, not necessarily password auth.
5. Define demo chart "Brain" claims and which deterministic examples are labeled **illustrative** vs local-computed.
6. Confirm Expo/web stack build, safe Vercel repo link, and camera/media permissions on actual devices.
7. Recheck public source article/methodology content license/provenance before copying.

## Next mandatory action
Complete Phase 0 technical spike and source reconciliation before undertaking Phase 1 implementation. Update this file with verified results and avoid rewriting previous locked decisions without explicit user instruction.

## Phase 0 actual implementation checkpoint

Source commit `550e3f01a1fdaa7ded524e1bf66775896e2e72c0`. GitHub Actions succeeded; Git-sourced Vercel preview `dpl_EiqYivg91pLyc8WYewLFRR7J9Dmw` reports READY. Pilot is not the finished design; no production release. Remaining source reconciliations and device evidence remain open. The currently pinned phase-0 source SHA should be advanced to latest lab main after documentation updates.

## D015 — Phase 1 visual rejection and corrective direction (2026-10-18)

**LOCKED DIRECTION, NOT VISUAL ACCEPTANCE.** Replace the generic navy slate dashboard, repeated instructions, cramped center column and native carousel scrollbar with the warm/charcoal adaptive experience. Default Forest accent can be customized; consistent calories/P/C/F remain independent semantic metrics. Every daily Food log row must display all four from its stored snapshot, through reusable primitives shared with Food/Quick Log. Screen screenshots and actual iPhone verification are separate acceptance gates; source CI success never authorizes Phase 2 progression.
