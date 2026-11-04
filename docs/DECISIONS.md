# Glass Lab — Durable current recovery decisions

**Authority:** current explicit user direction, [engineering constitution](ACTIVE_ENGINEERING_CONTRACT.md), [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md), and live pinned source. Prior dated experiments are not active approvals; historical document: [archive](archive/DECISIONS_PRE_RECOVERY_2026-11-01.md).

## Locked product/UI decisions

- Preserve actual system-owned native iOS Liquid Glass. One five-position `NativeTabs` bar (Logs / Insights / + / Outlook / Library), single native adaptive glass header, genuine system metric-period selector, original icons and app routes. Never introduce a separate Plus, fake tab occlusion or new glass surface for every button.
- Native Source Meals/Destination use compact SwiftUI `Toggle` rows in `NativeValueMenu`. The selected Boolean must drive an idempotent update. Copy may select multiple meals; Move is single; Copy Day offers only populated original source meal categories, all initially selected, no synthetic All Meals.
- Native calendar uses OS graphical DatePicker / MultiDatePicker with system month/year controls; the unlinked-binary multiple-date fallback uses Expo UI graphical picker and removable chips; web/PWA/Android use accessible fallback.
- **3 November 2026 explicit user override:** Copy Food/Meal, Move Food/Meal and Copy Day use the existing 90%-height `FixedModal`; Total expansion scrolls inside it. Go to Date alone uses the large bottom-floating `FloatingModal` `calendar` variant, with content-driven (not 76%-screen) height and no internal vertical scrolling. Keep native DatePicker/MultiDatePicker, X/title/Check, Today draft, safe areas and the existing data semantics. This supersedes the 1 November shared bottom-task layout decision.
- Press material and animation are role-owned: fallback floating GlassControl scales its complete visible glass surface, icon and bloom; fallback header actions scale their complete pressed region and bloom inside one stationary capsule, not only their glyph. Native supported iOS uses genuine system glass feedback, with no competing JS effect. Floating menu rows keep MatteAction; selection is independent from pressed state. No global typography/scale/opacity replacements.

- **3 November user clarification (approved):** FoodNoms is a reference for **light/dark surfaces and separation only**, not for branding. Use light canvas `#F2F2F6`/white content cards; true-black dark canvas/charcoal `#1C1C1D` cards and `#2C2C2D` elevated fixed modal cards. **Do not change fitmacros accent**: blue `#007AFF` light and `#0A84FF` dark remain exactly as before. Preserve nutrition/meal palette and system glass controls. FoodNoms orange is explicitly rejected as an accent migration.

- **3 November geometry and corner decision:** Native iOS modal **shells** (`FloatingModal` and `FixedModal`) alone get Apple's continuous rounded corners. Ordinary cards, wrapper Views, glass controls outside modal shells, the day selector and all fallback surfaces use standard circular curves. `FixedModal` no longer hides the top navigation: compute its top one logical point above the true header capsule, clamp to safe inset +8, and cover the mounted header geometrically. X/right controls use symmetric inset positions on both modal types, without changing their 44-point hit boxes.

- **4 November interaction and geometry correction:** Fallback header actions always belong to the current route during width animation, using right-aligned slots and one shared capsule. The native header is memoized across unrelated parent scroll re-renders. The shared header reports measured layout bounds for FixedModal placement; safe-area math is the initial fallback. Modal X/Check buttons do not expand into long-press previews. Native SwiftUI glass, system dates, 44-point control geometry, branding and nutrition remain unchanged.

## Recovery and ownership decisions

- `Shell.tsx` is the persistent header/fallback popup owner; `NativeAdaptiveHeader.ios.tsx` owns the actual native glass capsule and system-native contextual menu. `NativeActionMenu` remains an intentional native bridge for other menus. `ModalPresentation.tsx` owns task and anchored modal presentations. These differ in interaction/lifecycle; **do not collapse them speculatively** without rendered/input evidence.
- Header registration key tracks menu presentation semantics and share text, not temporary inline callback identities. Stable delegates read latest callbacks.
- Keep historical regression coverage where still valid; update **obsolete assertions to current approved behavior**, and replace obsolete mutation fixtures with active invariants. Never alter application source merely to appease superseded source-text assertions.
- Preserve Workflow A guarded direct `main` as default; Workflow B is explicit opt-in only. Upstream workflow skills are immutable. No GitHub Actions, new cloud development sandbox, production changes, package churn or unapproved branches/PRs.
- No source test substitutes for device, browser, accessibility or user visual acceptance. Execute the consolidated cross-phase validation only after implementation, per user direction; source assertions may run during phases.

See [audit and deletion manifest](RECOVERY_REPOSITORY_AUDIT_2026-11-02.md), [current state](CURRENT_STATE.md) and [handoff](HANDOFF.md).

## 4 November approved follow-up — measured clearance and coherent motion
- Both modal header variants match visible shell-top and shell-side clearance using the shared header geometry rule with corner containment; 44pt hit targets and title centering are unchanged.
- Fallback pill region, icon and glow respond together through usePressPop while the one capsule remains unchanged. Native SwiftUI continues to own the entire system glass response. This supersedes all earlier icon-only fallback directives. Physical-device parity and visual acceptance remain pending.

## 4 November — approved screenshot-driven cross-modal parity correction
- **Cross-modal visible clearance is now the shared constraint:** fallback FixedModal and calendar FloatingModal use 16pt top/side action clearance, native iOS versions use 17pt, with the same 44pt button size. Distinct shell corner roles remain approved. A previous implementation that independently matched each modal's axes (12pt FixedModal vs 20pt calendar) was user-rejected.
- The fallback header must show a perceptible complete action-region spring/bloom before screen or modal changes: use existing queued usePressPop.runAction and a 1.13 scale target, while preserving the unscaled single capsule, stable hitboxes, current-route actions, and genuine SwiftUI system glass. Single-action fallback capsule uses its existing GlassSurface bloom, not a new separate button. No global new motion system or revised accent colors.

- **Fallback press lifecycle refinement:** canonical interactionMotion.glassActionFeedbackMs = 190ms shared by GlassControl and the fallback header, using usePressPop.runAction. Supported iOS stays system-immediate, while unsupported/reduced-transparency iOS follows fallback dwell. Deferred header callbacks must not dispatch old-route commands after route change. This is a reuse of the existing press hook, not a new animation standard.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.
