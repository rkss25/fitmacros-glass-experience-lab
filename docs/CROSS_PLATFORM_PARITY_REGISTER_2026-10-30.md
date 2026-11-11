> **HISTORICAL / NOT CURRENT VISUAL AUTHORITY (11 November 2026).** This document records an earlier source audit, design experiment, status or implementation. It does not override the user's newer [native-first, shared premium experience architecture](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), active [shared UI rules](SHARED_UI_EXPERIENCE_CONTRACT.md), or current [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). In particular, old fallback glass imitation, 1.13x bloom, 190ms dwell and premature visual lock-tests are superseded. Preserve factual historical evidence; inspect live code and later user approvals before implementing.

# Cross-platform interface parity register — 30 October 2026

**Approved comparison:** native iOS screenshots versus mobile web screenshots, with the explicit product rule that non-Liquid-Glass interface semantics should remain coherent across iOS, Android, desktop/mobile web and installed PWA. Responsive layouts may adapt, but visual purpose and selected-state meaning must not change by accident.

**Baseline:** `764c42b2f2ca6cd2f091cf24718caf3ce0e7fc51`.
**Status:** Source-delivery and outstanding verification ledger; **not independent design authority**. Consult `docs/SHARED_UI_EXPERIENCE_CONTRACT.md` for current semantic rules and the newest explicit user approval before changing visuals. Workflow A / guarded direct-`main`; do not infer native visual PASS from a source milestone.

| ID | Discrepancy | Verified source / evidence | Current source / validation status |
| --- | --- | --- | --- |
| P1 | Selected Weekly text uses green in native period tabs, neutral ink on web | `NativeScrubTabs.ios.tsx` vs `app/metric.tsx` | **Source corrected:** neutral text for period mode; bottom main navigation retains its existing active accent |
| P2 | Widget Manager interior dividers curve in web instead of remaining straight | `WidgetManager.ReorderRow` had an individual 12pt rounded+clipped rectangle around each row despite one parent card | **Corrective source:** rectangular opaque rows with straight 1pt separators; moving-row temporary fill separately keeps its 12pt rounded corners. Shared parent retains outer rounding; device/browser review pending. |
| P3 | Selected date presents as “Fri, 30 Oct 2026” on native versus “Fri, Oct 30, 2026” in browser | `app/metric.tsx` previously used environment-specific `toLocaleDateString(undefined,...)` | **Batch 3 source corrected:** one explicit existing app `en-US` date convention via shared `formatSelectedMetricDate` in `periodNavigation.ts`; native/browser visual checks pending |
| P4 | Period tab overall height is 44pt on native and 49pt on web | `app/metric.tsx` platform branches | **Source corrected:** 44pt track for web and iOS, 40pt inset neutral selection and 44pt web touch hitboxes; non-iOS spring/glide preserved |
| P5 | Insights widgets use native 190/194pt versus browser 174/180pt | `MetricTile.tsx` | **Batch 2 source corrected:** shared compact heights 174pt (regular) / 180pt (combined), 103pt combined chart; visual/device acceptance pending |
| P6 | Widget labels/value descriptions use platform-specific font sizes | `MetricTile.tsx` | **Batch 2 source corrected:** compact semantic `widgetText` roles; values remain 23pt/28pt and global typography untouched; visual/device acceptance pending |
| P7 | Chart axis/labels use platform-specific text sizes | `TrendChart.tsx` | **Batch 2 source corrected:** shared `chartText` axis roles; visible-axis tick density and selected-point accents unchanged; visual/device acceptance pending |
| P8 | Simulator action says Share Outlook on native, Export PDF on web | Existing shared `simulatorPrintHtml` A4 report and Expo SDK 57 file-print/share APIs | **Native PDF source implemented:** one `Export PDF` label and canonical A4 HTML report across platforms; web prints, iOS/Android generate and share a PDF. New native dependencies require local install/Pods, rebuild and device QA before acceptance |
| D1 | Native and browser Streak numbers differ (40 vs 41) in screenshots | Same `metricDaily` streak calculation everywhere; deterministic generated demo history deliberately skips day 41 and local demo records are stored independently per platform | **Shared calculation source verified:** 40 prior days vs 41 when a current-day log exists. Actual device/browser stored records were not accessible; data equivalence remains pending, no calculation change authorized |

