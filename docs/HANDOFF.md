# Glass Lab — Current Session Entry and Handoff

**31 October 2026 — active corrective recovery, Batch 1 only:** User approved shared matte-card feedback restoration and subtle iOS glass-action growth/recovery, with native crash investigation read-only. Implemented in source via `useMattePress`, `usePressPop`, `MetricTile`, `MatteAction`, `GlassSurface`, `LiquidPlusAction.ios`, and persistent header control in `Shell`. The user **has not approved** the current iOS `NativeTabs` geometry, SF icon substitutions, stacked Plus or SwiftUI segmented period design. They are defects reserved for separately approved Batch 2/3; do not undo Apple's approved glass optics. No bottom-navigation/period-tab code was changed in Batch 1. iOS build, device crash fix, native motion and user visual review require independent evidence. See `docs/NATIVE_GLASS_CORRECTIVE_BATCH1_2026-10-31.md`.


**31 October 2026 production navigation change:** iOS four main routes moved under `app/(main)` with native SDK 57 `NativeTabs`; separate Plus lives in `NativeTabs.BottomAccessory` and still opens logging. On iPhone verify actual optical pill on tap/hold, regular-vs-inline Plus placement, route lifecycle, period SwiftUI segmented control, 3–4% glass-action growth, dark/Reduce Motion/Transparency/VoiceOver. Two obsolete pilot pages removed. Web/PWA/Android custom navigation stays. Native executable build/device evidence **NOT TESTED**; do not equate source checks with a verified installation. See `docs/NATIVE_SYSTEM_NAVIGATION_INTEGRATION_2026-10-31.md`.

**Updated 30 October 2026.** This is a continuity index, never an implementation order or a substitute for live GitHub verification.

## Start here
**Next iOS verification:** In Pages, open **Native System Tabs Pilot** (an isolated SDK 57 system-native four-tab lens experiment). Check that **both** quick tap and tap-and-hold form a horizontal pill; check move/release and contrast. Do not confuse it with the earlier custom `native-glass-pilot`. Live bottom nav/Plus were deliberately not replaced, because native bar width and separate Plus geometry need a verified integration path. Native build and iPhone evidence remain NOT TESTED. See `docs/NATIVE_SYSTEM_TABS_PILOT_2026-10-31.md`.
1. Verify live `rkss25/fitmacros-glass-experience-lab` `main` HEAD/tree (last previously published product source checkpoint `3a442b144fa736bc1cabef51b285a4ed5d735e01`; later governance commits may supersede it).
2. Read `AGENTS.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`, `docs/CURRENT_STATE.md`, and the selected Workflow A/B prerequisite skills.
3. Check the latest **iOS bottom-nav width/position and Widget Manager divider/highlight corrective** against user device evidence before claiming visual acceptance. Chart exploration is a separate approval-first topic and should resume only when requested.
4. Inspect live chart owners and equivalent consumers (examples: `TrendChart`, `ProjectionPathChart`, `MetricTile`, `chartAxis`, metric/Insights/Simulator routes) only after the user chooses issues. Preserve data and calculations.
5. On approval follow the **existing** selected workflow: A (default) builds detached Git tree/commit and one guarded non-force update of `main`; B only if user expressly chooses it. Do not create PRs/branches, switch workflow, add CI or touch `fitmacros-prod`.

## Protected recent decisions
- Native Liquid Glass optical animation remains iOS-only: silver flat selection at rest, glass while interacting, flat when settled; no permanent oversized blob. Period tabs use neutral selected text; bottom active destination uses accent.
- Widget Manager dividers/highlight remain protected. Latest iOS design requires the previous **65pt capsule / 62pt tabs / 62pt Plus, 9pt gap, 12pt side gutters**, and already accepted `max(insets.bottom-10,10)` placement. The native bottom selector is **58pt at rest**, quick-tap **widens 1.16x without height growth**, and hold/scrub **widens 1.16x plus grows to ~72pt**, all with smoothly settled watery springs. Native clear glass, lighter silver, icon sizes, one highlighted accent destination, existing Plus gesture, iOS period tabs and other platform layouts stay protected. This supersedes previous 42pt resting and single-engaged grow behavior.
- Cross-platform UX semantics should match; justify and document every touched platform-specific visual fork.
- PDF adapter source added in previous commit `3a442b1`, but new Expo Print/Sharing modules still need local native installation, CocoaPods preparation, rebuild and device testing.
- No changes to underlying domain data, nutrition, log persistence or Simulator projection algorithms from UI refinement.

## Pending acceptance / evidence
Latest iOS/Android, web/PWA visual parity, Liquid Glass selector, FixedModal, Copy/Move and native PDF sharing have outstanding runtime/device/user evidence. Desktop/browser runtime tests were not established for all recent batches. GitHub Actions are deliberately disabled. Static contract PASS never implies user visual approval.

After any delivered change, update `docs/CURRENT_STATE.md`, `docs/DECISIONS.md` and this handoff only when their **current** information changes; do not append stale release narratives as competing instructions. Older source history is preserved under `docs/archive/` and Git.

**Next session response:** prioritize a fresh iPhone video comparing **rest / quick tap / long hold / scrub / release**, including watery settling and accidental double-navigation checks, before claiming visual acceptance. Check light/dark and Reduce Motion/Transparency. Return to chart exploration only when the user requests it.

## Latest iOS selector corrective (30 October 2026)

User device recording supersedes the previous lens-over-icons approach. The next checkpoint should render native glass below crisp tab icons/labels, keep a crossfading pale-silver underlay mounted, move selected accent with the lens's nearest position, defer `router.replace` until the spring reaches the destination, and avoid teleporting the lens on drag initiation. Previously accepted 58pt resting / 58pt high quick tap / ~72pt hold and 65/62/62pt nav/Plus geometry are unchanged. Verify fresh actual-device tap, fast repeated tap, hold, scrub, cancellation, Reduce Motion/Transparency and VoiceOver before claiming visual acceptance. Native device verification has NOT been performed in this delivery.

**Build integrity follow-up (31 October):** The four GitHub deployments preceding the lint hotfix all failed during lint (not typecheck, not a Vercel outage). Corrective scope: retired selector's React effect/ref violations and Expo UI period import warnings, plus regression test. Confirm the latest GitHub SHA and Vercel deployment READY before treating the native navigation integration as validated. Native iPhone verification still separate.
