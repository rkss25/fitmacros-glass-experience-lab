# Quick Search — native Liquid Glass grouping only

**Date:** 21 November 2026  
**Pinned starting main:** `c7d80f1910ebeff164da2d8ab05d428f99100592`  
**User evidence:** three real iPhone screenshots (Log Food resting dock, focused Search or Ask dock, and the native system bottom navigation) show that the Quick Search pill and its adjacent Scan/X button remain visually independent, whereas nearby iOS system navigation glass has a fluid shared-material effect. The user explicitly authorized ONLY glass material coordination, **not changes to layout, gaps, sizes, positions, typography, input behavior, focus, actions, scrolling or other screens**.

## Exact owner audit

- The Quick Search pill is already the canonical `GlassSurface variant="floating"`, which uses Expo `GlassView` with Apple's regular native glass when supported.
- The neighboring Scan/X control is `SystemGlassAction → GlassControl → GlassSurface → GlassView`; both are genuine iOS glass controls already.
- Their common parent was an ordinary `View testID="quick-add-dock"` with `flexDirection:'row'`, `alignItems:'flex-end'`, `minHeight:controlSizes.confirmation` and `gap:spacing.sm`. It did **not** coordinate the optical behavior.
- Apple's system `NativeTabs` is a separate native owner and is NOT changed or copied.

## Bounded implementation

1. The existing canonical `src/ui/GlassSurface.tsx` exports `GlassInteractionGroup`. It renders SDK 58's **native `GlassContainer`** if iOS supports genuine Liquid Glass and Reduce Transparency is off. Its only material-specific prop is `spacing` (the *visual glass interaction threshold*, not CSS/Yoga layout gap). Where native glass is unsupported or Reduce Transparency is on, it returns a plain `View`, forwarding exactly the original `ViewProps` and children. The wrapper adds **no** backing surface, border, opacity, animation, gesture or style.
2. Only `src/ui/LoggingModal.tsx` changes the original `quick-add-dock` row host from `View` to `GlassInteractionGroup spacing={spacing.md}`. The **existing row style is byte-for-byte unchanged**: same flex direction, align-items, minimum height and `gap:spacing.sm` (8pt). The merge threshold is 12pt, selected to let 8pt-adjacent native glass views optically interact while keeping actual hitboxes, gaps and sizes unchanged.
3. The original children are untouched: exactly one `GlassSurface` wrapping the one persistent native UIKit-backed multiline editor, the existing `SystemGlassAction` switch between Scan and X, Plus/Mic/Ask controls, and their callbacks. The existing dock and keyboard geometry remain untouched.

This uses the existing shared glass material architecture; it is NOT a custom shader, fake bridge between two glass shapes, extra translucent wrapper or custom animation. No changes to `NativeTabs` or other glass consumers. The result may visually differ from UIKit's native tab bar because the tab bar internally owns its own glass layout and gestures.

## Tests and evidence gates

Focused source assertions cover: one `GlassInteractionGroup`, one unchanged pill `GlassSurface`, one Scan/X `SystemGlassAction` host, exact existing row-style tokens, identical controls and actions, no new background, no extra docking owner, and a reduced-transparency/unsupported-glass plain-`View` fallback. `scripts/verify-ios-only-source.mjs` owns a regression against accidentally removing the grouping.

**SOURCE CHECK only:** GitHub comparisons and text/structural assertions do not verify native Expo/Swift compilation, real-world liquid merging, press/hold feedback, iPhone visual refraction, or accessibility. Run `npm run ios:doctor`, `npm run typecheck`, `npm run lint`, `npm run test:app`, then the existing `bash ~/install-fitmacros.sh` Xcode Release/device install. On the real iPhone, compare resting Scan and focused X against the prior screenshots: verify natural connected fluid material (not forced permanent attachment), no spacing/sizing jumps, preserved 16pt keyboard margin, same four-line text behavior and actions, and no visual regression under Reduce Transparency. If genuine merging is absent, verify Expo's native GlassContainer view-hierarchy handling before applying any workaround; do not adjust layout as a substitute.

**Authoritative API:** https://docs.expo.dev/versions/v58.0.0/sdk/glass-effect/ — `GlassContainer` groups neighboring `GlassView` materials and `spacing` controls when glass elements start merging. No new dependency required; the repo already uses `expo-glass-effect ~58.0.5`.
