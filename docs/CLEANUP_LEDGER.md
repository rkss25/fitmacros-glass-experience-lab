# Glass Lab — Current cleanup and preservation ledger

**Historical scope:** 4 November 2026, governance-only reconciliation on top of pinned GitHub main `aebf4e7449b66082a0d186ba7125a0b46c9eb005`. Explicit user request: preserve latest implementation across sessions; do not blindly delete or roll back current UI code. This is a decision ledger, not authority for automatic code cleanup.

## Classification of this batch

| Classification | Owner / targets | Reason and safety boundary |
| --- | --- | --- |
| **KEEP (no edits)** | `app/`, `src/`, `modules/`, `assets/`, `ios/`, `android/`, data/domain, `fitmacros-prod` | Latest user-approved source behavior must not be changed by stale documentation. Real device approval remains open. |
| **KEEP byte-identical** | `.agents/skills/github-direct-main-delivery/SKILL.md`, `.agents/skills/github-connected-local-delivery/SKILL.md` | Original protected upstream Workflow A/B instructions, required Git blob identities. |
| **KEEP** | Eight roles, 20 skills, current UI/test architecture, existing zero-hosted-CI policy | Governance structure works; avoid duplicate skill or release infrastructure. |
| **REWRITE to one active authority** | `docs/ARCHITECTURE.md`, `docs/CURRENT_STATE.md`, `docs/DECISIONS.md`, `docs/HANDOFF.md`, `docs/QUALITY_GATES.md`, this ledger | The previous versions accumulated superseded and contradictory sections; they are preserved verbatim in the archive before concise replacement. |
| **UPDATE scoped** | `AGENTS.md`, `README.md`, `docs/ACTIVE_ENGINEERING_CONTRACT.md`, `docs/SHARED_UI_EXPERIENCE_CONTRACT.md`, `docs/PRODUCT_CONTRACT.md`, canonical `repo-audit-and-cleanup` skill, 01/07/08 roles | Route tasks to the preservation register and consistent governance/checking. Existing product policy remains unchanged. |
| **ADD** | `docs/IMPLEMENTATION_PRESERVATION_REGISTER.md`, governance reconciliation report, governance validation script and tests | One explicit latest approval → actual source → superseded history map and automated checks. |
| **MARK HISTORICAL (retain path/content)** | Selected dated modal, old 4-tab/More navigation, old native glass, green accent/motion and SDK 57 setup records | Old instructions still claim LATEST/CURRENT/APPROVED; add non-destructive supersession header, no bulk delete. |
| **ARCHIVE copy** | `docs/archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md` | Exact original active docs preserved at known baseline Git blob IDs for audit and recovery. |
| **DELETE** | **NONE** | No obsolete executable or doc file is proven safe to delete in this approval. |

## Document conflict outcomes

- **P1 navigation:** Keep actual current 5-tab iOS owner (Logs/Insights/+/Outlook/Library). Old 4-tab/detached Plus/More descriptions are not active authority.
- **P1 modals:** Keep measured-header FixedModal and separate calendar FloatingModal. Do not restore old percentage-based height or header-concealment rules.
- **P1 native glass:** Keep one real SwiftUI capsule and system tabs; do not add independent native glass bubbles or manually drawn optical substitutes.
- **P2 motion/neutral palette:** Preserve the approved **whole fallback header capsule** growth and full-surface glow, current fitmacros blue accent and neutral palette. Older **fake native** glass treatments and per-icon fallback glow designs are historical; no speculative deletion.
- **P2 build/setup:** Expo SDK 58 is current; old SDK 57 setup instructions need explicit historical guard, not blind execution.
- **P2 provenance:** Older audits, implementation plans and source checklists remain findable and citable as history.

## Review and rollback

Deletion manifest: **NONE**. No production code changes, no native UI rewrite, no .claude mirror, no new hosted workflows. Before publishing verify an exact one-parent detached candidate and compare changed-file list; flag any file under `app/`, `src/`, `modules/`, native/ or upstream workflow skills as an unauthorized scope change. Exact source baseline and original Git blobs provide rollback. Tests and Vercel/native/user acceptance are independently classified.

Prior complete ledger/recovery incident chronology: [historical snapshots](archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md).

