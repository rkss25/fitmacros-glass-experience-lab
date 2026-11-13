# Phase 6 — fitmacros Glass Experience Lab final source audit and acceptance handoff

**Authority:** [native-first shared-premium master plan](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md).

**13 November 2026.** Source baseline `7209dec044e95fca9bfb003f4ebc086ddf75ad5b`, private isolated GitHub repository `rkss25/fitmacros-glass-experience-lab`. The exact published source SHA and same-SHA web deployment are identified separately after release.

## Outcome and evidence policy
This is a **source consolidation and verification-readiness** pass. Source comparison is not real touch, render, Apple SwiftUI compilation, browser interaction, or user aesthetic approval. The previous 9 November audit had **41 UI findings** and **61 catalogued component/consumer entries**; those were historical findings, not 41 independently reproduced defects at the current commit. The 7 Foodnoms screenshots were verified in an earlier audit package, but their pixels were **not reopened or inspected this turn**; no visual equivalence or user acceptance is asserted. A fresh same-data rendered review remains mandatory, with user decisions taking precedence over historical designs.

## Canonical shared owner and platform adapter inventory
| Feature / role | Shared owner | Native iOS owner | Web / Android / PWA owner | Source finding |
| --- | --- | --- | --- | --- |
| Five destinations and center Plus | routes, logging, active route | `app/(main)/_layout.ios.tsx` genuine five NativeTabs | `Shell.tsx` one premium opaque nav/selector; fixed hit plane | Shared semantic navigation; OS owns system motion |
| Header action icons, four Logs quick actions | `Shell.tsx` registered `HeaderMenuAction` | `NativeAdaptiveHeader.ios.tsx`, SwiftUI Menu/HStack + Lucide RNHostView | `Shell.tsx` opaque capsule + stationary transparent 44pt buttons + `ContextualMenu` | Icon and callback source shared; native animation intentionally OS-specific |
| Contextual Copy/Move/Delete | `mealActionModel.ts` / `MealSection.tsx` | `NativeActionMenu.tsx` / `NativeMealActionMenu.ios.tsx` | `FloatingModal` + `ContextualMenu.tsx` | One action model; option row anatomy distinct from page lists |
| Copy Day/meal destination | `CopyDaySheet.tsx`, `MealDestinationSheet.tsx`, `MealChoiceField.tsx`, `mealSelection.ts`, submission gate | `NativeValueMenu.ios.tsx` Menu/Toggle + UIKit `UICalendarView` from local native module where linked; Expo graphical picker fallback | same shared field/logic, `DateCalendarFallback.tsx` | Four actual meals only; no artificial “All Meals” choice |
| Go to Date | `GoToDateSheet.tsx`, `DateCalendar` props | UIKit/Expo native date adapter | one 42-day calendar fallback | Current day uses accent *text* at rest; selected day accent fill/white text in fallback source; real native color owned by Apple |
| Destructive Clear/Delete/Discard | `ConfirmationActions.tsx` + one `createSubmissionGate` | shared content inside existing FixedModal/FloatingModal, no stacked alert | same shared content/actions | One layout and single-commit guard; do not create a competing confirmation UI |
| Native Settings/Library rows | `MoreSheetContent.tsx`, `SharedList.tsx` semantics and category/route source | `NativeGroupedList.ios.tsx` List/Section/SwiftUI Button | `SharedList.tsx` grouped page rows | Active `/settings-hub`; defunct double MoreSheet hosts retired |
| Notifications | `Shell.tsx` one grouped notice content | `NativeNotificationsSheet.ios.tsx` system BottomSheet | `FixedModal` | Same notice text/order; true detent/typography screen review pending |
| Fixed / floating modal roles | `ModalPresentation.tsx` | genuine native sheet for simple notices; complex edit forms retain RN modal by explicit exception | shared existing popup/sheet with ordinary easing | Header remains mounted; safe-area and touch geometry are intended, not yet device-proved |
| Material / accessibility / motion | `tokens.ts`, `GlassSurface.tsx`, `HeaderChrome.tsx`, `motionPreference.ts`, `transparencyPreference.ts`, `interactionLifecycle.ts` | genuine Liquid Glass/native preferences | opaque premium chrome, conventional elevation, SVG scroll veil; standard tap/selection/reorder | No fallback fake rim/halo or synthetic Apple physics |
| Food, nutrients, persistence, simulator | `src/domain`, `src/data`, feature model owners | same calculations and snapshots | same calculations and snapshots | 37 nutrient null/zero semantics, source IDs, reports and voice permission remain protected |

