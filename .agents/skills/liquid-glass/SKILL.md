---
name: liquid-glass
description: Design the navigation/control glass layer in accordance with Apple's Liquid Glass and materials guidance, with explicit web/Android fallbacks.
---

# Liquid Glass material and motion

**No old UI migration:** [new-experience policy](../../../docs/PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md). Existing production glass/blur/CSS, old navigation wrappers, control shapes, color choices and animations must not be treated as reusable design material. Apply the current Lab-approved new-glass direction; use production only for UI-neutral logic and behavioral coverage.

## When to use

Navigation, top bars, toolbars, floating actions, transient controls, context menus, sheets, scrolling behind controls, and material/motion choices.

## Official guidance

- https://developer.apple.com/documentation/TechnologyOverviews/liquid-glass
- https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass
- https://developer.apple.com/design/human-interface-guidelines/materials
- https://developer.apple.com/design/human-interface-guidelines/motion
- https://developer.apple.com/design/human-interface-guidelines/accessibility

## Rules to enforce

1. **Separate layers.** Content is the primary layer; Liquid Glass is the functional layer above it, especially navigation and controls. Apple's Materials HIG explicitly says **do not use Liquid Glass in the content layer**.
2. **Use sparingly.** Avoid repeated glass cards, nested glass containers, decorative blur everywhere, or stacking custom glass treatments that compete with content.
3. **Prefer native Apple components on supported iOS.** Standard SwiftUI/UIKit components adopt native material behaviors; do not paint a fake CSS-like glass overlay on top of native controls. Choose any custom treatment only when supported and justified.
4. **Use standard/solid content surfaces.** Standard system materials serve content-level differentiation; they are not the same as functional Liquid Glass.
5. **Protect legibility.** Choose regular glass in ordinary cases; clear glass is for suitable visually rich backgrounds with demonstrated contrast. Respect increased contrast/reduced transparency settings.
6. **Mind scroll edges.** Where content passes beneath floating bars, maintain a clear foreground with platform scroll-edge treatments or equivalent approved fallback.
7. **Group controls intentionally.** Related items may share a container; separate independent actions as appropriate. No unapproved assumptions about a specific navigation shape.
8. **Respect shape and depth.** Concentric curvature and optical highlights are part of the material. A brighter edge is not a mandate for heavy white borders or invented specular effects.
9. **Move with purpose.** Motion conveys hierarchy and action feedback. Prefer native transitions, avoid gratuitous motion, support Reduce Motion and reasonable reduced-transparency substitutes.
10. **Restrained color.** Tints should communicate selection or prominence without harming legibility. Accent colors are a fitmacros design decision, not defined by Apple for this project.

## Cross-platform contract

The **same screen organization, controls, destinations, actions, and content meaning** must remain across desktop browser, mobile browser, installed PWA, iOS and Android. Only material rendering and motion/feedback techniques may differ by platform unless the user explicitly approves structural adaptation. Responsive resizing/reflow must not quietly redesign the workflow.

- **Supported iOS:** Use actual platform Liquid Glass where technically available.
- **Other platforms and older iOS:** Use accessible, efficient platform-appropriate visual treatments to communicate the same hierarchy. Do not claim their blur/shadow implementations are native Apple Liquid Glass.
- **Performance and access:** Test low-end devices, dark/light appearance, accessibility settings, background changes, and motion reduction before calling a treatment ready.

## Required review note

Classify each examined surface: **content / navigation / transient control**; state whether glass is warranted, what native behavior is possible, and which contrast/motion checks are pending. Do not design a screen unsolicited.
