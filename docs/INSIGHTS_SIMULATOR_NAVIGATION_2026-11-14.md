> **CURRENT 14 NOV 2026 iOS-ONLY EXECUTION AUTHORITY — USER-DIRECTED:** The Glass Experience Lab has one supported platform: **native iOS** via React Native/Expo SDK 58 + genuine Apple SwiftUI/UIKit/Liquid Glass. Web/PWA/Android are no longer supported preview, QA, deployment or design targets. Use native system-owned controls/material/motion and iPhone/Xcode evidence as design authority. Preserve shared React Native/domain/state functionality and iOS accessibility Reduce Transparency, but remove web/Android visual fallback implementation as its owners are safely retired. No fallback visual-parity work/tests/builds, and no claim of device PASS without a real native build. Canonical navigation remains Logs | Insights | Library + separated, untinted system-prominent Plus (iOS 27/Xcode 27); inside Insights use Insights | Simulator via the SAME Apple system segmented control as metric details. Do not revert to five-in-one or copy web styling into native. Earlier cross-platform directives in this repository are historical and superseded for this Lab's current development stage. [Current iOS-only execution contract](IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md).

# 14 November 2026 — Three-tab navigation and Simulator under Insights

**Current explicit user design direction. Source integration; physical-iPhone/browser visual acceptance pending.** Built on latest isolated `rkss25/fitmacros-glass-experience-lab` main following the earlier prominent-Plus correction.

## Approved UI

- Bottom navigation: regular destinations **Logs | Insights | Library**, plus **one separate neutral Plus** action. No Outlook destination. Do not reintroduce five-in-one, four regular tabs, an overlapping detached overlay, or custom tint on the Plus.
- Native iOS 27 / Xcode 27: use Apple-owned `NativeTabs` for the three regular routes, trailing `prominent` Log trigger for the separated genuine Liquid Glass surface. Existing Log trigger routes to the same full-page `/log-entry`. Earlier iOS versions need on-device presentation review, not an overlapping workaround.
- Web/Android/PWA: keep the same three routes in an ordinary opaque capsule and the separate neutral Plus with a real gap, fixed distinct hitboxes, purposeful ordinary press feedback, no simulated Liquid Glass.
- Within **Insights**, show `Insights | Simulator` through the SAME `SegmentedTabs` owner used for metric-detail `Weekly | Monthly | Yearly`. This component delegates to genuine native iOS `NativePeriodTabs` and reuses the detailed-view sliding neutral selection on fallback. Do not create a parallel `InsightsSectionTabs`. Existing Insights widgets are unchanged.
- `SimulatorPanel` is **one shared simulator** (projection, scenarios, editor, PDF export, Guide). Mounted once under the Insights page and reused by the existing direct `/simulator` detail page. Switching Insights sections should preserve local scenario edits and selected view; the URL uses `view=insights` or `view=simulator`.
- Current section determines shared header action: Edit Widgets in Insights; Configure Simulator in Simulator, without duplicate header or modal ownership.

## Route and behavior compatibility

- Existing `/outlook` links remain valid via a **root Stack redirect** to `/insights?view=simulator`. Retire `app/(main)/outlook.tsx` rather than keeping an inaccessible hidden native tab. Earlier source authority that Outlook is a main tab is superseded.
- Existing `/simulator` detail route remains and uses the identical `SimulatorPanel` component.
- Keep all nutrient and simulator domain behavior, saved demo entries, 37 nutrients, goals rings, weekly date lens semantics, header/modals, logging flow and permissions unchanged.

## Checks and proof limits

Source: validate one shared segmented selector for metric details and Insights, no parallel renderer, one simulator panel owner, no duplicated projection logic, no Outlook native/fallback tab, three regular tab icons plus system prominent Plus, URL redirect, native segmented control, dynamic header action and correct shared route state. Tests may evolve for **functional** routing and simulator-state ownership; do not add speculative visual snapshot/geometry locks.

Runtime: exact SHA TypeScript, lint, web export, source governance and existing functional tests; browser screen/press/scroll/PDF; genuine Xcode/iOS 27 tab appearance and motion, native segmented control, simulator edit/export, native Plus, accessibility, safe areas and dark mode. **No actual device/user acceptance is implied by successful source/web build.**