## 6 November — header corrective change ledger (latest user-authorized batch)

| Classification | File / owner | Justification |
| --- | --- | --- |
| CORRECT | `src/ui/Shell.tsx` | Replace the rejected 38pt pressed-icon wrapper and static grouped capsule with one animated whole visual capsule, full-surface glow and separate stationary 44pt hit targets. Preserve current action routing, menu timing, persistent width morph and supported native SwiftUI path |
| KEEP | `src/ui/NativeAdaptiveHeader.ios.tsx`, `src/ui/GlassSurface.tsx`, `src/ui/usePressPop.ts`, `src/ui/interactionMotion.ts`, `src/ui/NativeActionMenu.tsx` | Proven native system capsule and canonical fallback/material/press primitives preserved; no new animation implementation |
| KEEP historical helper | `src/ui/NativeHeaderMenu.tsx` | No longer mounted by the Shell fallback path; retained without speculative deletion pending future explicit cleanup audit |
| UPDATE regression coverage | Fallback header source/browser contract tests and the existing UI parity validator | Protect uniform 1–4 action capsule scaling/glow, stable hit targets, no per-icon circles, unchanged native header, current-route actions and recovery |
| UPDATE active docs | Current state, decisions, handoff, quality gates, shared UI/engineering contracts, preservation register and Liquid Glass skill | Supersede previous grouped-inner-38pt design with one whole-capsule fallback motion contract |
| KEEP / NO TOUCH | Native tabs, date, modal shells/geometry, theme tokens, food/domain, packages, protected Workflow A/B skills, `fitmacros-prod` | Not authorized by this header-only batch |
| DELETE | **NONE** | No unrelated or unverified source deletion |

Rollback reference: pinned start `69284c7d688b4a947d7c58e985be70c029c5871e`. No prior published commit is rewritten. All gate statuses must be reported independently at the exact published GitHub and Vercel SHAs; this ledger alone does not claim rendered or device acceptance.

## 7 November — modal interaction phase ledger
| Classification | Owner | Decision |
| --- | --- | --- |
| KEEP / USER ACCEPTED | `src/ui/Shell.tsx` full fallback header material, current native header and navigation | Accepted by user; no modification during modal phase |
| CORRECT ONLY | `src/ui/ModalPresentation.tsx` | Move FixedModal header drag from the enclosing row to the centered title, avoiding tap competition with X/Check; add header testID only |
| KEEP GEOMETRY | `src/ui/headerMaterialMath.ts`, shell radii, sheet top, calendar body | 16pt fallback and 17pt native matched placement already implemented; regression test rather than speculative offset |
| ADD TEST COVERAGE | Modal geometry contract and browser FixedModal/Go to Date parity spec | Width/safe area plus rendered header action bounds, first-tap X/Check, no changed domain actions |
| UPDATE DOCUMENTATION | Current state, decisions, handoff, ledger, quality gates, contracts and Liquid Glass skill | Preserve accepted motion and record title-only drag and pending real-device checks |
| DELETE | **NONE** | No speculative cleanup or source rollback |

## 7 November — source-test health correction ledger
| Classification | Owner | Decision |
| --- | --- | --- |
| KEEP | All existing `app/`, `src/`, native modules, accepted header and modal UI | No working feature altered to match stale tests |
| CORRECT ASSERTIONS | `tests/app/modalActionDeduplicationContract.test.ts`, `tests/app/iosFixedModalFloatingPickerAndSelectorContract.test.ts` | Use current 44pt modal GlassControl and guarded awaited food upsert |
| HARDEN | Existing UI parity verifier and negative test | Catch reintroduction of old save flow and modal control |
| UPDATE DOCS | Current state, handoff, decisions, quality gates, ledger, preservation register | Clarify chronology, leave user acceptance pending |
| DELETE | **NONE** | No speculative cleanup |

Rollback base for this phase: `abc70dd165ffa69b0b52caa6b4e18450b488fd5c`.

