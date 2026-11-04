# Glass Lab — Current Quality Gates

The old 26 KB contradictory document is archived at [QUALITY_GATES_PRE_RECOVERY_2026-11-01.md](archive/QUALITY_GATES_PRE_RECOVERY_2026-11-01.md). Current authority: [Engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [Shared UI](SHARED_UI_EXPERIENCE_CONTRACT.md).

## Mandatory source and execution gates
1. Pin latest `main`; compare every touched native/fallback owner and real call sites. No second renderer, stray obsolete import, fake tab mask, alternative calendar grid, custom glass substitute or new model/database changes.
2. Run available `npm run agents:verify`, `npm run workflow:verify`, `npm run parity:verify`, `npm run typecheck`, `npm run lint`, `npm run test:app`, `npm run build:web`, and relevant browser tests. State any unexecuted commands **NOT TESTED**.
3. Use Workflow A default guarded one-commit Git objects or Workflow B explicit opt-in. No Actions workflows, branch/PR or additional build-only commits.
4. Report source review, actually executed local tests, Vercel status for exact SHA, native Swift compile, physical iPhone, Android/web/PWA, accessibility and user visual approval separately. No false PASS.

## Current native/task checks
- Native SwiftUI graphical `DatePicker` for single and `MultiDatePicker` for multiple days; built-in month/year navigation. No hand-built 42-cell SwiftUI calendar/year-menu.
- Source Meals and Destination share `MealChoiceField` + system iOS `NativeValueMenu` **Toggle checks**, not oversized leading `Button` image. Copy Day only populated source categories, all selected by default, with no synthetic All Meals item; Copy destination multi; Move destination single.
- Copy/Move Food/Meal and Copy Day each use `FixedModal` with the top calculated 1 point above the actual header capsule, safely below the camera inset; expanded Total scrolls within the frame without changing height. Go to Date alone uses non-scrollable, content-sized large floating `calendar` presentation with X/title/Check and native system picker. Total outline matches Destination; meal/name/quantity/nutrient layout remains compact.
- Preserve the header-aligned `FixedModal` for Copy/Move, genuine native `NativeTabs` without fake occlusion, the **still-mounted and unhidden** header, safe-area geometry, Clear Day confirmation, and native UIKit dismissal lifecycle. Never re-add Copy/Move as floating bottom tasks or make Go to Date vertically scrollable.
- Preserve nutrients including nulls, exact source records on Copy, unique destination IDs, calendar dates without time-zone drift, fast/repeated taps, disabled/failed write recovery, screen-reader labels and scroll under many food entries.
- Browser date fixture uses `tests/browser/support/fixtures.ts`, not the CI wall clock. Run paired viewports/dark mode/contrast checks where possible.

## 3 November modal and theme regression gates
- iOS continuous rounded curves belong only to `FloatingModal` and `FixedModal` shells; cards, wrappers and controls must use circular corners across all platforms. Fallback modal corners are circular.
- X and Check/action circles must be identically sized and centered within both modal header sides, inset clear of the outer continuous curve. The fixed sheet top should be 1 point above the underlying header pill and at least 8 points below safeTop.
- Light theme `#F2F2F6` canvas and white cards; dark theme `#000000` canvas and `#1C1C1D` cards, with raised `#2C2C2D` fixed cards. **Blue accent and nutrition colors must be unchanged.** Screenshots from real web and iPhone remain pending.

## Screenshot regression gates — 1 November
- Native date selection must not render `DateCalendarFallback` when `FitmacrosCalendar` is missing; Expo UI's system graphical DatePicker is the supported fallback. Multi-date chips on an unlinked binary must remain removable; a native rebuild is required to verify MultiDatePicker.
- Copy Day must never insert an `All Meals` row. All available source categories should be selected initially, with each checked independently. The value label reports a count rather than a synthetic category.
- The native menu trigger text has fixed-width layout to avoid reanchoring when its count changes during selection; compare screenshots before/after toggles and require real iPhone confirmation.
- Compact modal headers, source/destination field labels and Today actions use purpose-specific smaller type, without global font changes or fixed accessibility font settings.


## 4 November interaction and measured-layout gates
- The fallback header renders current-route actions, never a delayed previous-route snapshot; check one-to-four, four-to-one and rapid interrupted transitions without stale taps or clipped pressed icons. Native SwiftUI header must not re-render due to unrelated parent scroll updates.
- The pill must publish measured layout top/height. FixedModal subscribes and uses that top minus one logical point, clamped to safeTop +8; previous calculated position is only fallback until measurement. Confirm coordinate-system parity with actual iOS devices and web viewports.
- Modal header controls keep mirrored 44-point hit boxes and opt out of optional long-press label expansion. Test X/Check first deliberate tap, feedback, disabled state, dismissal, double-tap, interrupted gestures and popup hit testing.
- Never restore old 90%-height FixedModal test fixtures. Native dates, meal Toggle behavior, five system tabs, neutral theme and original blue accent are protected. Static tests cannot certify physical devices.

## 4 November — calibrated clearance and whole-region glass feedback gates
- Geometry: modalHeaderSideInset receives shell radius, header row height, 44pt action size and optional calendar shell-to-row top padding. **Matched cross-modal rule without changing modal height:** FixedModal retains its 68pt fallback / 78pt native header, with derived internal top padding of 8pt / 0pt for visible clearance 16pt / 17pt. Calendar FloatingModal retains its 60pt header and outer 12pt top padding, with derived internal bottom padding of 8pt / 6pt for identical clearance. Both retain 44pt controls and the rounded-corner containment floor. Assert both modal consumers derive their insets from the same owner and retain mirrored 44pt controls/title alignment.
- Feedback: fallback standalone GlassControl scales its visible glass, icon and bloom using usePressPop. Fallback header action transforms one complete pressed 44pt region plus icon/bloom; the shared capsule itself and its hitboxes do not scale, and no individual glass capsules are introduced. Native SwiftUI uses a single system-owned interactive glass capsule without extra JS motion.
- Regression matrix: rest / pressed / released / rapid tap; light/dark; native iOS; iPhone web/PWA; Android; desktop; Reduce Motion/Transparency; Dynamic Type/safe area; interrupted gestures and first-tap reliability. Require actual visual bounds/frames and interaction evidence. Source regex checks, Vercel web build and device approval are distinct; unexecuted items remain NOT TESTED.

## Vercel typecheck follow-up — 4 November
- The main-source candidate `81578085e20eec45213200b1daef81a1bd28ca39` FAILED Vercel TypeScript with TS2448/TS2454 because FixedModal evaluated `modalHeaderSideInset(topRadius,headerHeight,headerActionSize)` before declaring the row dimensions. A mandatory regression assertion now enforces declaration-before-use. The follow-up must obtain a fresh exact-SHA build report; source inspection alone cannot turn this FAIL into PASS.

## 4 November screenshot corrective acceptance (latest)
- Exact user screenshots on the prior READY build show calendar FloatingModal 20pt clearance versus FixedModal 12pt on iPhone web. The replacement must use 16pt for **both** fallback shells and 17pt for **both** iOS-native shells while keeping 44pt tap slots and symmetric title alignment. The two outer shell shapes and the fixed sheet's measured top remain independent.
- Fallback header actions must use usePressPop.runAction to show whole action-region spring/bloom before navigation or sheet opening; pressed scale reaches the same 1.13 source target as GlassControl. The one-item header's glass material blooms without adding a separate capsule. No whole-pill resize and no native SwiftUI animation substitution.
- Positive/negative source checks and Vercel TypeScript/lint/build are required. Physical device/browser high-speed press/release, rapid tap, actual clearance measurement, reduced motion, safe area and visual acceptance are independent gates, unexecuted means NOT TESTED.

- Motion source gate: GlassControl and fallback Shell must reference the same 190ms glassActionFeedbackMs. usePressPop's nativeImmediate must be true only for genuine supported system glass; fallback iOS uses the fallback dwell unless Reduce Motion suppresses it. Verify deferred header commands cannot execute against a stale route. Only live press-frame evidence can certify visible bounce/glow.

- **Height preservation clarification:** This correction does not resize either modal. Fixed and calendar headers retain their original 68/78pt and 60pt layout heights; shared vertical-padding math moves the action row inside those existing bounds. No arbitrary viewport translation or shell offset was introduced.

- **Browser user-activation exception:** Share/clipboard are dispatched synchronously on tap to preserve browser transient activation; their existing press-release feedback still settles. Other fallback header actions use queued 190ms visible press feedback. Native SwiftUI actions remain system-owned and immediate. This exception is deliberate and must not become a second animation owner.
