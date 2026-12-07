# Native Search-role Plus and shared Serving glyph — 7 December 2026

Status: user-authorized source candidate; native acceptance OPEN.
Pinned base: 0955bdef3686911816ce678f412f69e0594dbb88 (RH-0 durable storage recovery).

## Approved scope and canonical owners
The user approved the Search-role trial after the prominent-only SF Plus remained neutral and did not exhibit the Apple Phone Search interaction they wanted. This supersedes the previous prohibition on Search role and the neutral/prominent-only prescription. The system, not a simulated transition or manually painted background, owns resting and pressed tint. Do not claim the glyph is blue at rest or on press until observed on iOS. The user additionally requested Lucide concierge-bell for Serving, with the same fallback fill as Weight.

- `app/(main)/_layout.ios.tsx`: switch only the trailing native Plus to `role="search"`, keep `disabled`, SF Plus, hidden label, accessibility label/test ID, direct `tabPress` to `LoggingProvider.open()`, native tint and four content destinations in existing order. Leave automatic search activation at its native default. No additional navigator, route, search field, renderer, gesture, custom animation or dependency.
- `src/ui/MetricGlyph.tsx`: map Serving to `ConciergeBell` in the shared glyph registry; Weight and all other glyphs remain unchanged.
- `src/ui/tokens.ts`: remove Serving-only color override; both Weight and Serving now resolve through `colors.micro` fallback, while the existing macro and streak colors remain unchanged. Keep `CircularMetricBadge`, dimensions, white glyph and accessibility ownership. Shared FoodEntryContent consumers inherit the change; no local copies or calculation changes.
- Preserve RH-0, all diary and library behavior, portion weights, serving counts, nutrient snapshots, modal state/geometry, and catalog.

## Technical evidence
Expo Router 58.0.28 tagged source (`NativeTabsView.ios.tsx`) forwards Search role to native screens and enables automatic search activation by default; `disabled` separately maps to `preventNativeSelection`. React Native Screens 4.30.1 tagged source (`RNSTabBarController.mm`) creates UISearchTab, applies its automatic activation setting, and intercepts native selection for disabled items while emitting the prevented-selection event. The native icon path accepts SF symbols. This proves the configuration path exists, not that Apple's press tint or detached search affordance behaves as intended when selection is blocked. The previous prominent trigger used normal unselected native tint; actual visual root cause and whether Search resolves it require device evidence. Lucide 0.577.0 upstream includes the concierge-bell icon. Actual installed dependency/typecheck and native runtime remain unverified.

## Validation and delivery gates
Existing source contract validators and affected app assertions are aligned to the approved Search-role trigger, SF Plus, selection prevention, shared callback and Serving glyph/fallback. Candidate source/diff verification is separate from executing the full Node/npm suites. Full dependency install, typecheck, lint, app and governance test suites, Swift/Xcode build, simulator and physical iPhone testing are NOT RUN in this connector-only delivery. Do not mark any unexecuted test PASS. No new dependency, native bridge or external agent.
Workflow A only: detached single candidate from pinned base, exact changed-file comparison and source checks, re-read main and publish once non-force if applicable gates satisfied. Do not overwrite newer work or treat earlier RH-0 validation deferral as a general waiver.

## Native acceptance checklist
On light and dark iOS appearance: separate genuine native glass Plus, SF Plus not magnifier, native accent/press-and-hold feedback, no unexpected search bar/keyboard or navigation movement, tap from each of four destinations, open one shared Log Food FixedModal, close to original selection, repeat rapidly, verify ordinary tab routes/selector, and VoiceOver/console warnings. If automatic activation or prevented selection prevents the intended native feedback, retain the visual defect as OPEN; no speculative redesign. Confirm ConciergeBell serving glyph, same circle fill as Weight across Logs, food results and individual portion editor, no layout or accessibility regressions. Native/device/user approval remains pending.
