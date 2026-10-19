---
name: icon-system-design
description: Guide the user-led inventory, design, review and later generation of an original coherent fitmacros icon family following Apple iconography principles.
---

# Original UI icon system

## When to use

Only when the user asks to identify, discuss, design, refine, or generate icons. This skill **does not authorize icon generation by itself**.

## Authoritative guidance

- https://developer.apple.com/design/human-interface-guidelines/icons
- https://developer.apple.com/design/human-interface-guidelines/sf-symbols
- https://developer.apple.com/design/human-interface-guidelines/app-icons
- https://developer.apple.com/design/human-interface-guidelines/menus
- https://developer.apple.com/design/human-interface-guidelines/accessibility

Apple advises consistent, recognizable symbols and using common action conventions. Apple's **app icon** rules are different from **interface symbol** rules; do not confuse the two. SF Symbols are a reference for platform legibility and conventions, **not a license to copy an Apple logo or misuse SF Symbols in trademark/app icons**.

## Approval-first workflow

1. Ask which screen or action family to inventory **first**.
2. Study the supplied screen reference and list only controls that are actually visible or explicitly requested. For each: meaning, context, action versus destination, state variants, label and accessibility name.
3. Separate universal actions (share, more, search, close, etc.) from product-specific navigation or nutrient symbols. Flag ambiguous metaphors for discussion.
4. Propose an original coherent system only when invited: construction grid, optical size, stroke/filled decisions, corner shapes, spacing, weights, light/dark states, selected treatment, and export strategy.
5. Get explicit approval of each family and relevant variants **before generating assets**. Never assume a screenshot's iconography is free to reproduce.
6. When generation is authorized, export independent, clean icons with explicit transparency and alignment requirements; inspect each at small, actual UI sizes and in context.
7. Review semantic recognition, consistency, contrast, accessible labels, RTL implications where applicable, and whether the icon needs an accompanying visible label.

## Guardrails

- Never pre-fill a final inventory or invent symbols without user input.
- Don't equate all UI icons with app/launcher icon requirements.
- Don't decorate every icon with circles, fills or glass unless its control role warrants it and the user approves.
- Don't fabricate SVG/vector assets from a raster preview or assert scalability without checking.
- Don't invent new actions or remove existing ones to make an icon collection aesthetically uniform.

## Output

A short, screen-scoped icon inventory **proposal**, with clear status: observed / proposed / approved / generated / validated. Wait for the user's approval before continuing.
