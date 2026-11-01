# Superseded historical snapshot (not instructions)

Pinned original Git revision: f9a6d7fdc18adfab47a762eedf52e90a8b6472f6; file: docs/CURRENT_STATE.md. Refer only to current AGENTS.md and active engineering/UI contracts for decisions.

**1 November 2026 — CURRENT APPROVED RECOVERY SOURCE:** Source recovery for Copy Day source-meal filtering, Copy Food/Copy Meal Destination, inline Total, unified modal scroll/radii, supported native tab-bar visibility (rather than opaque cover), direct month/year chooser, and shared Clear Day deletion presentation. This is not an iPhone/Android/web runtime PASS. Read [canonical recovery](CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md); previous statuses below are historical.

**31 October 2026 — CURRENT SDK58 PROMINENT ACTION IMPLEMENTATION:** The screenshot-confirmed extra Plus bar was caused by UIKit `NativeTabs.BottomAccessory`. The current iOS source removes BottomAccessory and uses Expo Router SDK 58 `NativeTabs.Trigger prominent disabled` as a one-row Log Food action beside four unchanged selectable Lucide destinations. The prominent Plus now displays a plain white Plus on an accent-green #16A34A circular fill using original-color 60pt (1×/2×/3×) images rather than the white SF circle; no native glass/control changes. The non-selectable tab emits a prevented press event, which opens the existing logger; the guard route redirects and is never selected natively. Upgraded SDK58/RN0.88.1 matched module versions and tracked iOS scene support for Xcode27. UIKit glass selection, native 44pt period control, web/PWA/Android fallback, domain, modals and charts are untouched. Podfile.lock regeneration, iOS/Android compile, physical iPhone optical/Plus behavior, native crash QA and user visual acceptance are **NOT TESTED**. Current implementation/evidence: `docs/SDK58_PROMINENT_LOG_FOOD_ACTION_2026-10-31.md`. All older contradictory source statuses below are historical.

**31 October 2026 CURRENT USER-LOCKED NATIVE OPTICS RECOVERY: The previous custom Slot + NativeGlassTabs change is rejected because it removed the approved UIKit NativeTabs tab-bar glass animation and SwiftUI segmented period movement. Restore those exact native owners, using template PNGs of the four original Lucide icons, plus a dedicated SwiftUI glassProminent Plus while all shared compact/FixedModal Check actions retain React Native 44pt geometry with genuine interactive GlassView. The original Lucide template PNGs now have corrected 24pt logical size and 1x/2x/3x image density variants. The system BottomAccessory may sit above the bar; side-by-side geometry cannot be guaranteed without losing system optics. iPhone runtime/visual acceptance remains NOT TESTED. See docs/NATIVE_GLASS_EXACT_NATIVE_RECOVERY_2026-10-31.md.**

**31 October 2026 — current corrected source (Batches 1–3):** The user requested completing all corrective source batches before a single iPhone verification. Batch 1 press recovery and glass actions were already published. Batches 2/3 restore the approved four-Lucide, 65pt capsule + separate 62pt Plus layout and compact neutral 44pt metric periods using actual Apple `GlassView` material. `app/(main)/_layout.ios.tsx` now uses `Slot` instead of the rejected `NativeTabs`/stacked BottomAccessory. Browser/PWA/Android product geometry remains protected. **Actual UIKit tab-bar optical identity and crash-free iOS runtime are NOT VERIFIED**; no native crash log was available. Details: `docs/NATIVE_GLASS_CORRECTIVE_BATCH2_3_2026-10-31.md`. Earlier below October navigation checkpoints are historical only, not active authority.

# Glass Lab — Current State

**31 October 2026 — user-approved Native Corrective Recovery Batch 1 (feedback and glass actions):** Scoped source update starts from `6a2dd2e7ea0f7bc3db858158c3b68e9f5e374998`. Shared `useMattePress` now recovers canceled/lost presses, backgrounding, browser focus loss and queued actions; `MetricTile` and `MatteAction` consume the same cancel owner. Shared `usePressPop` recovers glass on cancellation/background; header native glass is again permitted subtle outer growth while maintaining Apple `GlassView` optics, with Plus and compact glass controls gaining touch-cancel recovery. No visual redesign, token changes, new dependencies, navigation/period selector changes, chart changes or data changes. Source assertions, subsequent Vercel and true native QA remain separate evidence. **User REJECTED the current iOS `NativeTabs` bottom geometry/SF glyphs/accessory placement and native segmented period design.** Those remain in source pending separately approved Batch 2/3 corrective architecture; do not mislabel them visually approved. Native crash cause NOT VERIFIED without a device crash log. See `docs/NATIVE_GLASS_CORRECTIVE_BATCH1_2026-10-31.md`.