## Batch 1 authorized and implemented in candidate source

P1, P2 and P4 only: same content appearance and control density between iOS and web, without touching native Liquid Glass, other navigation, selection semantics, widget ordering or domain data. Existing neutral selection fill is reused. `tests/app/crossPlatformParityBatch1Contract.test.ts` asserts the shared semantic behavior and previous source errors.

**Do not treat source correction as visual acceptance.** Confirm web mobile/desktop/PWA and iOS with actual rendering, dark mode, 44pt hit targets, row reorder and VoiceOver. Tests not executed and native/browser QA not performed must be reported as **NOT TESTED**. Later parity work requires a separate approved batch and its own bounded source review.

## Batch 2 — approved compact widget/chart parity (source implemented)

**Authorized next batch:** P5, P6 and P7 following the first accepted parity batch. Base main: `354111309d924e1abbaa87babfa4c55f1f5a879c`. The canonical shared owners are `MetricTile.tsx`, `TrendChart.tsx` and the established `tokens.ts`.

- **P5:** Remove native-only heights (190/194pt) and macro-chart override (112pt) and use the existing shared compact card heights of **174pt regular / 180pt combined**, with the existing 103pt macro chart, on every platform. Preserve the independent 112pt daily goal card.
- **P6:** Introduce *widget-specific*, not global, semantic type sizes: title 15pt, supporting 12pt, unit 12.5pt, micro legend 11.5pt. Keep prominent 23pt/28pt values, macro color semantics, card layout and accessible text labels. Remove platform-specific metric text size branches, not all platform adaptations.
- **P7:** Use compact chart Y 11pt, ordinary Y 12pt and X 12pt everywhere. Keep axis calculations, month/year tick sampling, all selection meanings, responsive `Insights` column widths and colors (including the intentionally green selected chart point) unchanged.
- **Protection:** Do not modify Liquid Glass, nav or modal styling, widget order or data aggregation, persistent records, date formatting, Simulator export, or Streak values. P3/P8/D1 remain pending.
- **Evidence:** Targeted source invariants and candidate review only; no unexecuted TypeScript, browser, native/device, VoiceOver, or visual check is a PASS. Recheck cramped screens, large text settings, dynamic type and clipping when real runtimes are available.

The earlier global typography migration remains explicitly rejected. Consistency means matching semantic roles and density, not increasing every text size.

## Batch 3 — date display correction, Simulator capability audit, Streak determinism (30 October 2026)

**Approved continuation:** P3, P8 and D1 from the prior audit. Base checkpoint `4373a928b1113285a780f84531823a4afefc15e1`.

- **P3 implemented:** The Metric detail Selected date uses `formatSelectedMetricDate` from existing `src/ui/periodNavigation.ts`, fixed to the same `en-US` convention as `formatLogDate` and period range labels. The UTC ISO date remains the underlying value; display-only differences between device locale settings no longer alter the order of month/day. Ordinary short-weekday and Yearly month/year formats preserve prior content and timezone semantics.
- **D1 verified at source:** `metricDaily` is used by the metric detail/Insights on every platform; `generateDemoHistory` deliberately excludes daysBack multiples of 41, while `DemoProvider` adds saved device-local changes via `AsyncStorage`. In the same 2026-10-30 synthetic fixture, 40 consecutive historic days produce 40 and adding an entry on 30 October produces 41. This demonstrates a sufficient data explanation for the screenshots **without proving either actual environment's saved entries**. No reset, state sync, streak math, or history edits are authorized.
- **P8 historical Batch-3 capability blocker (subsequently addressed in source):** Browser exported the existing A4 HTML report through its print dialog. Native displays *Share Outlook* because it only shares a plain-text summary, not a PDF. Replacing the native label with *Export PDF* would be misleading; replacing web PDF with text would violate the approved Simulator PDF contract. Expo SDK 57 documents native `expo-print` and `expo-sharing` for PDF creation and file sharing, but neither is a declared dependency and native Pods are pinned. This batch therefore does **not** claim parity or silently install native libraries without a native build/verification path. The existing truthful actions are preserved. **Remaining product-quality gate:** implement and verify native PDF from the same `simulatorPrintHtml` scenario/result source, with a safe dependency/Pods update and iOS/Android device testing.
- **Evidence:** New `tests/app/crossPlatformParityBatch3Contract.test.ts` covers date formatting, cross-platform same-data Streak determinism, and the present export capability boundary. Any unrun local tests or native/browser visual checks remain NOT TESTED.

