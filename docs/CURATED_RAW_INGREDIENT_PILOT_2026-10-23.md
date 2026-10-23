# Curated raw-ingredient pilot and weight-first logging — 23 October 2026

## Latest user decision, binding

**Curated food must be straightforward.** Each curated fitmacros food has one sensible default logging amount and a measurement type, independent of the nutritional reference basis. Weight (g) is the primary logging input for solids. Volume (mL) is the primary input for liquids. An optional count/quantity shortcut may be enabled only for genuinely countable curated foods, but measurement remains primary. Do **not** add Small/Medium/Large variants to every food, arbitrary percentage accuracy bias, or a mandatory user-facing serving-size configuration.

USDA and future Open Food Facts supply VERIFIED nutrients per reported reference basis (this Lab normalizes bundled USDA to per 100 g). Neither library's reference basis is automatically the fitmacros logging default or count portion. No OFF/AI live integration is claimed in this Lab. Volume calculated from mass-based nutrient records requires documented grams-per-mL density; never silently equate mL and grams.

## Ranking and first canonical food

- For searches, canonical fitmacros-curated **raw** records rank above their prepared and generic-library matches. The intended simple search `egg` returns **Egg** first. Known plural `eggs` also returns canonical Egg before generic matches.
- Only **one initial curated raw ingredient pilot** is in scope: `fitmacros-egg-raw`, titled `Egg`, with `preparation:'raw'`, `defaultLogAmount:50`, `measureUnit:'g'`, and an OPTIONAL one-piece 50 g shortcut. Its nutrient values **reuse the existing verified USDA Egg, whole, raw profile**; this is NOT a fabricated 50-g nutrient profile.
- Keep legacy `usda-egg-1123` and all 12,682 bundled USDA items available. Existing log IDs and historical nutrient snapshots never get silently changed or remapped.
- Broad raw-ingredient curation is the **NEXT PROJECT GOAL, NOT this ticket**. Do not auto-generate dozens of unverified curated ingredients or initiate external data ingestion.

## Canonical measurement and persistence

- `Food.defaultLogAmount` is fitmacros-controlled; uncurated foods use an explicit 100 g input fallback until curated.
- `Food.measureUnit` is `g` or `mL`. `gramsPerMl` is required for volume-to-mass conversion for this current per-100-g library; never invent density.
- `Food.quantityGrams` optionally enables a count shortcut. Default UI is always weight/volume first.
- `LogEntry.grams` and nutrient snapshots remain the nutritional truth. Snapshot `quantityGrams`, `measureUnit` and `gramsPerMl` where present to preserve editing behavior independent of future library revisions.
- Keep the older optional `servingGrams` field only for backward compatibility; do not present it as USDA-owned portion data or use it to force Quantity on every food. Future cleanup/migration must be explicitly scoped.
- Search-list nutrient previews reflect the **actual default log amount**, not an unlabeled per-100-g profile when a curated portion differs.
- Existing library text interpretation uses curated default amounts and optional count conversions rather than a separately hard-coded egg mass.
- Food Details edits the original entry by ID using its saved per-100-g nutrient reconstruction. Keep the single input, optional count toggle, compact identity/energy + macro summary, grouped meal/date selectors, truthful 37-nutrient disclosure, and dirty-close protections. Correct the prior lint-blocking unescaped apostrophe. Both Add Food and Quick Log should use the curated default measurement; neither should default every food to an arbitrary count.

## Glass and header protections (already implemented)

Maintain scroll-activated neutral concealment that hides readable content behind sticky titles while fading gradually, 68px fixed-sheet blur geometry, localized non-native specular rim and very subtle floating-modal exterior shadow. Preserve native Apple GlassView, header date ownership, 285ms nav glide, non-glass subdued cards and original two-modal taxonomy. Do not implement a separate chrome framework or duplicated card material.

## Gates

Use **Workflow A** only: ChatGPT-managed GitHub files, protected fresh main SHA check, one non-force guarded main commit, existing automatic Vercel Lab build. No branch, PR, sandbox, user's Mac, Codex or `fitmacros-prod` writes. Do source checks before release; inspect post-commit CI/Vercel on exact SHA and disclose any failed or unavailable native/visual/browser gates. Visual approval belongs to the user; Vercel READY alone does not certify visual acceptance.
