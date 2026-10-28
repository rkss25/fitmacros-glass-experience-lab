---
name: design-system-and-visual-craft
description: "Use when adding tokens, components, typography, icons, motion or reviewing consistency."
---

# Canonical design-system-and-visual-craft skill

**Governing authority:** `docs/ACTIVE_ENGINEERING_CONTRACT.md`, root `AGENTS.md`, and current explicit user scope. Workflow A (`github-direct-main-delivery`) is the default; Workflow B (`github-connected-local-delivery`) is available only by explicit user selection. Never switch workflows automatically. Dated session locks and status reports are evidence, not independently active commands. Never create a Vercel Sandbox or modify `fitmacros-prod`. No `.claude` mirror exists; ChatGPT/Codex use `.agents/` directly.

## Trigger
Use when adding tokens, components, typography, icons, motion or reviewing consistency.

## Prerequisites
Obtain approved product tasks and current base primitives; check HIG and contrast.

## Procedure
1. Define few semantic colors, type scales, spacing intervals, widths and focus/touch thresholds in `src/ui/` once app exists.
2. Build accessible primitives with disabled/loading/error variants, system safe-area and text-scale support.
3. Validate rendering in desktop/mobile web plus native evidence; compare real screenshots and fix alignment/density drift.
4. Use reduced-motion path and avoid duplicate CSS/native versions without reason.

## Output
Reusable accessible source primitives, measured visual review and token decisions.

## Acceptance
No decorative dashboard bloat; controls look and behave coherently across screens.

## Recovery
Isolate offending token/component change and visual-regression test.

## Anti-pattern
No giant UI kit by default, gratuitous gradient, blurred content overlay or imagery filler.

## Example
FormField shows label, input, error and focus in compact mobile and spacious desktop.

## Approved global radius contract — 28 October 2026

Reusable roles use canonical `radii` in `src/ui/tokens.ts`: floating =23, floatingInset=6, floatingOption=17, fixedModalTop=28, card=22, panel=24, field=16, innerCard=20, listRow=17, row=13; size-driven pills/circles follow their own geometry. Migrate equivalent consumers and inspect nested curves (parent minus inset), not blanket numeric replacements. The anchored dropdown is FloatingModal across iOS/web/PWA/Android. Visual consistency still requires device and screenshot QA.

## Mandatory global type and spacing roles — 28 October 2026

When editing user-facing text, import `typography` from `src/ui/tokens.ts` and select a semantic role rather than a one-off literal font size. Use `spacing` for 4pt rhythm values and context-specific insets; use `density` for repeated row/card/section layout. Readable body 17pt, secondary 15pt, caption 14pt, section 20pt, page 25pt. Use `typography.micro`, `typography.data`, or `typography.nav` only when the space is truly constrained (charts, macro labels, bottom navigation), and never as a substitute for body text. Keep default native Text/TextInput font scaling and test large accessibility sizes on actual platforms. The maintained contract `tests/app/globalTypographySpacingContract.test.ts` covers 15 content-bearing app routes and 24 reusable component owners. Preserve accepted header motion, modal/nav/gesture mechanics, food data and intentional specialist geometry. An empty-state UI redesign is a separate proposed issue, not automatically covered by role standardization.