Nothing in this batch changes native Liquid Glass, platform navigation, FixedModal, persistent state, nutrition math, Simulator scenario calculations, or report output.

## Native Simulator PDF delivery — 30 October 2026

**Explicit user approval** of the remaining P8 work after Batch 3. Baseline GitHub `main` `f4a0f614eb80d61d1225e9ea01bacf4281183dcb`.

- Canonical report remains **`simulatorPrintHtml`** with the existing A4 layout, scenario/projection/summary/influences/expanded guide and simulation-only disclaimer. No second calculation or guidance path.
- The new **`src/ui/simulatorPdfExport.ts`** is the single cross-platform export adapter: web retains a PDF-capable print dialog; iOS/Android use Expo Print to generate a real on-device A4 PDF at 595×842 and Expo Sharing to open the native file-share/save sheet. File URI, page count and sharing availability are checked; failures surface to the user rather than silently falling back to text.
- `app/simulator.tsx` invokes this shared adapter with the **same screen scenario outputs**, shows the same `Export PDF` action on all platforms, guards repeated requests and reports errors accessibly. The existing `MatteAction` is retained. It uses `immediate` so web pop-ups originate from the actual tap, not a delayed callback.
- SDK 57 matched declarations: `expo-print ~57.0.2`, `expo-sharing ~57.0.24` (official Expo SDK 57 package versions, verified 30 October 2026).
- **Native integration is incomplete until local build:** `ios/Podfile` already autolinks Expo modules; `ios/Podfile.lock` is generated and is deliberately not edited by hand in Workflow A. From the user's real GitHub-connected Mac checkout, install the new npm dependencies, run `npm run ios:prepare` to perform `pod install` and approved Xcode mods, then rebuild/install native iOS. Android likewise needs a new native build. Confirm the resulting native project and any generated lockfile changes separately before treating the release gate as passed.
- Verify web print A4, native iOS/Android PDF creation, multi-page layout, system share Save to Files/open, cancellation and error handling, no duplicate dialog on repeated taps, preservation of scenario inputs and values, and VoiceOver. No unrun check is a PASS. This is a **source delivery checkpoint**, not a claim of native device acceptance.

## User-requested visual corrective — 30 October 2026

- **Native bottom navigation:** Prior `764c42b2` reused the bottom safe-area inset horizontally, narrowing the capsule while leaving its vertical position unchanged. Restore 12pt left/right side gaps and lower the entire nav/Plus assembly 6pt with a 12pt bottom-clearance floor. Preserve 65pt capsule, 62pt native scrub, 62pt Plus, icons, optics, gestures and every non-iOS branch.
- **Widget Manager:** Prior `35411130` removed rounded moving-row background feedback when straightening dividers. Keep the actual row opaque/rectangular and separators straight, while restoring the 12pt radius **only** on its temporary reorder fill. No timing, reorder, add/remove, or other press changes.
- **Evidence:** Static source checks can verify these bounded changes. iOS corrective rendering, dark mode, Reduce Motion, VoiceOver, and other platform visual parity are **NOT TESTED** until users run them.

## Approved light-silver optical/nav refinement — 30 October 2026

