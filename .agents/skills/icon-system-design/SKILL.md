---
name: icon-system-design
description: Guide the approval-first design, genuine SVG construction, independent validation and later integration of original fitmacros interface icon families following Apple iconography principles.
---

# Original UI icon system

**Independent identity:** [new UX policy](../../../docs/PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md). Production icons, artwork and icon wrappers are NOT approved assets for the new design merely because they exist. Keep the Lab's Lucide utility-icon/original fitmacros nutrition-icon direction and obtain the user's design approvals. Reuse only appropriate icon-related nonvisual data mappings if audited.

## When to use

Only when the user asks to identify, discuss, design, refine, or generate icons. This skill **does not authorize icon generation by itself**, application implementation, a repository write, or a production change.

## Authoritative guidance

- https://developer.apple.com/design/human-interface-guidelines/icons
- https://developer.apple.com/design/human-interface-guidelines/sf-symbols
- https://developer.apple.com/design/human-interface-guidelines/app-icons
- https://developer.apple.com/design/human-interface-guidelines/menus
- https://developer.apple.com/design/human-interface-guidelines/accessibility

Apple advises consistent, recognizable symbols and using common action conventions. Apple's **app icon** rules are different from **interface symbol** rules; do not confuse the two. SF Symbols are a reference for platform legibility and conventions, **not a license to copy an Apple logo or misuse SF Symbols in trademark/app icons**. The SVG-first technical standard below is **fitmacros' product decision**, not a claim that Apple mandates SVG.

## Currently approved direction (not artwork)

- **Lucide** for navigation and standard utility/action icons.
- **Original fitmacros icons** for nutrition, metrics, and other presentation uses; do not force custom artwork to mimic Lucide's outline-only construction.
- **Genuine vector-first custom interface icon source:** SVG is mandatory for new original nutrition/presentation glyphs. The runtime may use an appropriately converted native vector component; the editable canonical artwork remains SVG. See the non-negotiable delivery contract below.
- Related nutrient metrics may share an icon family (vitamins, minerals, sugars, fat subtypes, energy); micronutrients use a coherent shared color treatment. Specific glyphs and colors have **not** been approved.
- Read [docs/NUTRITION_TRACKING_SPEC.md](../../../docs/NUTRITION_TRACKING_SPEC.md) before planning nutrient icons. The **37 tracked nutrition metrics are not 37 required distinct icons**.
- The previously generated Calories flame **PNG is an unapproved raster concept**, not a production icon, finalized SVG, or approved family style. No current custom glyph, palette, illustrative treatment, or final asset is approved.

## Non-negotiable SVG-first source and delivery contract

For every newly designed original fitmacros **interface** icon (not the separately governed app/launcher icon):

1. **Deliver true editable vector geometry.** The canonical asset must be a standalone valid `.svg` containing genuine vector shapes/paths with a declared `viewBox`. No PNG, JPEG, WebP, bitmap, embedded base64 raster, SVG `<image>` wrapper, or screenshot crop is an acceptable substitute for the SVG source. Renaming a raster file to `.svg` or placing a bitmap in an SVG container does not create a vector.
2. **Make single-color icons freely recolorable.** Default single-color original glyphs to `currentColor` for fills and/or strokes as appropriate, without hardcoded per-nutrient hex fills, so the consuming UI can choose its semantic color and adapt light/dark/high-contrast states. The icon's identity must not depend on a particular color. Multi-color artwork, gradients or exceptions require a separate explicit user-approved treatment and a documented theming strategy.
3. **Keep background genuinely transparent.** No decorative tile, circle, glass capsule, border, glow, shadow or baked-in background unless separately approved for that specific icon/control. Negative spaces must be actual geometry/transparent cutouts, not shapes painted to match an assumed background.
4. **Prefer simple, deterministic vector construction.** Use coherent curves, limited path complexity, clean joins, consistent optical weight, predictable bounds and deliberate alignment. Preserve human-legible silhouettes at actual use sizes rather than overfitting a large render. Paths should not depend on raster filters or remote fonts/assets.
5. **Retain a single canonical editable source per approved glyph.** Different sizes, colors, light/dark states and platform presentations should be derived from the same SVG where feasible, not maintained as separate colored bitmap originals. When a platform needs a transformed vector/component, verify the conversion against the master, document any unsupported SVG features, and do not assume web SVG works unmodified in native renderers.
6. **Raster is for previews only when explicitly appropriate.** PNG previews exported *from the actual SVG* may assist review or test screenshots; they are never the sole deliverable or source of truth. Raster image-generation tools may be used for exploratory concept art only if the user expressly wants that exploration, and the result must be labeled **raster concept / not vector / not approved**. Do not automatically generate PNG concepts when a vector pilot or production-ready icon was requested.
7. **If true vector creation/export cannot be performed, stop before generating a misleading artifact.** Explain the limitation and seek an authorized vector-capable workflow. Never promise color editability, geometry fidelity or scalability for a raster image, and never claim an uninspected automatic trace reproduces a concept faithfully.

