**31 October 2026 CURRENT USER-LOCKED NATIVE OPTICS RECOVERY: The previous custom Slot + NativeGlassTabs change is rejected because it removed the approved UIKit NativeTabs tab-bar glass animation and SwiftUI segmented period movement. Restore those exact native owners, using template PNGs of the four original Lucide icons, plus actual SwiftUI glass/glassProminent buttons for eligible iOS actions instead of artificial scale animation. The system BottomAccessory may sit above the bar; side-by-side geometry cannot be guaranteed without losing system optics. iPhone runtime/visual acceptance remains NOT TESTED. See docs/NATIVE_GLASS_EXACT_NATIVE_RECOVERY_2026-10-31.md.**

# Native iOS corrective recovery — Batches 2 and 3
Date: 31 October 2026
Base: `5ff8925d94620dc63a8ac9af82697732f238119b`
Delivery: Workflow A, one pinned-source candidate and one guarded non-force main fast-forward.

## Approved issue-by-issue correction
**Issue 1, bottom navigation:** NativeTabs and NativeTabs.BottomAccessory cannot guarantee the product-accepted geometry. They also substituted SF Symbols and placed Plus in the iOS system accessory. Replace the iOS `(main)` group navigator with `Slot` (same four routes), and re-enable the persistent `Shell` bar for the four main routes. Preserve NotebookPen, BarChart3, BookOpen and FileSliders, approved accent-selected icon/label, 65pt capsule, 62pt tab controls, separate 62pt accent Plus, 9pt adjacent gap, 12pt side gutters and `max(insets.bottom-10,10)` iOS positioning. Keep logging context, route replace, secondary screens and modal suppression. This restores fitmacros structure, not the rejected native system tab layout.

**Native material and motion:** `NativeGlassTabs.ios.tsx` is the single small selection owner for the restored bottom capsule and 44pt period track. Its `SlidingSelectionFill` uses Apple's genuine `GlassView` via `expo-glass-effect`; it does NOT draw CSS/JS refraction, opacity-fade `GlassView`, or scale/stretch a custom lens. Reanimated translates the real material along the track, with a restrained bounded spring and pan gesture, and commits routing once on selection settle. Icons and labels remain in a separate foreground plane to avoid refraction/blur of glyphs. Respect Reduce Motion, input cancellation, vertical scrolling and selected semantics. Because the system tab bar's private interaction choreography is unavailable to an app-owned capsule, **exact UIKit UITabBar optical animation parity is NOT VERIFIED and cannot be promised from code**. Native material is authentic; source-level restoration is the delivery, not user acceptance.

**Issue 2, period tabs:** `NativePeriodTabs.ios.tsx` replaces the SwiftUI community segmented picker with the same `NativeGlassTabs` owner in `mode="period"` at height 44pt. Weekly/Monthly/Yearly remain neutral and controlled by `app/metric.tsx`. Existing period/date state reset, chart calculations, selector layout and other-platform fallback stay untouched.

**Issue 5, native stability:** Removing the post-migration NativeTabs and segmented-control mounting paths reduces suspected route/accessory ownership collisions. No physical-device crash stack was supplied, so no root cause can be confirmed. The root Stack/provider/logging placement is unchanged. `@expo/ui` remains installed without a currently mounted period consumer; remove the dependency only after a complete dependency/lockfile audit if independently authorized.

## Ownership and exceptions
| Role | Shared source | iOS capability | Other platforms |
| --- | --- | --- | --- |
| Main navigation | Shell/NavMotionProvider, four unchanged routes | Slot + NativeGlassTabs, native real glass material inside approved geometry | Existing Shell bar/indicator unchanged |
| Plus | LiquidPlusAction | Separate accent-filled native GlassView, existing hold/tap suppression | Existing accent-action implementation unchanged |
| Period | app/metric, NativePeriodTabs | Compact 44pt NativeGlassTabs, neutral labels and real glass selection | Original 44pt flat silver period glide unchanged |
| Matte/glass feedback | Batch 1 press hooks | Shared cancellation, native material growth/recovery | Original palettes/semantics and bounded feedback unchanged |

## Regression and evidence
- Candidate file checks: exactly four unchanged app routes; no extra tab bar, no fifth action; authentic `SlidingSelectionFill` native glass material, no custom refraction/stretch, controlled selection and cancellation, corrected geometry, unchanged chart/domain files; retired native-system assumptions in tests and parity validators replaced.
- Executable: require actual TypeScript, zero-warning ESLint, web export and relevant app parity tests if an execution environment is available; Git-linked Vercel is an independent verification after publication.
- Pending real-device acceptance: initial iOS boot, tap/hold/scrub/drag interruption and natural glass settling, tab/period state sync, Plus logging, repeated navigation and secondary routes, camera/voice/modal opening, iOS light/dark, Reduce Motion/Transparency, VoiceOver, app background/resume and 20-minute soak. Cross-platform rendered QA and Android device evidence are separate.
- Native crash recovery cannot be classified PASS without an Xcode/device crash log and an actual iPhone run. If exact UIKit `UITabBar` optical animation differs from the new native-material capsule, user optical approval is required before calling that criterion passed.

Source changes do NOT modify `fitmacros-prod`, native dependency manifests, Firebase, data persistence, Simulator calculations, chart styling or the approved header scroll motion.

## Post-publication lint corrective
The first Batches 2/3 deployment failed under `react-hooks/refs`: two `Gesture.Pan` callbacks indirectly captured React `useRef` hold/commit guards. Updated these guards to Reanimated `useSharedValue` with `.get()/.set()`, matching existing UI-thread ownership while retaining the same tap/hold/one-commit semantics. Added a focused negative regression test. Verify the next exact Vercel SHA separately; native crash and optics remain untested.

## Test-hardening correction
Negative regression assertions now match mounted JSX native-tab constructs (e.g. `<NativeTabs`), rather than matching explanatory documentation/comments containing the word. This preserves the prohibition on reintroducing the rejected navigator without making source tests fail on harmless comments. No UI/source behavior changed in this correction.