| Role/owner | Equivalent consumers | Shared baseline | Intentional adaptation and rationale | Checks | Runtime evidence |
| --- | --- | --- | --- | --- | --- |
| `tokens.ts` neutral silver + `GlassSurface` | Widgets, opted-in matte rows, selector fills, dark/light themes | Translucent light-silver selection; opaque matched press material; clear low-alpha silver native tint | Accent/danger, glass shine and neutral confirmation lightening remain separate; no new fill roles | Source asserts light/dark, palette and negative no-feedback paths | Native/web/Android/PWA: NOT TESTED |
| `Shell.NavBar` + `LiquidPlusAction` | Four main mobile routes and Plus; native iOS vs fallback | Native capsule 58pt / scrub 54pt / Plus 58pt; 7pt gap; 15–20pt width-dependent gutters, independent bottom safe area | Curved iPhone edge fit; web/PWA/Android remain 65pt/62pt/62pt with 9pt gap | Native-only geometry, 44pt minimum tab touch area, no non-iOS resizing | iOS device: NOT TESTED |
| `NativeScrubTabs.ios` + `SlidingSelectionFill` | iOS main nav and metric period tabs | Bottom rest 42pt pale silver pill; clear silver lens overlay, 1.5x horizontal engaged and bounded maximum ~1.775x between tabs | Only bottom receives elongated optics; period tabs retain prior treatment; reuse native GlassView, existing UI-thread gesture owner, Reduced Motion/Transparency fallback | Source tests assert lens layering/guardrails and no new motion or routes | iOS refractive optics/gesture: NOT TESTED |

The user's Foodnoms screenshot is a visual reference, not evidence that the delivered native runtime matches it. This batch explicitly supersedes the older 12pt-side/65pt-capsule measurements recorded above; those previous corrections remain historical evidence.

## Superseding native device-feedback corrective — 30 October 2026

The user rejected the reduced 58pt/54pt/58pt navigation and the apparent pointed/oval enlarged selector from commit `70c96b6`. This *newest* corrective restores the earlier 65pt/62pt/62pt navigation and Plus, 9pt gap and 12pt symmetric horizontal margins, then lowers the whole iOS assembly by another 4pt (bottom inset minus 10pt, minimum 10pt) without touching width. The resting lens remains pale-silver and 42pt high. Interaction changes actual lens width and height rather than nonuniformly scaling a rounded geometry, with circular pill ends and a native clear/silver GlassView material. The engaged lens is taller than the capsule (~79pt nominal), while icon/label dimensions stay unchanged; only the active destination is accent. The Foodnoms visual reference emphasizes edge refraction, but the underlying native system determines optical fidelity. **Actual device refraction, tap/scrub/hold performance, reduced settings, accessibility, and perceived shape are NOT TESTED until a fresh install and recording.** iOS metric period controls and all non-iOS navigation geometry remain unchanged. Previous checkpoints above are historical, not a direction to reshrink the nav.

## Three-state native selector correction — superseding prior 42pt rest, 30 October 2026

- **Evidence:** User screenshots show 42pt rest is undersized; a single `engaged` predicate incorrectly makes quick taps as tall as holds. Those are confirmed defects in the previous source and presentation.
- **Bounded source:** `NativeScrubTabs.ios.tsx` differentiates rest (58pt), quick tap (58pt tall, 1.16x width with `withSpring` glide), hold/scrub (72pt tall, same 1.16x width), with spring relaxation/release. `GlassSurface.tsx` adds an optional native transition duration used at 0.28s only by bottom navigation; metric period remains 0.12s. Hold and drag use one gesture/selection owner; long-hold release cannot activate twice. Main 65/62/62pt navigation, position, labels, Plus, other platforms, shared neutral colors, and charts are untouched.
- **Verification:** Tests and static source checks establish intended code only. Real iOS tactile/optical quality, side and upper refraction, spring smoothness, long-hold selection, scrubbing, Reduce Motion/Transparency, VoiceOver and dark-mode **NOT TESTED** until real-device QA. No source-level guarantee of exact Apple GlassView optical highlight placement.

## iOS screen-recording corrective: optical layering and selection lifecycle — 30 October 2026

| Owner | Confirmed regression | Source-level correction | Cross-platform limit | Runtime evidence |
| --- | --- | --- | --- | --- |
| `NativeScrubTabs.ios.tsx` | GlassView above glyphs blurred and duplicated icons/labels; destination accent changed ahead of lens; pan-start teleported to absolute touch | Move native selection under glyph row; track accent through UI-thread nearest-slot reaction; choose route only on completed spring; track pan translation from lens position; guard router sync while waiting for route update | iOS bottom only; period tab route/animation kept | iOS device NOT TESTED |
| `GlassSurface.SlidingSelectionFill` | Resting silver was unmounted immediately when motion began, creating a discontinuity | Keep flat silver layer mounted in clear mode and animate **only that separate layer** from opacity 1 to 0.14 while native clear material transitions; no animated-opacity ancestor of GlassView | Non-clear period and other selectors continue prior behavior | iOS device NOT TESTED |