## Approval-first workflow

1. Identify the single icon family or screen currently under discussion; do not reopen a family the user already selected.
2. Read the approved nutrition catalog and inspect supplied visual references. Inventory only icons that are visible or explicitly requested, with their meaning, context, action/destination/presentation role, states, labels and accessible names.
3. Separate universal actions (share, search, close, etc.) from product-specific navigation or nutrient symbols. Flag ambiguous metaphors for discussion rather than inventing an expanded inventory.
4. Offer professional recommendations for the selected family: recognizability, metaphors, distinctive construction, silhouette, filled/outline/negative-space decisions, optical weight, grid, spacing, light/dark treatment and SVG export strategy. This is a **proposal**, not artwork approval.
5. Obtain the user's explicit approval of the relevant **design direction/family and intended variants before asset generation**. Do not treat exploratory concepts, references or one accepted glyph as automatic approval of the whole family.
6. When authorized, construct **one genuine independent SVG pilot first** unless the user explicitly approves a larger batch. Show its actual vector-based appearance and its use at expected interface sizes; obtain explicit acceptance before producing the remaining family.
7. For each authorized icon, supply the canonical `.svg` source, confirm path-based construction and recoloring behavior, and validate optical balance, transparency, recognition and consistency with previously approved icons. Supply preview renders only as supplementary evidence.
8. Review accessibility and semantics: meaningful visible labels where needed, semantic names for assistive technology, non-color identification, contrast on light/dark surfaces, RTL implications when relevant, keyboard/focus context for interactive wrappers, and differentiation from adjacent concepts (e.g. dietary Calories vs Burn, Fat vs Water).
9. Change icon status to **approved** only after explicit user acceptance. Change status to **validated** only after the actual checks below. Integrate assets into code or update repository files only when that separate scope is authorized.

## Vector quality and cross-platform validation gate

Before marking a pilot or full family validated, check and report evidence for:

- **File authenticity:** opens and parses as an SVG with real path/shape geometry, no raster references, embedded images, bitmap data URLs or nonportable dependencies; inspect source and rendering.
- **Recolorability:** change the host `color` (or the documented vector theme prop) and confirm the same master works in at least two distinctly different colors; verify black/white or light/dark contrast. Do not replace the file with manually recolored PNGs.
- **Transparent geometry:** render against contrasting light and dark surfaces to detect baked-in backgrounds, opaque negative spaces and unwanted halos.
- **Sizing/alignment:** inspect at actual proposed display sizes, initially 16, 20, 24 and 32 CSS px (and any other approved usage), using a consistent `viewBox`, safe space, baseline and **optical** rather than merely mathematical centering; check clipping and visually inconsistent weights.
- **Recognition:** verify the icon at small sizes without relying solely on color; note where visible metric labels are needed. Pay special attention to similarly shaped proposed symbols.
- **Cross-platform:** assess desktop web, mobile web, installed PWA, iOS and Android delivery paths as applicable; test actual native/vector-conversion rendering when implementation is separately authorized. A browser SVG render alone does not prove native runtime support.
- **Provenance:** preserve the canonical master and identify derived renders/conversions; record proposed / generated / user-approved / technically validated / integrated statuses separately. An image preview is not evidence that the editable vector file exists.
- **No new noise:** later UI integration must not introduce console or accessibility warnings in the touched scope.

If a validation step is pending, report it honestly as **not validated** rather than silently marking it passed.

## Guardrails

- Do not invent a final icon inventory or symbols beyond the user-approved tracking catalog; present mappings and artwork for separate approval.
- Don't equate interface symbols with app/launcher icons or icon-badge artwork.
- Don't decorate every icon with circles, fills or glass unless its control role warrants it and the user approves.
- Don't fabricate SVG/vector claims from a raster preview, fake vector delivery via bitmap embedding, or assert infinite clean scalability without checking geometry.
- Do not copy Lucide, SF Symbols or reference-app artwork as the original fitmacros glyphs; use references for semantics and quality, and maintain original design.
- Don't invent new actions or remove existing ones to make an icon collection aesthetically uniform.
- Don't modify application code, production, Firebase or repository documentation unless the user expressly authorizes that scope.

## Output

Provide a short family-scoped proposal with clear status: **observed / proposed / generated SVG / user-approved / validated / integrated**. When the user requests a genuine vector pilot, deliver the inspectable SVG—not only an image preview—and wait for approval before continuing.