**Current native navigation checkpoint (31 October 2026):** Real iOS `NativeTabs` now own four live top-level routes; `NativeTabs.BottomAccessory` preserves the logging Plus, and the metric period uses Expo UI's native segmented control. The old custom iOS bottom selector and both experiment pages are no longer mounted/available. iOS system accessory placement may be above the tab row, not the previous adjacent Plus; native runtime, optical quality, interaction, and Plus placement remain **NOT TESTED**. Web/PWA/Android fallback navigation remains unchanged. See `docs/NATIVE_SYSTEM_NAVIGATION_INTEGRATION_2026-10-31.md`.

Older 30 October selector narratives below are retained as *rejected historical source observations*, not active instructions.

**Status as of 30 October 2026.** This is a **status index, not design authority**. Always verify live GitHub `main` HEAD and actual source before starting a task. Governance correction baseline: `3a442b144fa736bc1cabef51b285a4ed5d735e01`; the live HEAD supersedes this historical checkpoint.

## Product and engineering state
- **31 October native-first investigation:** A separate Expo Router SDK 57 native-system-tabs optics pilot is source-added under `app/native-tabs-pilot`, accessible from iOS Pages. The 4 route labels are dummy/read-only and use real iOS system tab gestures/material (no custom selector). Live four-tab + standalone Plus layout, custom `NativeScrubTabs`, metrics period, all routes/data, non-iOS platforms remain unchanged. Native pilot parser/device/results NOT TESTED; do not call this production migration or claim Foodnoms optical parity. See `docs/NATIVE_SYSTEM_TABS_PILOT_2026-10-31.md`.
- The Lab is one Expo/React Native TypeScript application with real local demo workflows and separate web, mobile web/PWA, native iOS and Android presentations. It is **not** `fitmacros-prod` or a production Firebase migration.
- User-authorized bounded source improvements delivered recently: native Liquid Glass gestures/header, Shared Widget Manager/period tabs, compact widget/chart typography, consistent selected-date format, and Simulator native PDF export source. The source is not sufficient evidence of complete cross-platform visual or native runtime correctness.
- Current UI rules: `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`; implementation and evidence ledger: `docs/CROSS_PLATFORM_PARITY_REGISTER_2026-10-30.md`.
- User device QA exposed two visual regressions: the native bottom nav was narrowed by mistaken horizontal safe-area insets, and Widget Manager reorder highlight corners were squared during a divider fix. The approved corrective addresses **position without resizing** and **straight dividers without square highlight fill**; actual iOS reinstallation and visual acceptance remain pending.
- Chart design exploration remains separate; no chart redesign has been implemented or approved.

## Evidence status by platform
| Gate | Status | Reason |
| --- | --- | --- |
| GitHub publication of previous source delivery | VERIFIED at baseline SHA | `3a442b144fa736bc1cabef51b285a4ed5d735e01`; future live HEAD must be checked |
| Recent parity source checks | SOURCE REVIEW ONLY | Static invariants and detached diffs are not rendered parity |
| Desktop/mobile browser and installed PWA acceptance | NOT TESTED for latest full set | Requires same-data rendered comparisons |
| Native iOS latest release/device visual acceptance | NOT TESTED | User away from Mac; native install/build not supplied |
| Android native release/device acceptance | NOT TESTED | No build/device evidence |
| Native Simulator PDF module integration | SOURCE IMPLEMENTED, NATIVE NOT TESTED | Requires dependency install, Pods prep, native rebuild and real PDF/share verification |
| Streak 40-versus-41 local records | DATA EQUIVALENCE NOT TESTED | Same shared calculation; independent per-device demo histories |
| GitHub Actions | DISABLED BY DESIGN | No `.github/workflows/`; do not reintroduce |
| Vercel | CHECK PER EXACT SHA | READY/BUILDING at one earlier SHA is not current proof or visual acceptance |
| User visual signoff for latest changes | PENDING | User accepts scoped sequencing, not unperformed device verification |

