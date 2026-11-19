# FixedModal glass bar vertical centering — 19 November 2026

**Pinned main:** `2f5194c200a3c489459cd906ab2428f7748299f2`.

## Real iPhone feedback — authoritative

The user clarified that the issue was **not the scroll-content initial offset, modal height, section gap, or overall fade extent**. When scrolling, the visible native Liquid Glass **bar itself** ended almost immediately below the X and Check buttons, even though there was comfortable space above them. The buttons must be vertically centered *within that glass bar*, with **equal spacing above and below**, as a shared fixed-sheet rule.

## Root cause and exact correction

The source already defined a fixed modal header of `IOS_FIXED_MODAL_HEADER_HEIGHT=78` and native action buttons of `HEADER_ACTION_SIZE=44`, centered by the existing row's `alignItems:'center'`. The corresponding ideal clearance is `centeredHeaderOffset(78,44) = (78-44)/2 = 17pt` above and below.

However, `NativeFixedModal` was forcing the actual native `GlassView` material in the shared `EdgeBlur` to `glassHeight={headerHeight-16}`, i.e. **62pt**. That produced approximately **17pt above the controls and only 1pt below**, because `62 - 17 - 44 = 1`. The user-visible screenshot accurately reflected this asymmetry.

**Fix:** `src/ui/ModalPresentation.tsx` now passes `glassHeight={headerHeight}` to the **existing, single** top `EdgeBlur`. That makes the real glass material 78pt tall, perfectly matching the native header and the centered action row. The existing optical fade continues smoothly to `scrollChrome.fadeBottom=106` outside the visible glass bar, without introducing another rectangular material layer.

This is a **single shared-owner prop correction**, not a new component or independent visual treatment. The existing `centeredHeaderOffset` function is used in the regression test to prove symmetrical inset geometry.

## Preserved

- Native fixed `BottomSheet` detent, modal width, position, corner shape, status-bar spacing, header row height, controls, title and scroll position behavior
- Existing content start 94pt, optical fade extent 106pt, top-only scroll gating, no bottom glass/gradient/footer
- Library seamless scrolling, Log Food section heading rhythm, Quick Search 48pt glass controls, side/resting padding and 16pt keyboard gap
- No new backgroundColor, black filled border, extra glass view, or styling and behavior changes on other screens

## QA

Source regression contracts now demand `glassHeight={headerHeight}`, reject the former `headerHeight-16`, and verify `centeredHeaderOffset(78,44)===17` and the matching lower clearance. Corresponding source doctor assertions are updated.

**Not yet validated:** actual iPhone/Xcode native rendering, scroll-induced optical material transition, light/dark appearance, contrast or accessibility. Screenshot acceptance requires that in Edit Goals **the X and Check controls visibly have the same top and bottom padding inside the glass bar**, with no abrupt cutoff immediately below the buttons and no extra material at the bottom.