## Original 41 finding traceability (SOURCE audit only)
`SRC` in this matrix means a known source owner was inspected or corrected—not that behavior was executed or accepted. Every actual platform/test/visual gate stays explicitly PENDING until real evidence is attached.

| Finding | Original issue | Current responsibility | Current SOURCE assessment | Executed behavior test | Actual platform screenshot/device | User accepted |
| --- | --- | --- | --- | --- | --- | --- |
| UI-001 | Grouped-list label weight | `SharedList.tsx; tokens.ts` | SOURCE STANDARDIZED; rendered TBD | PENDING | PENDING | PENDING |
| UI-002 | Settings and list row anatomy | `SharedList.tsx; NativeGroupedList.ios.tsx` | SHARED SEMANTICS; OS-native shapes differ by design | PENDING | PENDING | PENDING |
| UI-003 | Dropdown selected emphasis | `MealChoiceField.tsx; NativeValueMenu.ios.tsx` | SOURCE SHARED; iOS rendering TBD | PENDING | PENDING | PENDING |
| UI-004 | Floating option group silhouette | `ContextualMenu.tsx; ModalPresentation.tsx` | SOURCE DISTINCT FROM PAGE LIST; rendered TBD | PENDING | PENDING | PENDING |
| UI-005 | Meal selector checked state | `MealChoiceField.tsx; mealSelection.ts` | SOURCE ONE OWNER; touch TBD | PENDING | PENDING | PENDING |
| UI-006 | Header context popup rows | `Shell.tsx; NativeAdaptiveHeader.ios.tsx` | SOURCE DISTINCT ADAPTERS; visual TBD | PENDING | PENDING | PENDING |
| UI-007 | Meal action row grammar | `MealSection.tsx; mealActionModel.ts` | SOURCE ONE ACTION MODEL; visual TBD | PENDING | PENDING | PENDING |
| UI-008 | More/Settings current host | `app/settings-hub.tsx; MoreSheetContent.tsx` | CURRENT ACTIVE ROUTE; dead old MoreSheet retired | PENDING | PENDING | PENDING |
| UI-009 | Dirty confirmation parity | `ConfirmationActions.tsx; ModalPresentation.tsx` | SHARED INLINE CONFIRM + SUBMISSION GATE; device TBD | PENDING | PENDING | PENDING |
| UI-010 | Food label roles | `FoodResultContent.tsx` | SOURCE REVIEWED; visual TBD | PENDING | PENDING | PENDING |
| UI-011 | Nutrition trailing-value emphasis | `NutrientIcons.tsx; NutritionFacts.tsx` | SOURCE REVIEWED; visual TBD | PENDING | PENDING | PENDING |
| UI-012 | Widget/form heading roles | `MetricTile.tsx; textRoles` | PARTIAL; visual typography approval TBD | PENDING | PENDING | PENDING |
| UI-013 | Food search metadata | `FoodResultContent.tsx; app/food-log.tsx` | SOURCE REVIEWED; visual TBD | PENDING | PENDING | PENDING |
| UI-014 | Camera selector tone | `CameraCapture.tsx; SystemGlassAction.tsx` | SOURCE REVIEWED; device camera TBD | PENDING | PENDING | PENDING |
| UI-015 | Pressed opacity/feedback roles | `useMattePress.ts; MatteAction.tsx` | SHARED PRESS OWNER; actual touch TBD | PENDING | PENDING | PENDING |
| UI-016 | Immediate and no-feedback matte rows | `MatteAction.tsx; WidgetManager.tsx` | SOURCE SHARED; visual/touch TBD | PENDING | PENDING | PENDING |
| UI-017 | iOS vs fallback matte dwell | `useMattePress.ts` | NO ARTIFICIAL CALLBACK DELAY; physical tap TBD | PENDING | PENDING | PENDING |
| UI-018 | Header width and icon flicker | `Shell.tsx; NativeAdaptiveHeader.ios.tsx` | SOURCE ROUTE GATE/MORPH; recorded video TBD | PENDING | PENDING | PENDING |
| UI-019 | Queued header/menu commands | `usePressPop.ts; Shell.tsx` | IMMEDIATE + PER-ACTIVATION GUARD; repeated tap TBD | PENDING | PENDING | PENDING |
| UI-020 | Anchored popup jumping | `ModalPresentation.tsx; modalGeometry.ts` | POSITION BEFORE REVEAL; mobile web TBD | PENDING | PENDING | PENDING |
| UI-021 | Whole-popup gesture capture | `ModalPresentation.tsx` | TITLE-ONLY DRAG; scroll/keyboard TBD | PENDING | PENDING | PENDING |
| UI-022 | Dynamic text and touch accessibility | `SharedList.tsx; GlassControl; native adapters` | OPEN runtime VoiceOver/TalkBack/dynamic type | PENDING | PENDING | PENDING |
| UI-023 | Reduce Transparency native | `transparencyPreference.ts; GlassSurface.tsx` | ONE LISTENER; genuine iPhone TBD | PENDING | PENDING | PENDING |
| UI-024 | FixedModal hit geometry/first tap | `ModalPresentation.tsx; headerMaterialMath.ts` | SOURCE TITLE/44pt separation; iPhone TBD | PENDING | PENDING | PENDING |
| UI-025 | Reorder ghost/highlight | `WidgetManager.tsx; interactionMotion.ts` | SOURCE PRESERVED; real reorder animation TBD | PENDING | PENDING | PENDING |
| UI-026 | Food long-press vs scroll | `MealSection.tsx; NativeMealActionMenu.ios.tsx` | SOURCE GESTURE OWNERS; touch TBD | PENDING | PENDING | PENDING |
| UI-027 | Design skill conflicting fallback direction | `design-system-and-visual-craft/SKILL.md` | AUTHORITY RECONCILED; governance execution TBD | PENDING | PENDING | PENDING |
| UI-028 | Adaptive skill old four-tab rule | `adaptive-cross-platform-ui/SKILL.md` | FIVE-TAB AUTHORITY RECONCILED; CI TBD | PENDING | PENDING | PENDING |
| UI-029 | Old feedback test locks | `tests/app; cleanup ledger` | OBSOLETE SOURCE-VISUAL ASSERTIONS RETIRED; suite TBD | PENDING | PENDING | PENDING |
| UI-030 | Old Share/header interaction test | `tests/app; Shell.tsx` | REVIEWED AGAINST ACTUAL CALLBACK; browser TBD | PENDING | PENDING | PENDING |
| UI-031 | Old More sheet assertions | `app/settings-hub.tsx; MoreSheetContent.tsx` | INACTIVE DUPLICATE REMOVED; destinations kept | PENDING | PENDING | PENDING |
| UI-032 | Typography numerical weight lock | `textRoles; historical tests` | VISUAL LOCKS DEFERRED; user approval TBD | PENDING | PENDING | PENDING |
| UI-033 | Real visual regression gate missing | `QUALITY_GATES.md; acceptance matrix` | OPEN physical/recorded comparison (deliberately deferred) | PENDING | PENDING | PENDING |
| UI-034 | Native contextual-menu roles | `NativeAdaptiveHeader.ios.tsx; NativeActionMenu.tsx` | SEPARATE VALID NATIVE CONTEXTS; iPhone TBD | PENDING | PENDING | PENDING |
| UI-035 | Desktop sidebar feedback | `Shell.tsx; MatteAction.tsx` | SOURCE SHARED; desktop interaction TBD | PENDING | PENDING | PENDING |
| UI-036 | Chart guide contrast | `TrendChart.tsx; tokens.ts` | SOURCE SEMANTIC ROLES; light/dark review TBD | PENDING | PENDING | PENDING |
| UI-037 | Empty-state CTA feedback | `SharedList.tsx; MatteAction.tsx` | SOURCE SHARED; touch TBD | PENDING | PENDING | PENDING |
| UI-038 | Food search selected filter | `app/food-log.tsx; MatteAction.tsx` | SOURCE SEMANTICS; visual TBD | PENDING | PENDING | PENDING |
| UI-039 | Modal X/Check first-tap | `ModalPresentation.tsx; GlassControl` | OPEN actual fast touch/drag on iPhone and fallback | PENDING | PENDING | PENDING |
| UI-040 | Detached Plus outdated comment/source | `app/(main)/_layout.ios.tsx` | FIFTH NATIVE TAB; inactive UIKit branch retired | PENDING | PENDING | PENDING |
| UI-041 | Chip selected-label emphasis | `MatteAction.tsx; tokens.ts` | SOURCE SEMANTIC ROLES; visual TBD | PENDING | PENDING | PENDING |