## 7 November — development completion increment ledger
| Classification | Path(s) | Why |
| --- | --- | --- |
| ADD | `src/ui/NativeSpeech.android.ts` | Fill genuine Android Voice Log transcription gap using the existing Expo speech plugin and platform lifecycle, no AI/cloud feature |
| CORRECT | `src/ui/LoggingModal.tsx` | Route both iOS and Android to platform-native recognition, retain UIKit sheet sequencing only for iOS |
| COMPLETE PLACEHOLDERS | `app/pages.tsx`, `app/resources.tsx`, `app/about.tsx` | Turn existing Pages/Help/About destinations into useful Lab routes and truthful self-contained guidance |
| ALIGN COPY | `app/appearance.tsx` | Replace outdated porcelain/charcoal descriptions without changing theme colors |
| ADD TEST/DOC | Android and page source contract, current development register and active handoff/quality gates | Protect source ownership and declare deferred real-device acceptance honestly |
| KEEP | SwiftUI glass, accepted full capsule fallback motion, native bottom tabs, FixedModal/FloatingModal, calendars, nutrition data, user library, domain, package/native permissions, workflow skills, production | No rollback or new visual/product framework |
| DELETE | **NONE** | No speculative file removal |

Pinned rollback base for this development increment: `0eece205080db102de05a525ed3e21138a93a4f1`.


## 9 November 2026 — audit-correction source-stage manifest
REWRITE SCOPED: two active skills, three stale app contract test owners, sharedFormTypography test, governance script/test and obsolete SystemGlassAction comment. UPDATE DOCUMENTATION: CURRENT_STATE, DECISIONS, HANDOFF, this ledger, [41-ID progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md). KEEP/NO CHANGE: `app/`, native Swift/Android modules, actual header GlassSurface/Shell, tabs, modals, date/meal/nutrition data, production, dependencies, both upstream A/B delivery skills. DELETE: **NONE**. Rollback is the pinned 7 November base Git commit. Runtime platform and user visual validation remains NOT TESTED.


## 9 November afternoon — scoped grouped row and feedback update
**CHANGE:** `src/ui/SharedList.tsx`, `src/ui/MatteAction.tsx`, `src/ui/useMattePress.ts`, `src/ui/SettingsPage.tsx`, `src/ui/MoreSheetContent.tsx`, `app/pages.tsx`, `src/ui/FormDropdowns.tsx`, `src/ui/MealChoiceField.tsx`, `src/ui/MealSection.tsx`, `src/ui/Shell.tsx`, `src/ui/WidgetManager.tsx`; focused source tests and browser parity spec. **KEEP:** genuine iOS menus/tab/header/date, current modal geometry, Widget Manager rectangular reorder rows and localized moving fill, domain, data, palette, dependencies, upstream delivery workflows. **DELETE:** NONE. Source correctness is separate from browser/native verification; no unrun suite is a PASS. [41-ID correction status](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md).


## 11 November — native-first Glass Lab simplification (source-stage)
Current user priority: genuine iOS Liquid Glass first, fallback behavior aligned without copying Apple optics. Correct native SwiftUI header 1–4 slot geometry; keep single glass capsule, five NativeTabs positions, system menus/graphical DatePicker, native context menu, More BottomSheet and modal continuous shells. Fallback anchored menus do not use full-popup pan/elastic scale; dirty discard uses the same in-sheet confirmation as iOS; fallback food long press uses Pressability (scroll cancels) rather than a manual timer. Shared action feedback, grouped list contours, neutral role colors and restrained selections are updated without nutrition/backend/schema changes. Reference: [41-item source progress](COMPREHENSIVE_AUDIT_CORRECTION_PROGRESS_2026-11-09.md). Real native device, iOS Reduce Transparency, web/Android/PWA screenshot, accessibility, rapid tapping, full npm tests and user acceptance are **NOT TESTED** unless individually verified later. Source changes are not final visual acceptance. Workflow A only; no deletions.


## 11 November — post-commit Vercel lint corrective
The native-first candidate `370cbba78369ed0da7c458a75dbb285968f5e836` passed its deployed `tsc --noEmit` gate but failed ESLint `--max-warnings 0` due to one unused `flatSelectionColor` import in `src/ui/Shell.tsx`, left behind after DesktopSidebar adopted the shared `MatteAction` selection owner. Remove the unused import only; retain the intended shared selection behavior and all source/native/fallback corrections. This is a build-blocker repair, **not** runtime acceptance. Full source tests, native device and visual/browser acceptance remain pending.
