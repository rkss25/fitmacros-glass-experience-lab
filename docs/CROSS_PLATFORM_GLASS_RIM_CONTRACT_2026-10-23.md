# Cross-platform Liquid Glass rim refinement — 23 October 2026

## Approved user intent

The web implementation is the user's visual validation surface, **not** the only target. One canonical glass-material vocabulary must cover **native iOS, web/Safari/installed PWA and Android fallback** while preserving the supported native material implementation on iOS.

**Thin specular rim.** Top AND bottom must each show one nearly edge-aligned, bright, hairline reflection. Each reflection runs across the straight edge and fades roughly halfway through both rounded corners, leaving NO outlined vertical sides or continuous ring. Brightness is local to the edge, not a wide glow. Shared fallback geometry is computed from the actual layout/radius by `glassRimPaths`, rendered by six SVG strokes with 0.8px top / 0.7px bottom lines, top/bottom corner gradients. The selected/solid-tinted glass variants use the same geometry but with reduced specular strength so they do not look painted or flashy.

**Subtle symmetric outer shadow.** One very small centered shadow around the whole glass silhouette, not a directional bottom drop shadow. On web it is `0 0 2.5px rgba(31,43,53,.15), 0 0 7px rgba(31,43,53,.04)`. On non-iOS fallback use low-opacity, zero-offset native shadow and minimal Android elevation. Shadows are outside, highlights are within the rounded edge. Neither should become a thick border or glowing halo.

**Native iOS remains genuine.** When `isGlassEffectAPIAvailable` / `isLiquidGlassAvailable` permit, keep real `GlassView` and `GlassContainer`. Do NOT paint the SVG rim or web shadow over system glass. Interactive native control and shared 285ms nav glide stay intact. If Reduce Transparency is enabled, keep a solid accessible fallback without decorative rim/halo.

**Applies to every actual shared glass surface.** Float/popup menus, translucent selection, action buttons, header action pill, bottom navigation shell/selected indicator, glass control pills. Opaque neutral cards and ordinary solid-colored semantic actions are NOT retroactively converted to fake glass. If a parent clips needed exterior shadow (animated pill), keep the parent's animation and place its shared halo outside an inner clipping container, rather than duplicating CSS effects per screen.

## Canonical implementation ownership

- `src/ui/glassRimGeometry.ts`: one pure size/radius path geometry function
- `src/ui/GlassSurface.tsx`: one platform gate; supported iOS true glass, other fallbacks shared six hairlines and centered halo; no alternate rim implementation
- `src/ui/Shell.tsx`: maintain header action-pill clipping through its 146→52px transition while exposing the same centered halo; bottom navigation already consumes GlassSurface and requires no duplicated treatment
- `src/ui/ModalPresentation.tsx`: remove previous heavy, directional, popup-only container shadow; rely on shared GlassSurface; remove direct rim from the **opaque** green save control

## Preservation and validation

Do not change pages, card surfaces, food data/curation, Food Details logic, chart/diary dates, modal close/gestures, 285ms bottom-nav movement, sticky header concealment, Apple native glass, accessibility, or app navigation. Test pure geometry, optically localized strokes, native gate and centered shadow, and browser chrome/modal presence (`tests/app/glassRimGeometry.test.ts`, `nativeGlassContract.test.ts`, floating nav and food-log browser suites). **Browser build/CI status, native-device evidence and user's visual acceptance are separate gates.**

**Workflow A exclusively:** one GitHub-managed coherent working copy, one guarded non-force commit directly to `rkss25/fitmacros-glass-experience-lab` main and its existing Vercel deployment. No branches, PRs, sandbox, Codex, extra pipeline, or `fitmacros-prod` modifications.

## Desktop Lab access — verified separate platform gate

On 23 October 2026 the Vercel Lab project has one production alias, `fitmacros-glass-experience-lab.vercel.app`, pointing at a READY main deployment. Vercel project settings show `ssoProtection.enabled=true` and `deploymentType=all_except_custom_domains`. A browser not signed into the authorized Vercel account may encounter Vercel Authentication instead of the desktop app. This is **not evidence of a React desktop layout failure** and does not authorize turning protection off. Request explicit consent before changing deployment protection. Once authorized, revisit desktop access and separate desktop UI runtime smoke testing. Desktop is defined via `isDesktopExperience('web',width>=1024)` with separate sidebar layout; do not collapse into the mobile shell to 'fix' an access restriction.