## User-raised inconsistencies, no silent closure
- Quick-action icons: original Lucide RNHostView is retained in native capsule and fallback action icons; menu-specific native system images remain a justified platform adaptation. Actual visual fidelity **NOT VERIFIED**.
- Two confirmation modals: **one** `ConfirmationActions` now renders Clear Day, Delete entry/meal, and discard changes; a shared one-operation gate prevents double destructive activation. Containers may be FloatingModal or inline FixedModal (intentional placement), not competing confirmation implementations.
- Today/selected date: fallback source uses blue text on current day, blue fill/white on selection; iOS UIKit uses Apple system blue. No native screenshots; OS-owned highlights may differ. Do not force a second synthetic drawing onto the native calendar.
- Copy Day meal options and alignment: `MealChoiceField` reused with available actual meal categories; native width measured from modal container; no “All Meals”. Device alignment still unverified.
- Notification formatting: one shared grouped body plus native BottomSheet / fallback FixedModal. Exact text wrapping and detent await side-by-side capture.
- Confusing small button variants: `controlSizes` describes semantic icon/task/confirmation/field sizes, not per-screen mini buttons. Do not add micro-variants for screen-specific patches.
- Missed taps, gray stuck highlights, header morph/More/Plus gestures, dropdown jumping: Phase 5 source lifecycle changes are present; real physical tap/drag/scroll/keyboard acceptance remains **OPEN**, not presumed fixed by Vercel.
- iOS vs fallback consistency: shared information architecture, content, actions, typography/color roles, and ordinary motion remain; Apple Liquid Glass and native control physics are intentional platform exceptions, not targets for fallback imitation.
- Original Foodnoms references are **visual comparative input**, never a blanket typography/boldness mandate. Actual side-by-side review is PENDING.

