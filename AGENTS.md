# fitmacros Glass Experience Lab — active agent instructions (14 November 2026)

**CURRENT PLATFORM:** native iOS ONLY. This lab uses React Native / Expo SDK 58 for screens, state and navigation, plus genuine SwiftUI/UIKit components for Apple system Liquid Glass controls. **Do not implement, test, maintain or use web/Android/PWA fallback as the design source of truth.**

## Current product and visual authority

- Native iOS 27/Xcode 27: Apple system `NativeTabs` with exactly three normal tabs — Logs, Insights, Library — plus the separate, untinted `prominent` Log Food action. The Plus opens the existing full-page logging flow; no overlay, tint workaround or fifth inline destination.
- Insights contains **Insights | Simulator** as the native `SegmentedTabs` / `NativePeriodTabs` system segmented control. The very same owner is used for metric-detail Weekly/Monthly/Yearly. No hand-built RN sliding fallback for either screen.
- Only genuine Apple system Liquid Glass, native control placement, native motion, menus, sheets, lists, segmented selectors and accessibility behavior are approved as implementation reference. Keep fitmacros content/branding and normal React Native shared layout/data state. iOS Reduce Transparency accessibility behavior is required, not a web fallback.
- The Logs seven-day strip is one native SwiftUI Liquid Glass capsule, smaller than the bottom bar: an **unselected current day shows blue text without a day fill**, while the **selected date has a blue fill with white weekday and numeral**. Metric/Goal period navigation shares one compact native glass capsule; daily Goal tiles keep compact rings. Outlook is not a bottom tab, but the Simulator and existing deep links/calculations/PDF export remain intact.
- Preserve all existing food/meal/portion, logging/camera/voice, persistence, 37-nutrient, goal, Simulator, and approved UI features; complete partially implemented functionality rather than deleting it. This Lab is not the production fitmacros repository.

## Workflow and evidence

1. Pin the live `rkss25/fitmacros-glass-experience-lab/main` commit/tree. User's latest explicit decisions override old checkpoint documents. Search for and use the single canonical native control owner before changing any screen.
2. Read [current native iOS-only implementation contract](docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md), [engineering contract](docs/ACTIVE_ENGINEERING_CONTRACT.md), [shared UI contract](docs/SHARED_UI_EXPERIENCE_CONTRACT.md), [preservation register](docs/IMPLEMENTATION_PRESERVATION_REGISTER.md), [quality gates](docs/QUALITY_GATES.md), and the [historical native-first audit plan](docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md) for prior context ONLY where compatible with current iOS-only direction.
3. **Workflow A is the default**: use the unchanged [GitHub Workflow A](.agents/skills/github-direct-main-delivery/SKILL.md) to build a detached candidate tree/commit and publish one guarded non-force `main` update. **Workflow B requires explicit user selection** and follows the separate [connected local Git workflow](.agents/skills/github-connected-local-delivery/SKILL.md). Do not create a third workflow, unapproved branch/PR, force-push or modify production.
4. Use `npm run typecheck`, `npm run lint`, native iOS JS bundle, focused domain/regression tests and, most importantly, actual Xcode/physical-iPhone UI and behavior validation. No Vercel/Playwright/browser screenshots as design acceptance; no artificial UI snapshot locks before approval.
5. Separate SOURCE, TEST, iOS JS BUNDLE, SWIFT/XCODE, DEVICE, ACCESSIBILITY and USER VISUAL acceptance. Unrun = NOT TESTED. Do not claim a source or browser pass proves SwiftUI rendering.

## Historical references

All past four/five-tab instructions, web/Android fallback parity requirements, browser-specific polish phases and duplicated style lock documents are **historical, not current implementation instructions**. They are retained for provenance only. The source of current truth is the live repository plus this file and the iOS-only contract.

Read [current state](docs/CURRENT_STATE.md), [handoff](docs/HANDOFF.md), [decisions](docs/DECISIONS.md), and the [four-phase native source/evidence ledger](docs/IOS_NATIVE_INTEGRATED_PHASES_2026-11-14.md) for continuation.