This supersedes historical directions above that call for glass *over* the tab artwork. The intended refraction is naturally concentrated on the glass boundary and underlying capsule background, **not** the icon glyphs; native Apple optics still require actual iPhone review. Full-size nav, Plus, light-silver palette, accepted tap/hold shapes, existing access semantics, other platforms and business logic are preserved.

## 31 October 2026 — isolated native system-tabs optics pilot

| Owner | Consumers / baseline | Platform-specific reason | Tests/evidence | Status |
| --- | --- | --- | --- | --- |
| `app/native-tabs-pilot/_layout.tsx` | Four **sample-only** Logs/Insights/Library/Simulator destinations, using SDK 57 `NativeTabs` and SF Symbols; opened from iOS Pages | Real UIKit tab selection/lens and animation instead of a fake stretched `GlassView`; goal is pill shape in **tap AND hold** | Source static contract test; iOS executable build, actual pill/hold/scrub, dark/accessibility **NOT TESTED** | Pilot source only, not production migration |
| `src/ui/Shell.tsx` and `NativeScrubTabs.ios.tsx` | Four existing real destinations + independent Plus, metric period control; exactly unchanged | System native bar does not offer the same arbitrary 65pt capsule/adjacent Plus geometry; must not change functionality until explicit integration approval | Negative test protects production nav and Plus | Production unchanged |
| Android/web/PWA native pilot fallback | Existing navigation and content remain unchanged; experimental pilot entry iOS-only | Genuine iOS Liquid Glass is native-specific | Native pilot route has safe Stack fallback on other platforms, hidden entry in Pages | Runtime NOT TESTED |

Reference: `docs/NATIVE_SYSTEM_TABS_PILOT_2026-10-31.md`. No plus behavior or domain calculation changes. Static checks are not user visual acceptance.

## 31 October 2026 — live native system navigation supersession

| Ownership | Current implementation | Platform difference and guard | Evidence |
| --- | --- | --- | --- |
| iOS bottom tabs | `app/(main)/_layout.ios.tsx`: four real Expo Router SDK 57 `NativeTabs.Trigger` routes | UIKit owns optical selection and motion. No JS spring/GlassView simulated selector. System native tab bar geometry differs from former manually sized capsule. | Source only; device NOT TESTED |
| Plus | `NativeTabs.BottomAccessory` + `LiquidPlusAction.ios.tsx` | Same logging callback/hold suppression, separate from tab destinations; native regular placement is above tab bar; slight press scale (1.04×). | Device geometry/feedback NOT TESTED |
| Period | `NativePeriodTabs.ios.tsx` `@expo/ui/community/segmented-control` | Native SwiftUI control, 44pt; known Expo segmented-glass limitation means exact tab-bar optics cannot be promised. Non-iOS neutral fallback unchanged. | Device glass/animation NOT TESTED |
| Web/PWA/Android | `app/(main)/_layout.tsx` + previous `Shell` | Current four routes and Plus remain available; original JS navigation/metric period track stays. | Regression runtime NOT TESTED |
| Removed | Both iOS native pilot routes, shared pilot visual components and their Pages links | No user data, app screens or domain logic removed | Source deletion verified |

Earlier entries in this register describing custom iOS `NativeScrubTabs` as active are superseded; do not use their old numeric lens acceptance rules as current. See `docs/NATIVE_SYSTEM_NAVIGATION_INTEGRATION_2026-10-31.md`.

## 31 October — corrective recovery Batch 1 source ledger (supersedes prior visual acceptance assumptions)
| Role / owner | Consumers | Shared baseline and platform reason | Fallback/protected behavior | Evidence |
| --- | --- | --- | --- | --- |
| Matte press, `useMattePress` | `MetricTile` daily/Insights + `MatteAction` opt-in rows/options | Same approved one-plane silver darkening, iOS 60ms and other-platform 150ms minimum; reset on touch cancel, lost press-out, app background/focus loss | Persistent selections remain intentional; no new fills, fonts or transforms | Scoped source assertions; actual iOS/web/Android/PWA interaction NOT TESTED |
| Glass press, `usePressPop` | `GlassControl`, Plus, header actions, flat icon owner | iOS native `GlassView` preserved; 1.03x glass action and subtle 1.03x/1.025x persistent header parent growth, Plus 1.04x; AppState/touch recovery | Existing non-iOS material/animation and Reduce Motion; no opacity animation over native glass | Scoped source assertions; true motion and on-device cancellation NOT TESTED |
| Navigation/period controls | Same live NativeTabs/Expo segmented components | **No code changes in Batch 1**; user rejected replacement UI | Recovery requires separate approval, do not claim acceptance | Source boundary checked, visual FAIL by user report, native crash unknown |

