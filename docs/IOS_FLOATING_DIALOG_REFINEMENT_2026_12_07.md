# iOS centered floating dialog refinement — 7 December 2026

## Authority and scope

User supplied a native Apple Home Screen removal dialog and three fitmacros screenshots (Delete Logged Food, Edit Portion and Source). The prior screenshot corrective remains the baseline for confirmation content, More actions, metric alignment and production icon. This corrective supersedes only the compact centered dialog composition, not the accepted fixed sheet, calendar or bottom-task role.

Pinned Workflow A base: `cee349c0d62738d46d6bfc81a495d329a46f45ba` (Restore shared confirmation design, aligned food metrics and production app icon). No external agents, hosted runners, dependency changes, production writes or additional presenters.

## Root causes and canonical owners

| Owner | Finding and correction |
|---|---|
| ModalPresentation.FloatingModal + tokens | Generic page gutter and ordinary large header made short dialogs unnecessarily wide. Compact centered composition uses shared 340pt cap, 32pt ordinary side inset, adaptive relaxation for small viewports/larger text, content-sized bounded scrolling, leading 17pt semibold title, supporting-text alignment and one neutral dimming scrim. These are candidate composition dimensions, not accepted device-pixel locks. |
| GlassSurface | Existing genuine Expo GlassView regular native material, theme and Reduce Transparency fallback remain the sole surface owner. No handcrafted glass, nested GlassView, new optics or fake curvature. Existing numeric radius inputs remain unchanged; global native adaptive curvature remains blocked per 25 November feasibility record. |
| ConfirmationActions + submissionGate | Shared content and actions use compact context: muted 15pt supporting copy, consistent text inset, vertically stacked positive/destructive then cancel, single full-width close when no action exists. Short interactive pairs may use the existing horizontal order; narrow screens/larger text stack. Existing inline non-floating confirmation stays horizontal. Pending, disabled, error, cancellation and submission lifecycle are retained byte-for-byte where applicable. |
| PortionFields + PortionNumberPill | Individual editor reuses same weight-first and serving-second controls without the opaque ListGroup. Compact context uses aligned neutral-filled equal-sized input controls and natural grouping; narrow or large-text layouts stack labels/controls. At least 44pt stepper hit targets remain from FlatIconAction. Fixed confirmation's grouped portion controls retain original geometry. No separate calculation or validation path. |
| ConfirmationContent | Source uses direct provider text rather than repeated Source label/settings row. Existing saved-entry reference note, source lookup, link gating and link action are unchanged. No invented provenance, new data or nutrition recalculation. |

The native Apple screenshot is an optical/compositional reference, not evidence that public UIAlertController exposes the exact SpringBoard dialog styling. Native alert APIs cannot carry the existing custom portion controls or guarantee the same gated asynchronous error/retry and embedded dirty-confirmation lifecycle. Keep the established shared presenter and material; don't add a competing alert path for these dialogs. References: https://developer.apple.com/design/human-interface-guidelines/alerts ; https://developer.apple.com/design/human-interface-guidelines/materials ; https://docs.expo.dev/versions/v58.0.0/sdk/glass-effect/ ; https://reactnative.dev/docs/alert.

## Consumer inventory and preservation

Source traced at pinned base through active app and UI JSX consumers, plus shared component and preservation contracts.

- Logs: Clear Day, Delete Logged Food and Delete All meal entries inherit compact shell and stacked actions; callbacks unchanged.
- Settings: Reset Demo Data inherits the same confirmation grammar.
- FixedModal: both native and compatibility dirty-discard embeddings inherit compact shell without changing FixedModal implementation or adding a native modal above the sheet.
- FoodDetailsContent/ConfirmationContent: individual Edit Portion and Source (food, recipe, meal, all shared confirmation consumers). Existing whole-selection portion rows, totals, nutrition snapshots, 37 nutrient fields, density, More/favorites and immutable definitions remain.
- PersonalLibraryEditor: inline ConfirmationActions is not a floating dialog and stays on its existing action layout.
- FormDropdowns: single-date picker explicitly opts out of compact dialog; multi-date calendar unchanged. Native category menus remain native; anchored compatibility menus in FormDropdowns, MealChoiceField and MealSection excluded.
- GoToDateSheet and DateOfBirthField calendar variants, VoiceRecorderModal bottomTask, native menus, all fixed sheets, Copy/Move/Copy Day, camera, navigation, catalog, charts, theme and app icon remain protected.

Shared presentation context is semantic only, not an independent renderer. Default centered role uses the compact grammar; calendar, anchored and bottom-task roles remain distinct. Existing shared structure also governs compatibility code without undertaking new non-iOS parity work.

## Validation evidence

26 focused source assertions executed against actual candidate Git blobs and pinned base. All passed:
- FixedModal, calendar body and calendar width/radius source byte-for-byte preservation.
- Anchored and bottom-task exclusions, original radius inputs, shared GlassSurface and existing native fade, one context provider, responsive sizing, neutral backdrop, keyboard-bounded scrolling, explicit single-date exclusion.
- Exact submission lifecycle preservation, responsive action order, shared pending/disabled/error/cancel and semantic tones, inline confirmation unchanged.
- Equal weight/serving controls and ordering, original serving step and validation callbacks, compact vs full-page rows.
- Exact source-resolution block, valid source link gate, direct provider text, no opaque individual editor card, existing isolated draft/apply behavior, all four More actions, unchanged total/whole-selection and downstream nutrient UI.

These are executed source assertions, not TypeScript application compilation, Jest/node full-repository tests, or runtime checks. The private repository is accessed through GitHub objects; no complete local checkout/dependencies or Xcode/iPhone are available in this execution environment. Full npm typecheck/lint/validate/test:app and native build/install are NOT TESTED. No unapproved hosted workflows, new pixel-lock tests or visual acceptance claims.

## Native acceptance remains OPEN

Actual rebuilt iPhone evidence required for: Delete Logged Food/Clear Day/Delete All/Reset/dirty discard; Edit Portion with decimal keyboard, valid/invalid input, stepper and Apply/Cancel; Source with linked system food and unavailable/personal/recipe/meal source; date selector regression; presentation over Confirm Food; background dimming, legibility, material and animation; light/dark, Dynamic Type, VoiceOver, Reduce Motion/Transparency and small viewports. Compare screenshots with supplied Apple reference. Verify actual tactile/tap behavior and focus; source inspection cannot establish this. User visual signoff remains pending.

The November global-curvature stop gate and December Plus-highlight-motion defect remain open; neither was addressed in this composition-only correction. No new bridge or dependency authorized.

## Delivery

Workflow A: one complete detached tree/commit from pinned base, compare exact file scope and recheck live main immediately before guarded non-force fast-forward. Publication status must be verified separately; this record does not claim native acceptance.
