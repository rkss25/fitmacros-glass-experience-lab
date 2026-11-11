# Glass Lab — Current durable decisions

**Scope:** Latest explicitly approved behavior and current source boundaries, not older proposals. This file is a concise decision index; the detailed [decision-to-source preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md) records owners, supersessions and evidence. Read [active engineering](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md) and live pinned source before implementing.

## Current protected decisions

1. **Navigation:** Exactly five native iOS system tabs Logs, Insights, +, Outlook, Library; one real SwiftUI header capsule, no detached Plus, additional navigation strip or independent native header glass buttons. Web/PWA/Android keep equivalent actions. The approved **whole-capsule press growth applies to the fallback only**; Apple's native interaction remains system-owned.
2. **Modal taxonomy:** FixedModal for Copy Food/Meal, Move Food/Meal and Copy Day, positioned against actual header-pill bounds minus one logical point without unmounting/hiding header; **No fixed 90%/95% height requirement**; distinct content-sized non-scrollable FloatingModal only for Go to Date; dedicated fullscreen camera remains separate.
3. **Modal controls:** 44pt mirrored X/Check, truly centered title, consistent shell-side/top clearance between modal types: 16pt fallback / 17pt supported native, without changing existing FixedModal 68pt/78pt header or 60pt calendar row height. Continuous corners only for native outer modal shells; fallback and inner components circular.
4. **Native system controls:** Apple's graphical DatePicker/MultiDatePicker with month/year controls; compact SwiftUI Toggle rows for Source Meals/Destination. Copy is multi-select, Move single; Copy Day initially selects populated source categories, no synthetic All Meals. Preserve date-only data and snapshot semantics.
5. **Tactile feedback:** Every fallback header capsule, for one through four actions, grows as a **single complete material** with one full-surface bloom, rim/halo and icons via existing `usePressPop`/190ms press timing. Independent 44pt Pressables remain stationary. No per-icon glow circles, icon-only feedback, extra motion owner or native glass imitation. Browser Share stays synchronous; supported native iOS retains OS glass motion.
6. **Appearance:** FoodNoms-inspired neutral surface palette, current fitmacros blue #007AFF/#0A84FF accent, semantic nutrition/meal colors and platform corner roles protected. No FoodNoms orange accent or global typography overhaul.
7. **Domain:** 37-nutrient provenance/null/zero, original source logs, Copy/Move identity/snapshot rules, USDA catalog and demo-only infrastructure remain unchanged in UI/governance work.
8. **Workflow:** Default Workflow A, explicit-only Workflow B, protected byte-identical upstream skills, no new hosted Actions/PR/worktree/force-push, no `fitmacros-prod` writes.
9. **Approval and release:** A source correction, green TypeScript, passing Vercel and native visual acceptance are distinct. Keep November 4 user visual acceptance **PENDING** until real evidence.

## Superseded directions (retain as history, do not implement)

- Four-tab/independent Plus navigation and later Logs/Insights/+/Library/More concepts; current iOS owner explicitly shows Outlook and Library.
- Fixed-height or 90%/95% modal recipes, hiding/unmounting the persistent header, treating all Copy/Move tasks as floating bottom-task sheets, custom iOS date grids and large leading checkmarks.
- Icon-only fallback header feedback, **fake native** whole-header scaling,
- Earlier global green accent and historical gray/porcelain theme palettes, permanent native glass lenses and manual glass imitations.

## How to handle a discrepancy

If current source is consistent with later explicit user decisions, fix **documentation**, not code. If not, record a narrow **USER APPROVAL ↔ SOURCE MISMATCH** and obtain separate UI implementation authorization. Never erase provenance or revive rejected designs just because a dated document says `CURRENT`.

**Historical record:** [pre-reconciliation decisions preserved](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md).

