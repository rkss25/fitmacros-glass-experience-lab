# Glass Lab — Current verified status

**7 November 2026 development-completion checkpoint:** pinned starting main `0eece205080db102de05a525ed3e21138a93a4f1` (regression contract hardening). The user's current priority is to finish approved Lab functionality before the consolidated visual/device QA campaign. New implementation details and pending gates are recorded in [Development Completion Register](DEVELOPMENT_COMPLETION_REGISTER.md). **Always inspect current main again** rather than assuming this SHA remains current. This document describes evidence, not an authorization to redesign.

## Verified from live source

- Expo SDK 58/React Native 0.88 Glass Experience Lab; real product/Firebase/billing and `fitmacros-prod` untouched.
- iOS uses one five-position UIKit `NativeTabs` bar (Logs / Insights / + / Outlook / Library) and one SwiftUI interactive Liquid Glass header capsule. Fallback header shares one capsule and route-aware action registration. No duplicate native glass buttons.
- Copy Food/Meal, Move Food/Meal and Copy Day use shared `FixedModal`. The top is measured from the persistent header capsule minus one logical point, clamped safely below camera inset; underlying header stays mounted, never forcibly hidden. Go to Date is content-sized `FloatingModal variant="calendar"`, no internal vertical scrolling.
- Header visual motion uses the existing `usePressPop` owner and shared 190ms fallback dwell: the **entire** capsule, its icons, rim/halo and bloom scale together on press for one through four actions. 44pt action hitboxes remain stationary and individually accessible; native system glass stays untouched. Browser Share is synchronous.
- Current 44pt X/Check positioning aims at matching 16pt fallback / 17pt native shell-to-action clearance, with original 68pt/78pt FixedModal header and 60pt calendar row **heights unchanged**. Continuous iOS corner roles are confined to outer modal shells.
- The native calendar uses actual graphical DatePicker/MultiDatePicker, compact native Toggle menu rows, no All Meals item, accurate copy/move semantics and recorded nutrient snapshots.
- Current neutral surfaces and blue fitmacros accent use [shared tokens](../src/ui/tokens.ts): light #F2F2F6 / #FFFFFF, dark #000000 / #1C1C1D, elevated #2C2C2D, accent #007AFF / #0A84FF. Nutrient colors are protected.

## Evidence classification

| Gate | Current known evidence |
| --- | --- |
| GitHub source ownership and pinned baseline | VERIFIED at the pre-governance checkpoint above |
| Prior Git-linked Vercel web deployment | Prior corrective commit reported READY; inspect **exact new SHA** on each delivery; not transferable evidence |
| Full npm audit, agent/workflow/parity verification, app/unit/browser tests for this governance change | NOT TESTED until executed |
| Swift compilation and physical iOS native glass/calendar | NOT TESTED in this governance review |
| Android, installed PWA, screen reader, safe areas and real rendered press/clearance comparison | NOT TESTED |
| Fallback whole-capsule header appearance | USER ACCEPTED on 7 November 2026; does not establish native iOS/Android device verification |
| FixedModal / FloatingModal optical alignment and tap reliability | PENDING new user acceptance after focused corrective phase |

## Open work

- Independently verify rapid header-pill/single glass button pressed/released/reset behavior, real rendered FixedModal-versus-FloatingModal clearances and first-tap reliability, on relevant iPhones and fallback platforms.
- Keep any suspected mismatch as a finding, not a silent rollback or change during governance cleanup.
- [Current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md) and [handoff](HANDOFF.md) own the present contract and follow-up.
- Historical daily status and release chronology are [archived intact](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md). Earlier source checkpoints remain in Git history.

## 6 November — full-capsule corrective source candidate (supersedes previous 38pt design)
- **Latest user-approved corrective direction:** the previous grouped 38pt per-icon visual/glow treatment was rejected. Current source candidate uses uniform whole-capsule growth and full-surface bloom for any 1–4 fallback actions, separate fixed 44pt Pressables and the existing route-aware capsule-width morph. The change does not redesign native Liquid Glass, modal layout, theme, dates or navigation.
- Fallback menu ownership now follows actual material availability: supported native SwiftUI uses its original system Menu; reduced-transparency/unavailable native glass uses the same RN popup as web/Android. Functional menu toggling handles rapid taps and route changes cancel queued stale press feedback; browser Share is still synchronous.
- Browser checks cover current-route action lists and whole-capsule press scaling versus unchanged 44pt hitboxes. Source and build checks must be distinguished from real iPhone/web/Android motion and user visual acceptance.
- The November 6 full-capsule implementation passed the exact-SHA Vercel deployment and was accepted by the user on November 7. Physical native Swift and Android testing remain NOT TESTED; do not extrapolate browser acceptance to those platforms.

