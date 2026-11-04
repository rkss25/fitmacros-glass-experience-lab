# Glass Lab — Active Engineering Constitution

**Authority:** Current explicit user instructions → this contract and [shared UI experience](SHARED_UI_EXPERIENCE_CONTRACT.md) → relevant canonical roles and skills. Historical “LATEST/CURRENT” paragraphs in dated documents are not active. [Prior full constitution, archived](archive/ACTIVE_ENGINEERING_CONTRACT_PRE_RECOVERY_2026-11-01.md).

## Repository and protected boundaries
- Source: `rkss25/fitmacros-glass-experience-lab` GitHub `main`; Expo SDK58 cross-platform demo Lab, **not production fitmacros**. Keep `fitmacros-prod`, billing, Firebase, user credentials and real data untouched.
- Do not alter established nutrition calculations, source-log identity, null-valued nutrient snapshots, persisted food/meal models, simulator, auth or unrelated routes while fixing UI.
- No GitHub Actions workflows (disabled to preserve user costs), Vercel Sandbox, unsolicited branches/PRs, duplicate release workflow, custom cloud dev environment, force push or incremental main edits.

## Canonical delivery workflows
- **Workflow A — default:** exact [github-direct-main-delivery/SKILL.md](../.agents/skills/github-direct-main-delivery/SKILL.md). Pin live main, read every affected file at that SHA, build detached complete Git blobs/tree and one candidate commit, validate diff, recheck main and do ONE guarded non-force fast-forward update, then verify published SHA. No local clone is required.
- **Workflow B — explicit user opt-in only:** exact [github-connected-local-delivery/SKILL.md](../.agents/skills/github-connected-local-delivery/SKILL.md). Real local checkout and safe ordinary non-force push. Never automatically switch B because A has an issue.
- Before changes read `AGENTS.md`, selected workflow prerequisites, relevant skills and [Quality Gates](QUALITY_GATES.md). The user's express “fix all these issues now” authorizes the named recovery issues only. Normally discuss 1–3 issues and await express approval before UI changes.

## Current architecture
- Main native iOS navigation remains ONE Expo Router UIKit `NativeTabs` with Logs · Insights · + · Outlook · Library; original approved icons/native Liquid Glass and period selector remain. Do not add artificial tab occlusion bars or a hand-drawn glass substitute.
- Main header: one native adaptive glass capsule, system-rendered native press feedback, scrolling title shrink and subtitle reveal. Fallback pill actions animate the complete pressed action region and bloom through usePressPop while hitbox and common capsule remain stable; icon-only fallback growth is superseded. Standalone fallback glass controls animate their complete visible material. Never substitute fake glass for native system effects.
- `FixedModal` preserves its native UIKit dismissal lifecycle but **does not hide the top navigation**. Its height is `usableHeight - fixedModalTop`, with `fixedModalTop` derived from the real header capsule top minus 1 logical point and clamped beneath the status-bar / camera safe inset. Top X/right controls have mirrored spacing. No extra masking layer or synthetic header flag.
- Copy/Move Food/Meal and Copy Day use the same header-aligned `FixedModal` with X/title/Check, bounded scrolling and expanded Total auto-scroll. Only Go to Date uses `FloatingModal`'s large `calendar` variant with content-driven height and **no internal scroll**; X cancels, Check commits, Today updates the draft. Both share the existing `DateCalendar` provider: native iOS graphical `DatePicker`/`MultiDatePicker` with system month/year, Expo UI graphical fallback on older iOS binaries, and accessible web/Android/PWA fallback.
- `MealChoiceField` owns Source Meals / Destination composition. Native iOS `NativeValueMenu` uses **compact native system Toggle checks** for single and multiple choice (only dismissal behavior differs). Never use rejected leading oversized `Button systemImage='checkmark'` glyph. Single Move; multiple Copy; Copy Day selects every populated source meal initially and lists only actual categories, with no All Meals command.
- `LogTaskTotal` uses neutral transparent outlined field, expands in-place, never resizes modal, scrolls to last food, compact meal dividers and food name → quantity → macros. Preserve original data semantics and exactly-once actions.
- See [one task contract](CANONICAL_COMPACT_DATE_AND_TASK_CORRECTION_2026-11-01.md). All dated old display designs are historical evidence, never parallel authority.

- Corner curves: Apple `continuous` only on iOS `FloatingModal` and `FixedModal` shells, not ordinary cards, fields, controls, floating header wrappers or selection indicators. Web/PWA/Android use circular geometry for all shells. Preserve native system-drawn Liquid Glass optics.
- Color roles: brighten light canvas to `#F2F2F6` under white cards, darken dark canvas to true black under charcoal `#1C1C1D` cards, and use elevated `#2C2C2D` modal cards. These are surface/theme roles only; **keep current fitmacros accent blue, `#007AFF` light and `#0A84FF` dark**, plus semantic nutrients/meals exactly as previously defined. FoodNoms orange is not our accent.

## Verification and governance
- One role/owner per reusable surface; search existing uses and platform forks before creating alternatives. Preserve semantic cross-platform parity except supported system-native presentation differences.
- No new console/accessibility warnings in touched scope; check appearance/light-dark, focus/VoiceOver, insets and responsiveness. Keep purpose-specific typography roles rather than globally resizing text.
- Report SOURCE CHECK, EXECUTED TEST, VERCEL DEPLOY, SWIFT BUILD, NATIVE DEVICE, BROWSER/PWA and USER VISUAL ACCEPTANCE separately. Missing evidence means **NOT TESTED**. Vercel web READY does not verify native UI.
- Eight roles under `.agents/agents/`, twenty canonical skills in `.agents/skills/`; upstream Workflow A/B skills are byte-identical and MUST NOT be rewritten. Maintain `CURRENT_STATE.md`, `DECISIONS.md`, `HANDOFF.md` and `CLEANUP_LEDGER.md` with one active statement per topic.

## 4 November applied corrective authority
FixedModal and calendar FloatingModal match visible button side and top clearances via the same header geometry rule including curved corner safety. Native continuous curves remain exclusive to outer modal shells and fallback surfaces stay circular. The iOS SwiftUI header's single interactive glass capsule remains system owned; fallback action regions scale coherently without moving the shared capsule or 44pt hit areas. The earlier icon-only fallback press instruction is superseded by this approved ticket. Real browser/device/accessibility verification remains separately required.

## 4 November latest user screenshot clarification
The cross-modal action clearance contract is equal 16pt fallback / 17pt native, not merely side=top within each different modal. Retain the 44pt actions and measured sheet top. Fallback header actions must use shared usePressPop.runAction and the full 1.13 pressed-region motion/bloom; the one capsule is never scaled. The native SwiftUI interactive glass implementation is unchanged and system-owned.

Source-level motion ownership: usePressPop with the shared 190ms fallback token drives both full GlassControl and header-region visible press. Native system glass remains immediate, iOS fallback follows the same dwell as other fallback environments, and deferred header commands are route-guarded. This does not authorize new motion components.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.
