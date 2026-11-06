# Glass Lab — Current durable decisions

**Scope:** Latest explicitly approved behavior and current source boundaries, not older proposals. This file is a concise decision index; the detailed [decision-to-source preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md) records owners, supersessions and evidence. Read [active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md) and live pinned source before implementing.

## Current protected decisions

1. **Navigation:** Exactly five system-native iOS tabs Logs, Insights, +, Outlook, Library; one native SwiftUI glass header capsule; no detached Plus, extra navigation surface, independent native header glass pills or whole-header scaling. Web/PWA/Android retain equivalent navigation action semantics with coherent fallback.
2. **Modal taxonomy:** FixedModal for Copy Food/Meal, Move Food/Meal and Copy Day, positioned against actual header-pill bounds minus one logical point without unmounting/hiding header; **No fixed 90%/95% height requirement**; distinct content-sized non-scrollable FloatingModal only for Go to Date; dedicated fullscreen camera remains separate.
3. **Modal controls:** 44pt mirrored X/Check, truly centered title, consistent shell-side/top clearance between modal types: 16pt fallback / 17pt supported native, without changing existing FixedModal 68pt/78pt header or 60pt calendar row height. Continuous corners only for native outer modal shells; fallback and inner components circular.
4. **Native system controls:** Apple's graphical DatePicker/MultiDatePicker with month/year controls; compact SwiftUI Toggle rows for Source Meals/Destination. Copy is multi-select, Move single; Copy Day initially selects populated source categories, no synthetic All Meals. Preserve date-only data and snapshot semantics.
5. **Tactile feedback:** Whole fallback GlassControl material/glyph/bloom and full pressed header action-region response via existing `usePressPop`, 190ms default fallback feedback while genuine native glass retains OS behavior. No **multi-action shared-capsule** press transform, icon-only growth or new animation owner; in single-action fallback mode, the entire one-button capsule is the animated control. Browser Share executes synchronously for web permission.
6. **Appearance:** FoodNoms-inspired neutral surface palette, current fitmacros blue #007AFF/#0A84FF accent, semantic nutrition/meal colors and platform corner roles protected. No FoodNoms orange accent or global typography overhaul.
7. **Domain:** 37-nutrient provenance/null/zero, original source logs, Copy/Move identity/snapshot rules, USDA catalog and demo-only infrastructure remain unchanged in UI/governance work.
8. **Workflow:** Default Workflow A, explicit-only Workflow B, protected byte-identical upstream skills, no new hosted Actions/PR/worktree/force-push, no `fitmacros-prod` writes.
9. **Approval and release:** A source correction, green TypeScript, passing Vercel and native visual acceptance are distinct. Keep November 4 user visual acceptance **PENDING** until real evidence.

## Superseded directions (retain as history, do not implement)

- Four-tab/independent Plus navigation and later Logs/Insights/+/Library/More concepts; current iOS owner explicitly shows Outlook and Library.
- Fixed-height or 90%/95% modal recipes, hiding/unmounting the persistent header, treating all Copy/Move tasks as floating bottom-task sheets, custom iOS date grids and large leading checkmarks.
- Icon-only fallback header response, whole capsule scaling, separate glass buttons in one native header, duplicated press controllers.
- Earlier global green accent and historical gray/porcelain theme palettes, permanent native glass lenses and manual glass imitations.

## How to handle a discrepancy

If current source is consistent with later explicit user decisions, fix **documentation**, not code. If not, record a narrow **USER APPROVAL ↔ SOURCE MISMATCH** and obtain separate UI implementation authorization. Never erase provenance or revive rejected designs just because a dated document says `CURRENT`.

**Historical record:** [pre-reconciliation decisions preserved](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md).

## 6 November — approved header correction decisions
- Single fallback header action uses whole material/rim/icon/bloom/halo scaling with visible overflow, while its underlying 44pt touch target stays fixed.
- Grouped fallback action visual is sized 38pt inside the 44pt shared capsule (38 × 1.13 ≤ 44), preventing clipped growth; the common group capsule itself does not scale. The pressing circle is transient bloom only, not a permanent selected state.
- All fallback variants, including reduced-transparency iOS, share the anchored RN contextual menu and queued action press controller; native supported iOS continues using the system-owned SwiftUI Menu and interactive glass capsule. Rapid menu taps use functional state, and route changes clear pending feedback/commands. No unrelated UI change is approved.
- Static code acceptance is not browser motion, Android, native iPhone, reduced-motion or user visual acceptance.