## 7 November — modal header reliability phase
- Source audit confirms the existing geometry already yields 16pt top/side clearance across fallback FixedModal and calendar FloatingModal, and 17pt on native iOS, with 44pt mirrored controls and a genuinely centered title. Preserve measured FixedModal top, existing row heights and shell curves.
- Narrow corrective source owner: `src/ui/ModalPresentation.tsx`. Move FixedModal fallback drag-to-dismiss responder from the entire header row onto the centered title, matching native gesture ownership so X/Check retain first-tap priority. No change to native header, modal frame, calendar, domain, navigation, theme or accepted whole-capsule motion.
- Regression suite gains a width/safe-area geometry matrix and browser checks comparing rendered shell/button clearance and first-tap X/Check behavior. Actual browser/physical-device execution remains separately classified until run.

## 7 November — test-contract health correction
- Exact-current-source checks found three obsolete assertions in eight focused checks: old FixedModal `SystemGlassAction`, a pre-`holdPreview={false}` X layout, and a superseded food editor split-save assumption. These are test drift, not grounds to revert the approved UI.
- Current food add/edit saving uses `savePending`, original editing ID/createdAt, one awaited `updateEntry` upsert and durable navigation; preserve those semantics.
- App source, theme, accepted capsule, navigation, native modules, modal geometry and domain code stay unchanged. Added positive and negative regressions. Full npm app/unit/browser and native/device tests remain NOT TESTED until actually run.

## 7 November — development completion increment
- Source-added Android native speech adapter and wired it to the existing Voice Log flow. Preserved iOS speech/SwiftUI dismissal behavior and browser SpeechRecognition; Android native permission/start/retry/stop/background lifecycle is implemented but real native compile/device testing remains pending.
- Replaced the three explicitly labeled placeholder destinations: Pages now lists real current Lab routes, Help & Resources provides working in-app guides, and About accurately distinguishes the local demo from production services. Appearance descriptions now reflect the approved neutral/black palettes without changing colors.
- **Development continues before comprehensive validation**; no production login/sync/health/AI/backend work or new Voice composer design was authorized. Source/build checks remain mandatory per delivery. Current user-accepted whole-capsule header remains locked and modal visual/device acceptance remains pending.


## 9 November 2026 — comprehensive audit correction, source-stage checkpoint
The 41-ID audit remains **OPEN**. Only governance/test/comment drift (UI-027–UI-032 and UI-040; partial UI-033) is corrected at the source level; no current fitmacros UI restyling or native behavior changes are claimed. Read [correction progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md). Executable npm/browser/device/accessibility and user visual gates are **NOT TESTED**. Preserve accepted native five tabs, one SwiftUI header, full-capsule fallback press, modal geometry, neutral/blue palette and domain data. No deletions.


## 9 November afternoon — grouped-row parity source update
Straight internal separators are the user-confirmed grouped-list pattern. `SharedList` owns the one rounded outer group and rectangular inner rows; Settings destinations, Library and More now share its row/section anatomy, with popup options reusing `GroupedMenu`. Grouped matte feedback uses a stable background plus one animated pressed-opacity plane; selected check is no longer persistent pressed fill. React Native matte dwell is 150ms across platforms; true SwiftUI Menu remains system-owned. The accepted whole-capsule header scale, width morph, native tab/nav/date controls, outer modal geometry, blue accent and domain logic are protected. Rendered/first-tap/rapid-tap QA is **NOT TESTED** and user acceptance remains PENDING. Source evidence: [41-finding progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md).


## 11 November — native-first Glass Lab simplification (source-stage)
Current user priority: genuine iOS Liquid Glass first, fallback behavior aligned without copying Apple optics. Correct native SwiftUI header 1–4 slot geometry; keep single glass capsule, five NativeTabs positions, system menus/graphical DatePicker, native context menu, More BottomSheet and modal continuous shells. Fallback anchored menus do not use full-popup pan/elastic scale; dirty discard uses the same in-sheet confirmation as iOS; fallback food long press uses Pressability (scroll cancels) rather than a manual timer. Shared action feedback, grouped list contours, neutral role colors and restrained selections are updated without nutrition/backend/schema changes. Reference: [41-item source progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md). Real native device, iOS Reduce Transparency, web/Android/PWA screenshot, accessibility, rapid tapping, full npm tests and user acceptance are **NOT TESTED** unless individually verified later. Source changes are not final visual acceptance. Workflow A only; no deletions.


## 11 November — post-commit Vercel lint corrective
The native-first candidate `370cbba78369ed0da7c458a75dbb285968f5e836` passed its deployed `tsc --noEmit` gate but failed ESLint `--max-warnings 0` due to one unused `flatSelectionColor` import in `src/ui/Shell.tsx`, left behind after DesktopSidebar adopted the shared `MatteAction` selection owner. Remove the unused import only; retain the intended shared selection behavior and all source/native/fallback corrections. This is a build-blocker repair, **not** runtime acceptance. Full source tests, native device and visual/browser acceptance remain pending.