## Phase 6 code, test and documentation disposition
**SOURCE CHANGES:** shared `ConfirmationActions` single-submit gate (same existing submission gate used in copy/move/logging), and `visible` handoff from Clear/Delete/Discard callers. This is a genuine feature-safety fix; no nutritional logic or persisted-ID changes.

**RETIRED DORMANT BRANCH:** `src/ui/MoreSheet.tsx` and `MoreSheet.ios.tsx` — the active `app/more.tsx` redirects to `/settings-hub`, which already uses `MoreSheetContent` + `NativeGroupedList`/fallback `SharedList`. No current production route imports the two old MoreSheet presentation components. Do not remove `MoreSheetContent` or any actual destination.

**RETIRED EXPLORATORY CONTRACT TESTS:** `iosGlassRestorationContract`, `iosNativeFoodNomsParityFollowup`, `iosFixedModalFloatingPickerAndSelectorContract`, `iosNativePhase4Contract`, `nativeGlassContract`, `nativeAccentCheckAndSheetBridgeContract`, `nativeFixedModalNeutralActionsContract`, `nativeUIKitBottomChromeIntegrationContract`, and `nativeMoreSheetContract`. They hard-code rejected/obsolete optical glow, the old header callback code, obsolete per-pixel render updates, no-longer-active MoreSheet host, or brittle JSX exact counts. Any useful behavior remains protected by the independent `submissionGate`, `modalDismissGate`, `modalGeometry`, `headerMaterialMath`, `nativeCorrectiveBatches23`, `canonicalMealSelector`, `mealBulk`, `weekCalendar`, `demoDiaryPersistence`, `domain`, and related tests. The full suite still needs genuine execution; unreviewed failures are not silently declared passing.

