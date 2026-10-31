# Glass Lab — Current Shared UI Experience Contract

**31 October 2026 — current iOS owner correction:** The previous custom `Slot`/`NativeGlassTabs` batches were rejected. iOS uses actual UIKit `NativeTabs` and the original Expo UI native segmented period control for the protected optical transitions. Four original Lucide tab icons use 24pt logical-size template PNGs with correct 1x/2x/3x variants. FixedModal 44pt X/Check controls retain React Native Pressable geometry and true interactive Apple `GlassView`, NOT nested SwiftUI `Host`; the separate Plus remains its isolated native control. Expo SDK 58's iOS 27 **prominent, disabled** native Plus now sits on its own UIKit glass surface alongside the four tabs, opens the established Log Food modal through a prevented native tabPress event, and has **no BottomAccessory/second glass bar**. This action is not a selectable fifth destination. The iPhone native result still requires verification. Native iPhone visual/hold/crash evidence remains NOT TESTED. See `docs/SDK58_PROMINENT_LOG_FOOD_ACTION_2026-10-31.md` for current owners and evidence; older corrective documents are historical.


**Status:** ACTIVE design/semantic contract. **Authority:** newest explicit user approval, then `docs/ACTIVE_ENGINEERING_CONTRACT.md`, then this contract. **Applies to:** `rkss25/fitmacros-glass-experience-lab` across native iOS, Android, desktop/mobile browser and installed PWA. The source implementation and acceptance evidence must still be checked. This is not permission to redesign anything.

## 1. Approval-first change control
- For any user-visible design issue: user identifies 1–3 issues → agent states a concise understanding and affected roles → proposes a focused shared-owner solution plus intended platform exceptions → waits for explicit approval → audits actual current source/consumers → implements and checks only the approved scope.
- A general approval to continue *does not* approve a broader redesign, global typography migration, new product feature, chart style, or changing already accepted gestures.
- Keep the visual decision and implementation status separate. User screenshots/recordings are reference/feedback evidence; GitHub source checks, browser tests, native tests, deployment and user aesthetic acceptance are different gates.
- If a new proposal conflicts with a locked behavior, disclose the conflict **before** editing. Do not resurrect rejected designs from historical documents.

## 2. Cross-platform parity is the default; exceptions are explicit
- **Same semantic UI** everywhere: information hierarchy, copy, selection meanings, functional actions, type *roles*, colors, list dividers, card geometry, chart definitions/values, field states, accessibility semantics and data formatting.
- **Intentional adaptations** may change placement, navigation affordance, columns, touch/mouse/keyboard behavior, device safe areas, genuine native widgets and supported iOS Liquid Glass. Adaptive design is not merely shrinking desktop; function and task access must be preserved.
- Every visual `Platform.OS` branch, platform file override, `isWeb` styling branch or equivalent must be recorded for the touched owner: **role → current consumers → shared baseline → platform-specific reason → fallback → tests/evidence**. A branch without a defensible platform/capability or responsive reason is a parity defect, not an accepted preference.
- Platform divergence in **content or calculation** needs separate product approval; a device-local demo-state mismatch is not automatically a rendering or algorithm bug.
- For non-glass behavior, compare same data and comparable viewports, light/dark mode, text scaling, selected/unselected and interaction states before claiming parity.

## 3. Semantic visual roles (not a one-size-fits-all scale)
- Keep distinct typography/density roles for **reading pages**, **forms**, **compact widgets**, **food-log rows**, **navigation**, **data charts**, and **modals**. Establish/use the owner's shared token. A global 1–2pt typography change is not an acceptable substitute for identifying a role and its consumers.
- Compact widget roles currently live in `src/ui/tokens.ts`: `widgetText={title:15,supporting:12,unit:12.5,micro:11.5}`, `widgetHeight={daily:112,insights:174,combined:180}`; `MetricTile.tsx` remains the visual owner. Prominent values remain distinct (currently 23/28), not forced to widget-supporting type.
- Chart **text** roles currently live in `chartText={yAxis:12,compactYAxis:11,xAxis:12}`. No global chart restyling is approved. See §5 for chart improvement governance.
- Color meaning is semantic: ordinary selection/navigation surfaces are neutral; the main **active bottom destination icon+label** uses the authenticated accent; the persistent center Plus has its own accent treatment; the selected Food Logs calendar day is an approved green exception; selected chart **point labels** may retain their existing semantic accent (not the same as a selected period tab).
- Use the existing `radii` and surface roles. **One parent card owns the outer rounding; internal Widget Manager row separators stay straight.** The moving row's temporary background feedback retains its own 12pt rounded fill inside a rectangular, opaque row; never round or clip the row/divider itself. Don't derive per-row cards from list dividers.
- Use documented shared date formatting (metric selected dates and period labels currently `en-US`, UTC calendar-day safe). Do not accidentally let host locale or timezone change the selected calendar day.

## 4. Navigation, native glass and modal protections

