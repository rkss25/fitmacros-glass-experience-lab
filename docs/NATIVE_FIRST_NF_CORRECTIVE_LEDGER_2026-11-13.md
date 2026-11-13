# Native-first NF-01–NF-17 corrective ledger — 13 November 2026

**Source-of-truth baseline:** `9db0150f9205944cf481d7d5034756995f92ba11`; final publication is the one guarded, non-force commit on `rkss25/fitmacros-glass-experience-lab/main`. Isolated local-demo Lab only; no production, Firebase, billing or nutritional-domain changes.

## Canonical owner / consumer corrections
| NF | Source outcome | Owner and consumers | Acceptance still needed |
|---|---|---|---|
| 01 | Previously published; preserve | `ContextualMenu` + `MatteAction` provides inset, rounded popup press plane; all four fallback menu families, separate from grouped page lists | Real dark/light popup press captures |
| 02 | Consolidated in this batch | `ConfirmationActions` consumes Logs Clear/Delete/Discard, Food Log delete, Library Food/Recipe/Meal delete and Demo Reset. One submission gate, existing deletion checks preserved | Repeat/cancel/error, actual native dialog placement |
| 03 | Not a verified source defect; **device blocker** | Native Library menu uses shared Apple/CookingPot/UtensilsCrossed Lucide definitions in `NativeAdaptiveHeader.ios`, hosted via RNHostView | Must prove those exact icons render inside real SwiftUI Menu; Expo menu item custom RN content is not guaranteed. No silent symbol substitution |
| 04 | Source architecture preserved; **device blocker** | One SwiftUI glass capsule with native Menu triggers and system press/dismissal | Physical repeated open/dismiss, morph, theme, first tap, Reduce Transparency |
| 05 | Shared picker integrated | `DateOfBirthField` in Onboarding and Profile; iOS `DateOfBirthPicker.ios` real `DatePicker(range)`; fallback bounded `DateCalendar` with month/year wheel; local date-only format | Native compile, age 19/100 boundary, cancel/reopen, VoiceOver |
| 06 | Shared touch bounds corrected | `kit.Chip`, `FlatIconAction`, `WidgetManager`, `LoggingModal`, Food Log filter and 44pt calendar days/selected chips | Actual 44pt touch hit geometry, overlap and dynamic-type review |
| 07 | Shared foreground feedback migrated | `MatteAction kind="text"`: Profile Edit/Done, onboarding Skip, contributor View All/Less, Library ingredients Back | First-tap and no rectangular fill in both themes |
| 08 | Deliberate native exception, not blindly rewritten | Multi-step RN `FixedModal/FloatingModal` for Copy/Move/Log/Edit. Native Notification uses BottomSheet | Real iPhone modal header, keyboard, safe area, swipe and system-control feasibility |
| 09 | Source chrome/scroll guard corrected | Fallback `MonthYearWheelPicker`: unbordered neutral center band, bounded years/months, programmatic-scroll recovery | Browser wheel/touch/trackpad, Android/PWA, reduced motion |
| 10 | Native semantic role corrected | `NativeValueMenu.ios`: single select native `Picker`; multi-select native `Menu` with `Toggle`; shared state and fallback list unchanged | Real iPhone selection, checkmark, accessibility and baseline alignment |
| 11 | Consolidated | Demo Reset now opens the shared two-action confirmation and retains `reset()` + original route | Actual reset only after explicit confirm, cancel |
| 12 | Unified preset source | `choicePresets.weeklyPaceChoices/defaultWeeklyPace` used in Onboarding and Goals; no extra invalid free-text rates | Exact saved pace and target calculations |
| 13 | Pending measured visual acceptance | Common notifications body plus native BottomSheet/fallback FixedModal; Copy Day shared MealChoiceField | Same-data light/dark screenshots on actual native/fallback |
| 14 | Prior correction retained | Grouped list chevron contrast and date reopen / Today cursor | Real pressed states, date cancellation and reopen |
| 15 | Semantic hierarchy preserved; visual acceptance pending | Shared colors/role tokens, native SwiftUI type and system icon meaning; do not flatten fallback or indiscriminately bold | Side-by-side same-data typographic/icon review |
| 16 | Stale UI-shape locks reconciled | Updated choice/picker/header/retrospective contracts; retained domain/persistence and real behavioral checks | Execute `npm run test:app` and existing browser suites |
| 17 | **All platform acceptance pending** | Source candidate and Vercel prove no iPhone visual behavior | Typecheck, lint, web build, app tests, Playwright, Xcode Swift, iPhone, Android/PWA, accessibility and user sign-off separately |

## Verification and native limitations
Source changes were composed against a pinned GitHub commit without force/reset/branch/PR. **No local project checkout, native iPhone, simulator or full browser automation was available in this Workflow A environment.** Do not mark unexecuted npm/Playwright/Xcode or accessibility checks passed. Check exact published commit's Vercel build separately; READY means web deployment only.

### Product preservation
Preserve the five iOS NativeTabs, branded visual hierarchy and theme/nutrient colors, all 37 nutrient missing/zero rules, Copy/Move/Copy Day source/destination behavior, real demo data isolation, log identity and save/cancel gating. Use native Apple material and interactions on iOS; fallback shares polished structure and normal non-glass motion without fabricated Liquid Glass. Never add speculative fallback visual regex tests before user approval.