## 6 November — latest approved whole-capsule header decision
- **Every fallback header** (one, two, three, four actions) uses the same whole visible capsule material, rim, icons, full-surface bloom and halo. Scaling happens in one visual layer without moving its 44pt accessible action targets.
- **No per-icon glow rings or 38pt pressed-region wrappers.** Keep one glass capsule with the existing width morph and an internal clipped icon content window; allow the whole capsule material to grow outside its stable layout slot. Each action remains independently tappable.
- All fallback variants, including reduced-transparency iOS, share the anchored RN contextual menu and queued action press controller; native supported iOS continues using the system-owned SwiftUI Menu and interactive glass capsule. Rapid menu taps use functional state, and route changes clear pending feedback/commands. No unrelated UI change is approved.
- Static code acceptance is not browser motion, Android, native iPhone, reduced-motion or user visual acceptance.

## 7 November — approved modal interaction phase
- User explicitly accepted the fallback whole-header capsule growth/glow implementation on November 7; preserve it without design reinterpretation. Native iOS system material remains a separate unverified device gate.
- FixedModal and calendar FloatingModal retain their existing 44pt X/Check, 16pt fallback / 17pt native optical clearance, distinct shell curves, existing row heights, title centering and measured safe-area placement. Do not introduce arbitrary offsets or alter calendar/month/year behavior.
- FixedModal header **drag-to-dismiss belongs to the title**, consistently on iOS and fallback. The action row containing X and Check must not own the PanResponder, preventing gesture arbitration from competing with taps. Keep title drag support and all original close/confirm/dirtiness semantics.

## 7 November — regression contract preservation
- Source assertions must follow the approved current JSX, not old implementation snapshots. FixedModal X stays a 44pt `GlassControl` with `holdPreview={false}`, never the superseded intrinsic-sized native Host.
- New/edit food saves use one guarded, awaited `updateEntry` upsert retaining original edit IDs/timestamps; the old synchronous conditional add/update assertion is obsolete. No domain behavior changes are authorized by test cleanup. Modal visual/device acceptance remains pending.

## 7 November — development-first sequencing and current increment
- User direction: complete the remaining **approved Lab development** before the full device/browser/visual validation campaign. Do essential source/type/lint/web-build checks on every release; do not mark unexecuted device gates passed.
- Android Voice Log may now use the already configured `expo-speech-recognition` native Android adapter for transcription and the existing food-library review surface. Preserve native iOS and browser behavior, serialized retry and stale-permission protection. This does **not** approve redesigning the Voice composer or attaching an AI nutrition service.
- Existing Pages, Help & Resources, and About placeholders are completed with real in-app links and accurate local-demo help. Do not introduce fictitious support contacts, legal policies, logins or production integrations. Current fitmacros blue accent and neutral light/dark surfaces remain unchanged.


## 9 November 2026 — no new visual approval issued
The full comprehensive-audit correction was authorized, but its hypothetical numeric typography values and unrendered new grouped-menu/selection visual choices remain **unapproved**. Source-stage governance and stale test reconciliation does NOT change the approved app aesthetic. For current findings and pending evidence see [correction progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md).


## 9 November — explicit straight-divider instruction
User re-confirmed Widget Manager's straight internal row separators as the common visual grammar, instead of separate rounded menu/list item wrappers in Settings and Library. The existing rounded OUTER grouped card and modal shell curves remain protected. The approved neutral palette, fitmacros accent blue, native iOS system menu/control ownership and restrained label typography remain unchanged. Interaction flicker reports are not visually accepted as resolved by source changes alone. See [current 41-item progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md).


## 11 November — native-first Glass Lab simplification (source-stage)
Current user priority: genuine iOS Liquid Glass first, fallback behavior aligned without copying Apple optics. Correct native SwiftUI header 1–4 slot geometry; keep single glass capsule, five NativeTabs positions, system menus/graphical DatePicker, native context menu, More BottomSheet and modal continuous shells. Fallback anchored menus do not use full-popup pan/elastic scale; dirty discard uses the same in-sheet confirmation as iOS; fallback food long press uses Pressability (scroll cancels) rather than a manual timer. Shared action feedback, grouped list contours, neutral role colors and restrained selections are updated without nutrition/backend/schema changes. Reference: [41-item source progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md). Real native device, iOS Reduce Transparency, web/Android/PWA screenshot, accessibility, rapid tapping, full npm tests and user acceptance are **NOT TESTED** unless individually verified later. Source changes are not final visual acceptance. Workflow A only; no deletions.