- **REJECTED historic 31 October custom iOS ownership:** The iOS `(main)` layout uses `Slot` and `Shell` renders the approved 65pt capsule, four 62pt destination controls (NotebookPen, BarChart3, BookOpen, FileSliders), 62pt circular Plus directly beside it (9pt gap, 12pt gutters), accent only on active destination icon/label. The Plus logs food independently, not as a fifth tab. `NativeGlassTabs.ios.tsx` moves a true Apple-glass selection under foreground icons without synthetic lens stretching. Safe-area placement and modal hide rules remain; selected system-bar motion requires real-device acceptance.
- **REJECTED historic custom native period tabs:** The user-approved Weekly/Monthly/Yearly 44pt track uses the shared `NativeGlassTabs` in neutral period mode on iOS; `app/metric.tsx` owns period/date/chart state. It is NOT Expo's community segmented picker. Web/PWA/Android retain the previous 44pt neutral track and glide.
- **HISTORIC native action growth (superseded where true SwiftUI Button supported):** Standard glass controls and the separate Plus use real interactive iOS glass with restrained parent scale feedback (up to 1.03× and 1.04× respectively), retaining native glass internal deformation and spring character. Long-hold preview actions and Plus hold-release suppression remain functional. No global accent, font or fallback behavior changes.
- **Retired experiments:** Both `native-glass-pilot` and `native-tabs-pilot` routes, content components and links are removed; all four production screens remain available. Native build, visual optics, accessibility and dark mode on device are **NOT TESTED** until an iPhone installation supplies evidence.
- Web/mobile web/PWA/Android keep a neutral flat silver selection and existing translation, compact 44pt period control and full 44pt hit areas. Do not synthesize iOS optics on unsupported platforms.
- **HISTORIC rejected custom-geometry approach:** Approved geometry (65pt capsule/62pt Plus/9pt gap/12pt gutters) is shared across iOS and other supported platforms; only the material/interaction implementation is platform-specific. Never restore the rejected stacked native accessory.
- **Modal header corrective (31 October):** Every FixedModal's 44pt X/Check slots remain sibling React Native controls within the same centered header row. The green Check consumes `LiquidAccentAction -> GlassControl -> Pressable -> GlassSurface` (genuine native interactive `GlassView`), never a SwiftUI `Host` which changes intrinsic alignment. Its native material owns tactile feedback; no manually scaled parent. Do not alter native tabs/period optics. The separate Plus may retain its own SwiftUI button. Native iPhone geometry/feedback still requires direct verification.
- `GlassSurface` owns materials; `HeaderChrome` owns progressive fade; the main title still shrinks on scroll and subtitle reveals. FixedModal's native X/title/Check control row remains centered with its glass spanning the row plus a short soft tail; don't change the accepted main-header behavior to fix a modal. Keep the two canonical modals, `FloatingModal` and `FixedModal`, and dedicated camera.
- Existing **opt-in** neutral matte feedback uses the same perceptual *light-silver* family as the resting selector (`tokens.ts` translucent selection + opaque whole-card press + subtle native glass tint); dark theme uses its accessible lighter-silver counterpart. Accent, danger, glass shine and the special neutral-confirmation lighten semantics stay separate. Never introduce new press fills, additional feedback layers, geometry changes or delays. The opt-in role/lifecycle remains governed by `docs/APPROVED_INTERACTION_RESET_2026-10-26.md`; preserve Copy/Move and user data.


- **Build gate (31 October 2026):** Every native-iOS UI change must pass the repository's actual `typecheck`, zero-warning `lint`, and web export pipeline before handoff, even if the modified native implementation is not mounted on web. Retired/compatibility components are still linted and cannot be exempted casually. Historical commit-source shape assertions are not a replacement for executing build gates. Native compilation and real iPhone optical verification remain separate and explicitly pending until performed.

## 5. Chart improvement decisions (next authorized discussion, not yet a redesign)
- Distinguish **glanceable compact widget charts**, **detailed metric charts**, **food-log context charts**, and **Simulator projection charts**. They may differ in density/axis detail while sharing semantics, colors, accessible text, layout/motion principles and data truth.
- Existing owners include `TrendChart.tsx`, `ProjectionPathChart.tsx`, `MetricTile.tsx`, `chartAxis.ts`, `widgetMath.ts`, `app/metric.tsx` and `app/simulator.tsx`. Verify the live source and consumer graph before changing anything.
- Improve padding, tick density, gridlines, point/target treatment, strokes, label collision, empty/sparse/single-point states, contrast, touch hitboxes and animation **only after user discussion/approval of a specific 1–3-item batch**.
- Preserve time ranges, aggregation, projections, data/calculations, scenario output, target meaning, selected-point accents and accessibility. No parallel chart engine, chart formula, or global chart visual theme without approval.
- Use the same data fixture and comparable viewport when judging browser/native charts, including large text, dark theme and Reduce Motion.

## 6. Required pre-commit parity record for each UI ticket
Capture this short matrix in the ticket/change notes, not a new bloated permanent document:

| Role/owner | Equivalent consumers | Shared semantic values | Intentional platform adaptation + reason | Positive/negative checks | Runtime evidence |
| --- | --- | --- | --- | --- | --- |
| Identify actual source | Enumerate routes and subcomponents | Selected/idle, type, geometry, colors, content | iOS/web/PWA/Android or responsive | Preserve approved behavior; reject reintroduced drift | PASS/FAIL/NOT TESTED per platform |

- Inspect both direct uses and forked iOS/native/web implementations. A source regex proves only a specific invariant; it cannot prove a frame's appearance, a gesture's actual optical quality or cross-platform visual acceptance.
- No new console, accessibility or visual warnings in the touched scope. Run focused executable checks when available; otherwise **NOT TESTED**. Browser/mobile/native screenshots and interaction clips require actual execution, not speculation.
- Workflow A/B procedures, release guard, no GitHub Actions and explicit user visual approval are defined by the constitution and existing upstream workflow skills, not by this design contract.

## 7. Evidence and open gates (as of 30 October 2026)
- The approved parity batches P1–P8 have source changes recorded in `docs/CROSS_PLATFORM_PARITY_REGISTER_2026-10-30.md`. **Source delivery is not native QA.**
- The shared A4 Simulator PDF adapter is declared in source; newly added Expo Print/Sharing modules require dependency installation, native CocoaPods preparation, fresh iOS/Android builds and device verification.
- Current native selector optics, modal row, Copy/Move picker, widget/typography parity and web/PWA/Android rendering remain subject to separate runtime/user review where evidence has not been collected.
