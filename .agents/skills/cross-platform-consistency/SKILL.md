---
name: cross-platform-consistency
description: Keep the same approved fitmacros screen and workflow structure across web, PWA, iOS and Android while adapting material and motion to each platform.
---

# Cross-platform structural consistency

**New-design-only baseline:** [production logic reuse/new UX policy](../../../docs/PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md). Cross-platform parity means the **new approved Lab screen contract**, never visual parity with old production or Modernization Preview. Reusable production backends are allowed; legacy navigation, components and layouts are not a source for this shared design.

## Scope

Desktop browser, mobile browser, installed PWA, native iOS and native Android. Apple HIG is the primary experience reference even where native Apple Liquid Glass is unavailable.

## User-established constraint

**One shared structural design.** The project's cross-platform differences are chiefly how the Liquid Glass-like layer and motion are realized. Do not choose an entirely different navigation system, reorder sections, relocate actions, invent platform-specific destinations, or alter a flow without user approval.

Responsive fit, text wrapping, safe-area handling, desktop width and input affordances can be adapted to remain usable, but must preserve recognizable structure and semantics. If a layout truly cannot work at a given size, present the specific conflict for approval rather than silently changing it.

## Procedure

1. Start from a **single approved screen contract**: content sequence, labeled destinations, actions, data meanings, states, and transitions. If none exists, stop and seek approval; do not invent it.
2. Define behavior once: activating each control, opening/dismissing a modal, cancel/undo, scrolling, selected state, and error recovery.
3. Map the same contract to each environment; distinguish responsive reflow from structural changes.
4. Keep content accessible and keyboard/touch operable. Account for iPhone safe areas, Android system bars, browser chrome, viewport/keyboard changes, notches, text scaling, pointer/hover and accessibility services.
5. Implement or propose **only** platform-specific material, feedback and motion treatments within the agreed structure. Maintain consistent emphasis and label meaning.
6. When implementation is authorized, verify real devices/browsers and both appearances with actual screenshots and interactions; do not infer native fidelity from a browser mockup.

## Verification matrix

For each surface check:
- **Structure:** same destinations, content order, actions, labels and selected state.
- **Interaction:** same tasks, predictable back/dismiss, touch/keyboard access.
- **Visibility:** no occlusion behind floating bars, software keyboard, safe areas or browser UI.
- **Accessibility:** usable zoom/scaling, readable content, labels, focus, reduced motion/transparency.
- **Presentation:** Apple's actual native material only where available; appropriate fallback elsewhere, performance checked.

## Report style

Mark **same**, **presentation-only variation**, **proposed structural exception (needs approval)** or **not tested**. Never treat a structural deviation as acceptable solely because it looks better on desktop.
