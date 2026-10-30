# Glass Lab — Current Session Entry and Handoff

**Updated 30 October 2026.** This is a continuity index, never an implementation order or a substitute for live GitHub verification.

## Start here
1. Verify live `rkss25/fitmacros-glass-experience-lab` `main` HEAD/tree (last previously published product source checkpoint `3a442b144fa736bc1cabef51b285a4ed5d735e01`; later governance commits may supersede it).
2. Read `AGENTS.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`, `docs/CURRENT_STATE.md`, and the selected Workflow A/B prerequisite skills.
3. Check the latest **iOS bottom-nav width/position and Widget Manager divider/highlight corrective** against user device evidence before claiming visual acceptance. Chart exploration is a separate approval-first topic and should resume only when requested.
4. Inspect live chart owners and equivalent consumers (examples: `TrendChart`, `ProjectionPathChart`, `MetricTile`, `chartAxis`, metric/Insights/Simulator routes) only after the user chooses issues. Preserve data and calculations.
5. On approval follow the **existing** selected workflow: A (default) builds detached Git tree/commit and one guarded non-force update of `main`; B only if user expressly chooses it. Do not create PRs/branches, switch workflow, add CI or touch `fitmacros-prod`.

## Protected recent decisions
- Native Liquid Glass optical animation remains iOS-only: silver flat selection at rest, glass while interacting, flat when settled; no permanent oversized blob. Period tabs use neutral selected text; bottom active destination uses accent.
- Widget Manager straight dividers and separate 12pt rounded reorder fill remain protected. Latest iOS screenshot feedback **rejected** the smaller 58/54/58 nav and oval selector. Restore the previously approved **65pt capsule / 62pt tabs / 62pt Plus, 9pt gap and 12pt side gutters**, lower as a whole with `max(insets.bottom-10,10)`. The bottom indicator stays a 42pt pale-silver pill at rest; its *actual frame* grows to a taller, horizontally elongated clear/silver native lens with circular pill ends and natural edge refraction. Keep only the highlighted destination accent; period tabs, Plus gesture, shared silver feedback and other platforms remain unchanged.
- Cross-platform UX semantics should match; justify and document every touched platform-specific visual fork.
- PDF adapter source added in previous commit `3a442b1`, but new Expo Print/Sharing modules still need local native installation, CocoaPods preparation, rebuild and device testing.
- No changes to underlying domain data, nutrition, log persistence or Simulator projection algorithms from UI refinement.

## Pending acceptance / evidence
Latest iOS/Android, web/PWA visual parity, Liquid Glass selector, FixedModal, Copy/Move and native PDF sharing have outstanding runtime/device/user evidence. Desktop/browser runtime tests were not established for all recent batches. GitHub Actions are deliberately disabled. Static contract PASS never implies user visual approval.

After any delivered change, update `docs/CURRENT_STATE.md`, `docs/DECISIONS.md` and this handoff only when their **current** information changes; do not append stale release narratives as competing instructions. Older source history is preserved under `docs/archive/` and Git.

**Next session response:** prioritize a fresh iOS device screenshot/video of restored full-size nav, lower placement, circular-ended refractive lens (including quick taps, press/hold, scrub and release), then confirm light/dark matte feedback and other-platform parity. Do not claim native acceptance from source checks. Resume charts only at user request.
