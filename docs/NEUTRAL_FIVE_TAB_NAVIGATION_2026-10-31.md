> **HISTORICAL / SUPERSEDED PRESENTATION (4 November 2026) — NOT CURRENT IMPLEMENTATION AUTHORITY.** See [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). Earlier five-slot navigation ending in More was superseded; current native slots are Logs, Insights, +, Outlook, Library. No source rollback, deletion or user visual acceptance is implied.

---

> **CURRENT FIVE-ITEM NAVIGATION:** See [Unified neutral five-tab Liquid Glass corrective](UNIFIED_NEUTRAL_GLASS_NAV_CORRECTIVE_2026-10-31.md) for the latest source ownership, modal sizing, and QA gates. The five-position layout below is restored; any different details defer to the latest corrective.

# Neutral native navigation and contextual actions — 2026-10-31

Status: APPROVED DESIGN; SOURCE STAGED / NATIVE iOS and user visual acceptance pending.

## Scope and approved choices

Navigation is five equally placed destinations in one native iOS `NativeTabs`: **Logs, Insights, Log (+), Library, More**, with neutral tab appearance and neutral selection. The old independent accent-green Plus and duplicate `FitmacrosBottomChrome` UITabBar are unmounted; no private UIKit manipulation, prominent disabled tab, second navigation bar, fake glass lens or elevated FAB. The center Plus is a genuine route that launches the same existing Log Food modal, hides bottom nav until dismissal, then returns to the most recent main destination. On web/PWA/Android, use the same five positions in the shared fallback navigation and the existing logging action.

**Bottom More:** use Lucide `Menu`; a real `/more` page renders the prior Profile, Goals, Appearance, Pages, Help & Resources, About and Demo Tools navigation with Simulator added. Simulator remains a functioning secondary `/simulator` route, with Back to More, and retains the same A4 PDF export.

**Top navigation:** the persistent three-action pill remains Share · Notifications · **Ellipsis** (Lucide `Ellipsis` replacing Settings). The ellipsis is route-contextual, not a shortcut to the old More sheet. Logs actions: **Edit Widgets** (existing WidgetManager goals), **Go to Date** (42-cell Monday-first month calendar via shared UTC month arithmetic), **Clear Day** (destructive red action, requires explicit confirmation, calls existing bulk delete ID owner, preserves other days and historical tombstones). Insights actions: **Edit Widgets** (existing WidgetManager insights). Library: omit Ellipsis until a useful action is approved; retain Share and Notifications. No speculative Library action. Simulator is a secondary screen and follows secondary PageHeader. More page has no unnecessary ellipsis.

**Date carousel:** same seven-day content, swipe and selected date owner. Replace only green `solidAccent` selection surface with neutral `tabHighlight` interactive native glass material, maintaining readable selected text. Do not replace the entire date strip with an oversized glass capsule.

## Ownership

- `app/(main)/_layout.ios.tsx`: system native iOS tab UI; `src/ui/Shell.tsx`: cross-platform fallback navigation, shared header and header action menu, last-route tracking.
- `app/(main)/log.tsx`: Log trigger/dismiss return; `app/(main)/more.tsx`: More screen; `src/ui/MoreSheetContent.tsx`: reused More destinations; `app/simulator.tsx`: moved Simulator detail.
- `app/(main)/today.tsx` and `app/(main)/insights.tsx`: screen action registrations; `src/ui/GoToDateSheet.tsx`: month calendar. `src/ui/DayCarousel.tsx`: neutral selected date.
- Historical `src/ui/NativeDetachedLogAction.ios.tsx`, `modules/fitmacros-bottom-chrome`, `src/ui/MoreSheet.ios.tsx` stay unmounted. They must not be mistaken for active navigation owners.

## Verification gates

Source contract: native five triggers in exact order and original icon identities, no duplicate native bottom chrome, center Log route opens one existing modal and backtracks, More includes Simulator, Clear Day prompts/confirmed delete and does not clear unrelated days, Insights editor reuses existing flow, Library no empty More menu, date swiping/selection unchanged, web/PWA/Android parity, typecheck/lint/test source contracts. Test native system bar placement/selection/keyboard and Log modal dismissal on iPhone, More rows opening, date navigation and VoiceOver, lighter/darker/reduced transparency appearance, and scrolling content bottom clearance. A Vercel web build does **not** validate native iOS behavior. Keep user device visual approval separate.

The prior native UIKit detached-Plus and 52pt modal documentation remains historical; the latter is out of scope for this navigation implementation and is not silently relabeled successful.
