> **13 November correction to this historical note:** The claimed explicit authorization and settled acceptance of detached Plus were inaccurate. The user subsequently supplied iPhone screenshots showing the detached blue Plus physically overlapping Outlook and inconsistent native selected-state material. This architecture is **unaccepted**, and this document records a historical source experiment, not a locked latest requirement. The notification, calendar and secondary-header corrective work is recorded in [iPhone screenshot ledger](IPHONE_SCREENSHOT_COHERENCE_2026-11-13.md). Do not repeat the approval claim or treat its native geometry as passed.

# 13 November 2026 — Four destinations, detached Plus and Widget Manager feedback

## Authority and base
Explicit approval in the current conversation after the interrupted Glass Experience Lab session. Isolated repository `rkss25/fitmacros-glass-experience-lab`, pinned source base `cbdcec2c26efa3c3f757e02e4929d8f5ef769d75`. The latest user direction overrides earlier five-tab/center-Plus requirements. Workflow A: one guarded direct-main Git-object commit; no branches, PRs, force pushes or production changes.

## Shared owners and changes
1. **Widget Manager:** `src/ui/MatteAction.tsx` exports one `InsetPressHighlight` shared by contextual popup actions and Widget Manager. Add-available-metric rows use `insetPress`; active-metric reorder feedback uses the same inset shape while retaining its existing brief animation and list semantics. True section dividers and actual add/remove/up/down callbacks remain. No extra bordered/highlighter layer.
2. **Fallback navigation:** `src/ui/Shell.tsx` defines only Logs / Insights / Library / Outlook as main destinations. A separate `LiquidPlusAction` appears alongside the four-route capsule and invokes the existing `LoggingProvider.open()`. The sliding selection is bounded to four destinations; only the visual layer animates, not hit targets. Plus owns independent tap feedback.
3. **Native navigation:** `app/(main)/_layout.ios.tsx` preserves Apple `NativeTabs` for four visible routes. The old `/log` trigger is hidden only for legacy routing/deep links. `NativeDetachedLogAction.ios.tsx` shows a separate Plus on main routes and hides it during logging, other task presentation, keyboard and secondary routes. `LiquidPlusAction.ios.tsx` owns availability-safe genuine SwiftUI glassProminent/blue-accent fallback treatment. No duplicate/UIKit replacement tab bar, invented search tab or optical imitation.
4. **Governance/tests:** Updated active contracts, preservation register, state/handoff and relevant design/platform skills. The governance validator checks the four visible routes and the canonical detached owner. Retired 17 historical five-tab visual/source-geometry assertions (15 from nine mixed test files, two from the removed `tests/app/liquidSelectionPlusContract.test.ts`) while preserving unrelated domain, safety and functional checks. No new premature pixel or press-timing style locks.

## Protected behavior
Nutrition and the 37 metric definitions, saved log identities, Copy/Move/Copy Day, confirmation gates, simulator, camera/speech permissions, platform native header and contextual menu actions, Settings/Library content, billing and production remain unchanged.

## Evidence and acceptance boundaries
- **Source:** final diff, ownership and non-regression review against the pinned commit.
- **Build:** Vercel web status, TypeScript and lint checked against the exact published commit; must not be conflated with native or browser interaction.
- **Physical iOS:** Swift/Xcode compilation, the native tab bar's actual clearance from the detached Plus on each supported phone width, click/touch and long-hold behavior, keyboard/rotation/Modal hide, VoiceOver, Reduce Motion, Reduce Transparency and light/dark remain **NOT VERIFIED** until real evidence. If geometry overlaps, correct the single native Plus owner, not a second tab bar.
- **Web/Android/PWA:** four-route selection glide and steady targets, separate Plus tap, responsive gaps, light/dark and Widget Manager inset-petal press under rapid add/reorder/cancel remain **NOT VERIFIED** until real interaction.
- **User visual approval:** PENDING. The original UI-001–UI-041 and C01–C12 findings remain acceptance inputs, not automatically closed by this source change.

## Scope and rollback
Single bounded source+docs+governance release to the isolated Lab. The pinned starting Git commit remains the direct parent/rollback reference. Do not rerun obsolete source-shape tests to force the new design backward.

## Exact-SHA web build correction
Initial delivery `f14f3a6f797c01fc98e0219c9a019c31d334692d` produced TS2367 under Vercel typecheck because the platform guard was evaluated after an iOS early return and the desktop sidebar still filtered a route removed from the four-item nav array. These were source-only TypeScript mistakes, not revised design requirements. The follow-up modifies only `Shell.tsx` for proper platform guard ordering and `nav.map` over the four main routes. Require a new same-SHA READY deployment before accepting the web build gate; native and rendered evidence remain pending.
