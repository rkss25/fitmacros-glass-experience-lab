---
name: icon-system-design
description: Guide the user-led inventory, design, review and later generation of an original coherent fitmacros icon family following Apple iconography principles.
---

# Original UI icon system

**Independent identity:** [new UX policy](../../../docs/PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md). Production icons, artwork and icon wrappers are NOT approved assets for the new design merely because they exist. Keep the Lab's Lucide utility-icon/original fitmacros nutrition-icon direction and obtain the user's design approvals. Reuse only appropriate icon-related nonvisual data mappings if audited.

## When to use

Only when the user asks to identify, discuss, design, refine, or generate icons. This skill **does not authorize icon generation by itself**.

## Authoritative guidance

- https://developer.apple.com/design/human-interface-guidelines/icons
- https://developer.apple.com/design/human-interface-guidelines/sf-symbols
- https://developer.apple.com/design/human-interface-guidelines/app-icons
- https://developer.apple.com/design/human-interface-guidelines/menus
- https://developer.apple.com/design/human-interface-guidelines/accessibility

Apple advises consistent, recognizable symbols and using common action conventions. Apple's **app icon** rules are different from **interface symbol** rules; do not confuse the two. SF Symbols are a reference for platform legibility and conventions, **not a license to copy an Apple logo or misuse SF Symbols in trademark/app icons**.

## Currently approved direction (not artwork)

- **Lucide** for navigation and standard utility/action icons.
- **Original fitmacros icons** for nutrition, metrics, and other presentation uses; do not force custom artwork to mimic Lucide's outline-only construction.
- Related nutrient metrics may share an icon family (vitamins, minerals, sugars, fat subtypes, energy); micronutrients use a coherent shared color treatment. Specific glyphs and colors have **not** been approved.
- Read [docs/NUTRITION_TRACKING_SPEC.md](../../../docs/NUTRITION_TRACKING_SPEC.md) before planning nutrient icons. The **37 tracked nutrition metrics are not 37 required distinct icons**.

## Approval-first workflow

1. Ask which screen or action family to inventory **first**.
2. Study the supplied screen reference and list only controls that are actually visible or explicitly requested. For each: meaning, context, action versus destination, state variants, label and accessibility name.
3. Separate universal actions (share, more, search, close, etc.) from product-specific navigation or nutrient symbols. Flag ambiguous metaphors for discussion.
4. Propose an original coherent system only when invited: construction grid, optical size, stroke/filled decisions, corner shapes, spacing, weights, light/dark states, selected treatment, and export strategy.
5. Get explicit approval of each family and relevant variants **before generating assets**. Never assume a screenshot's iconography is free to reproduce.
6. When generation is authorized, export independent, clean icons with explicit transparency and alignment requirements; inspect each at small, actual UI sizes and in context.
7. Review semantic recognition, consistency, contrast, accessible labels, RTL implications where applicable, and whether the icon needs an accompanying visible label.

## Guardrails

- Do not invent a final icon inventory or symbols beyond the user-approved tracking catalog; present mappings and artwork for separate approval.
- Don't equate all UI icons with app/launcher icon requirements.
- Don't decorate every icon with circles, fills or glass unless its control role warrants it and the user approves.
- Don't fabricate SVG/vector assets from a raster preview or assert scalability without checking.
- Don't invent new actions or remove existing ones to make an icon collection aesthetically uniform.

## Output

A short, screen-scoped icon inventory **proposal**, with clear status: observed / proposed / approved / generated / validated. Wait for the user's approval before continuing.
