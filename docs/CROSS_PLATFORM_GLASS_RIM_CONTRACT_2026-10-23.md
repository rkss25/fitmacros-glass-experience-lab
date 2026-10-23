## Most recent authorized refinement — period navigation is NOT outer glass

The user changed the period navigation contract during implementation, **before commit**. This decision overrides the above older general glass list specifically for these two components:

- **Date-range period navigation** (`src/ui/PeriodNavPill.tsx`, previous/next and range label) is an ordinary quiet **flatCardSurface** control. No GlassSurface, reflective rim, background blur, native GlassView, or exterior halo.
- **Weekly / Monthly / Yearly period tabs** (`app/metric.tsx`) have a **flat neutral track**, and **ONLY the sliding selected highlighter is actual shared glass**, `GlassSurface variant="tabHighlight"` (a softly translucent 14px-blur fallback; actual native clear GlassView where supported). The track never receives a rim or shadow. The highlighter remains glass when stationary and while moving, overriding the earlier discussion-specific 'flat period-tab highlighter at rest' rule.
- **Bottom navigation is DIFFERENT**: its exterior stays unified `GlassSurface variant="navigation"`, and its highlighter is `SlidingSelectionFill`, flat at rest and genuine native iOS glass only during movement. Web/Android bottom-nav selection remains flat at all times.
- All other previously approved controls, including floating menus, glass-wrapped icon actions, accent-colored Check/+ and date selection, remain under their respective material roles. Calendar date selection green fill is distinct from **date-range period navigation** and retains accent-matched rim.
- Update tests and mirrored skills to avoid resurrecting glass on either period track or date-range nav. Scope remains Lab only, Workflow A one guarded direct-main commit.

## Approved unified material correction — 23 October 2026

The user approved this contract after comparing a popup against bottom navigation, header action pills and selected tabs on mobile web. This section supersedes any conflicting earlier text about selected highlighters also receiving permanent glass/rims.

- **One shared optical material**: `GlassSurface` owns neutral floating, popup, quiet, navigation and solid accent glass. Rims use the same size-aware top and bottom paths with a very fine dark-backed/bright hairline and fading corner gradients; halo is tiny and symmetric. `navigation` reduces white alpha slightly to **0.78** while retaining diffusion. The header action pill's outer animated wrapper owns the halo, while its inner glass has `halo={false}` to avoid duplicate elevation. The inner content clips; the shared rim remains visible. Bottom nav and period-nav outer wrappers likewise clip inner content only.
- **Flat selection at rest**: `FlatSelectionFill` owns the unchanged silver-gray fill without rim, background blur, highlight or shadow. Cancel/Delete action surfaces reuse this fill; Delete remains red in text, not destructive-colored fill. Web/PWA/Android highlighters remain flat *even while sliding*.
- **Native-only moving selection**: `SlidingSelectionFill` swaps to actual native `GlassView` with clear style only while an existing nav/period animation is active, and returns to `FlatSelectionFill` when finished. The 285ms bottom navigation glide and existing metric period spring retain their original movement curve. No synthetic blur for web/Android, no fake native glass overlay; respect Reduce Transparency.
- **Icon controls**: Wrapped X/back/share controls use shared `GlassControl`. Fixed-sheet Check and floating + are `GlassControl` / `GlassSurface` with the **solidAccent** variant: actual tinted native glass where supported, and an accent-colored fallback with a subtle *mint/forest color-matched* rim. Date timeline's solid green highlight retains its semantic fill and uses the same accent-toned `ReflectiveRim`. Do not turn regular content cards or neutral Cancel/Delete into glass.
- **Accessibility and product protections**: Preserve actual click targets, modal close/discard flows, all date data, food snapshot integrity, nutrient/chart math, responsive desktop design, scrolling concealment and existing nav animation. User screenshot review, native device QA, CI and Vercel readiness remain independent evidence gates. No unrelated cleanups, no `fitmacros-prod` changes.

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