**RECONCILED MIXED TESTS:** modern native header/Reduce Transparency/real UIKit calendar/confirmation semantics replace old regex assertions. Existing mathematical/functional assertions stay in retained files. Do not add new appearance/motion pixel-lock tests until user accepts current look.

## Integrated campaign AFTER development (not an interim approval round)
1. Freeze exact `main` SHA, run `npm run governance:verify`, `npm run agents:verify`, `npm run workflow:verify`, `npm run audit`, `npm test`, `npm run test:app`, `npm run data:verify`, `npm run typecheck`, `npm run lint`, `npm run expo:deps:check`, `npm run build:web` and suitable Playwright suites. Repair real functional failures individually, not by rolling back valid UX to satisfy stale regex.
2. On desktop web at phone/tablet/desktop viewports and installed PWA/Android: go through Logs, Insights, Outlook, Library, Settings, menus and secondary pages; verify one action per deliberate quick tap, cancellation, keyboard/scroll/gesture; inspect performance traces without inventing FPS metrics.
3. Compile native iOS/Swift/UIKit calendar bridge using actual Xcode + test on real iPhone and supported/unsupported native material environments. Check SwiftUI Menu, five tabs, header capsule, native calendar, selected/current colors, dynamic type, Reduced Motion and Transparency, VoiceOver, camera/gallery/voice permissions, sheet detent and safe-area placement.
4. For light and dark, compare the actual same-data native/fallback screens and the seven historical Foodnoms reference images; capture side-by-side screenshots/video of header 1–4 actions, notifications, Quick Log, date picker, Copy Day meal selector, Clear/Delete/Discard, settings/library grouped rows, widgets/charts and bottom nav. Record each of the 41 finding IDs with *executed tests*, *platform artifact*, *owner*, *user accepted/pending* individually.
5. Any failed feature becomes a bounded corrective ticket under the matching canonical shared owner and platform adapter. **Do not declare user acceptance or close P1s by source inspection alone.**

## Evidence state
| Evidence | Current status |
| --- | --- |
| Repository base pinned | `7209dec044e95fca9bfb003f4ebc086ddf75ad5b` (current at source audit start) |
| Detached source/ownership/test ledger | REVIEWED (same executor; no independent QA reviewer) |
| Exact published Phase 6 Git SHA | verify via GitHub after guarded update |
| TypeScript / ESLint / web export | PENDING exact-commit Vercel build |
| Full app/domain/governance/browser suites | **NOT EXECUTED** in GitHub-object workflow |
| Physical iOS, Swift compiler, Android, PWA, screen readers | **NOT TESTED** |
| User visual approval | **PENDING** |
| Historical source recovery | pre-cleanup `4ccc85fc231ef31f4b836180f1bb18bc587f7a9d` and Phase 5 base `7209dec044e95fca9bfb003f4ebc086ddf75ad5b` remain in Git history |

**Honest conclusion:** Phase 6 is a source audit and readiness gate only. It cannot prove the user has no remaining visual or tap inconsistencies. All 41 prior IDs have traceability, and outstanding actual-device evidence must be collected in the final integrated campaign.

## Latest corrective supplement — 13 November 2026
The source-level 41-ID matrix above **does not** imply final acceptance. After new user screenshots exposed issues missed by the audit, [12 independently found/mapped corrections and remaining native risk](POST_PHASE6_UI_CONSISTENCY_CORRECTIVE_2026-11-13.md) were added. Their C01–C12 entries cover cross-screen contextual separators, Add Food and other text-action backgrounds, vertical month/year wheel UX, native Library menu icon identity, chevron contrast, popup anchor height, Go to Date state reset and obsolete wrapper/tests. Recheck corresponding UI-001–UI-041 IDs with fresh screenshots/touch results rather than asserting they were already fixed. Same-run Xcode, iPhone, web/Android/PWA, accessibility and user visual acceptance remain outstanding.