## 31 October — corrective Batches 2/3 (current source)
| Role | Consumer | Baseline restored | iOS exception | Evidence |
| --- | --- | --- | --- | --- |
| Four main destinations | Shell, (main) Slot | Original Lucide icon identities, labels and accent semantics; 65pt/62pt capsule, adjacent Plus, 9pt gap, 12pt gutters | NativeGlassTabs uses Apple real GlassView selection under glyphs; no NativeTabs/BottomAccessory | Source contracts updated; device geometry/optics NOT TESTED |
| Metric periods | NativePeriodTabs and app/metric | 44pt neutral Weekly/Monthly/Yearly; chart/date math untouched | NativeGlassTabs shares native refractive material, translational motion only | Source contracts updated; iPhone period motion NOT TESTED |
| Native stability | Root Stack, logging provider and secondary routes | No new route or domain work | Remove rejected native navigation/period mounts and competing accessory lifecycle | Crash stack unavailable; native runtime NOT TESTED |

## 31 October newest user-locked native optics corrective (supersedes earlier custom-selector entries)
| Role | Canonical consumer | iOS true native owner | Web/PWA/Android | Evidence |
| --- | --- | --- | --- | --- |
| Bottom nav optical motion | Main NativeTabs and four unchanged routes | UIKit NativeTabs with original Lucide icon template PNGs | Existing Shell capsule/Plus and silver slide | Exact code and Vercel gates; optical/device QA NOT TESTED |
| Independent Plus | NativeTabs.BottomAccessory | SwiftUI glassProminent Button and native spring, hold-release suppression | Existing LiquidAccentAction | Native placement above/inline may differ; device QA NOT TESTED |
| Metric periods | NativePeriodTabs and app/metric | SwiftUI native Expo segmented control 44pt | Existing neutral 44pt silver track | No chart or date math change; device QA NOT TESTED |
| Compact accent/Check | GlassControl solidAccent | React Native 44pt Pressable/GlassSurface with real native interactive GlassView; never SwiftUI Host in modal header | Existing RN feedback unchanged | Source corrected after screenshot; iPhone centering/feedback NOT TESTED |
| Header glass | Shell persistent header | Native interactive GlassView, no manual parent scale | Existing bounded custom motion | Device native QA NOT TESTED |

The previous 31 October custom Slot/NativeGlassTabs rows were a rejected source checkpoint, not accepted UI; never cite them as the current implemented owner. Exact UIKit optical fidelity takes precedence over unsupported adjacent iOS accessory geometry.

## 31 October 2026 — Current SDK58 prominent native Plus recovery
| Role | iOS SDK58 canonical implementation | Web/PWA/Android | Evidence |
| --- | --- | --- | --- |
| Four destinations | Actual UIKit NativeTabs with original Lucide template icons and labels; native selection glass unchanged | Existing Shell assembly unchanged | Source asserted; iPhone visual QA pending |
| Plus / Log Food | **One iOS27 prominent disabled native trigger**, original-color white Plus on #16A34A accent-green circular image (60pt 1×/2×/3×), prevents selection; tabPress prevented event opens existing logging modal. **No BottomAccessory** and no additional full-width glass row | Existing independent accent Plus remains | SDK58 native code + source contracts; Xcode27/device event, tint/geometry acceptance pending |
| Metric period | Existing native SwiftUI Expo UI segmented control unchanged | Neutral 44pt fallback unchanged | Native device pending |
| iOS build | SDK58 matching Expo dependencies + tracked SceneDelegate Swift and scene manifest | Aligned SDK58 shared dependencies; no screen redesign | TypeScript/web build separately; Xcode native, Pods and device NOT TESTED |