## Source of authority and historical preservation
1. Newest explicit user instruction.
2. `docs/ACTIVE_ENGINEERING_CONTRACT.md` and its `docs/SHARED_UI_EXPERIENCE_CONTRACT.md` subordinate design rules.
3. Explicit current topic locks compatible with user approval.
4. Live source and executable evidence for **actual** behavior.
5. Historical files only for context, not executable instructions.

Earlier narrative state text is preserved at `docs/archive/CURRENT_STATE_THROUGH_2026-10-24.md`, with old Git commits available for forensic reference. See `docs/HANDOFF.md` for next-session startup.

## Approved native glass/nav and shared silver refinement — 30 October 2026

- **Previous source checkpoint (superseded by device feedback):** 58pt capsule / 54pt scrub / 58pt Plus and width-dependent gutters produced an undesired shrink. Its nonuniformly scaled lens produced pointed/oval ends. The newest correction restores 65/62/62pt dimensions, 9pt gap and 12pt side gutters, lowers the assembly 4pt further, and changes the lens's *physical frame* width and height with circular pill ends; native glass stays clear and light-silver with taller edge-focused refraction. Metric period selector, Plus gestures and non-iOS geometry remain protected.
- **Shared color:** Existing opted-in neutral matte feedback and flat resting selectors use one perceptually aligned pale-silver palette with opaque surfaces where needed. No new pressed-fill roles, no changed domain logic or chart changes.
- **Validation:** Source checks/candidate diff do not establish real iOS optical fidelity. Fresh iOS rebuild and device gesture/safe-area/Reduce Motion/Reduce Transparency/VoiceOver evidence, plus cross-platform light/dark visual checks, remain NOT TESTED pending real execution.

## Three-state iOS selector corrective — 30 October 2026

User device screenshots identified that the previous 42pt selector was too small at rest and the previous single `engaged` state incorrectly made quick taps taller. A source-only corrective now separates rest, tap, and held/scrub states in `NativeScrubTabs.ios.tsx`, retaining the last accepted 65pt capsule / 62pt tabs / 62pt Plus and current positioning. Rest is 58pt; tap widens the indicator ~16% at unchanged height with a slow spring glide; hold/scrub keeps the same width and expands to ~72pt, then settles with a gentle spring. `SlidingSelectionFill` accepts a role-specific transition duration so iOS bottom clear glass can transition in 0.28s while period tabs remain at 0.12s. A held press and a drag have independent selection commit guards. **Optical fidelity, long-hold, drag, and settling behavior are NOT TESTED on an iPhone**; neither static checks nor Vercel deployment establish visual approval.

## iPhone screen-recording corrective — optical and route synchronization, 30 October 2026

The latest user-supplied device recording was rejected: foreground native GlassView visibly refracted icon/label artwork until it was blurred/duplicated, flat silver disappeared abruptly at movement start, tap changed accent/route before the moving lens arrived, and drag onset could jump to the finger's absolute coordinate. The bounded corrective now paints the native glass **under** the icon/label row, softly crossfades the resting silver base without ever opacity-fading an ancestor of GlassView, updates highlighted destination from the lens's current nearest cell, and defers the iOS bottom route change until spring completion. It also begins scrubs from the current lens location using translation, rather than snapping at pan activation, and guards against spring-back while the router updates. Rest/tap/hold shapes, 65/62/62pt nav assembly, positioning, Plus and period tabs are unchanged. This is **SOURCE IMPLEMENTATION ONLY**; proper iOS material rendering, gesture lifecycle, route transition timing, accessibility and light/dark still need user device evidence.

**31 October — Vercel build recovery checkpoint:** Four successive deployments (`aad8515e`, `d6415d25`, `ed7067fc`, `8530d17c`) failed at `eslint app src --max-warnings 0`; TypeScript passed each time. Historical hand-animated `NativeScrubTabs.ios.tsx` introduced React effect/ref lint errors; the new system-period files introduced import warnings. The corrective hotfix eliminates direct effect-state writes, replaces the ref used by gesture callbacks with a Reanimated shared value, and fixes period imports. New `nativeLintRecoveryContract` protects the fix. **Do not claim Vercel/web validation until the corrective deployment reaches READY.**
