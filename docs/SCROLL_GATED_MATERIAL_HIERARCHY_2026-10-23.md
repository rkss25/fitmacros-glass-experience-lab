# Scroll-gated material hierarchy — Glass Lab, 23 October 2026

## User-approved visual contract

**Liquid Glass is the most luminous interactive material.** Ordinary cards and informational surfaces should visually recede, never compete with floating navigation, header action pills, dialogs or interactive glass controls. Use a single neutral **`cardFill: #F6F7F8`** for normal content cards via `flatCardSurface` or that shared token. Preserve white for dedicated input controls when their field contrast serves usability; do not flatten every interaction into the card token.

Native iOS uses supported `GlassView` / `GlassContainer`; browser/PWA and Android retain restrained fallbacks. Glass fallback uses a brighter transparent white and restrained saturation. A popup is translucent/frosted, not an opaque-white card. No fake continuous outlines, excessive bloom, independent navigation blur strips, or dark backing on FloatingModal. Do not replace native glass with a generic CSS imitation on iOS.

## Scroll-dependent top diffusion

The shared `EdgeBlur` in `src/ui/HeaderChrome.tsx` must **not render at rest**. The containing screen determines overlap using real ScrollView position; `scrollBlurStrength` in `src/ui/headerMaterialMath.ts` starts at zero, increases continuously as content enters header territory, and returns to zero when scrolled back. The top effect is one masked **11px** optical blur with a very light neutral **.055 tint**, not three simultaneously composited 12/23/38px blurs. It fades smoothly before the content boundary, does not bleed saturated widget colors into a painted stripe, and must not affect fixed action-pill sharpness, dates or navigation.

**FixedModal** keeps a **68px** fixed header (44px controls centered, 12px padding above/below). Its blur is scoped to **exactly that row**, not 114px; at rest the blur is absent and appears gently only when modal content scrolls beneath. The content starts at 78px, leaving 10px below the row. The title/controls do not scroll with modal content, and backdrop still dims immediately while only the sheet animates.

## Ownership / protection

- `src/ui/tokens.ts`: one normal-card fill and component spacing; do not hand-tune cards independently.
- `src/ui/GlassSurface.tsx`: interactive glass materials across platforms.
- `src/ui/HeaderChrome.tsx` + `src/ui/headerMaterialMath.ts`: one top optical layer and scroll amount mapping.
- `src/ui/Shell.tsx`: route-wide scroll/overlap input and date/nav authority.
- `src/ui/ModalPresentation.tsx`: fixed-sheet scroll/overlap input, 68px header and existing presentation semantics.
- Do not modify USDA, logging mutations, selected-date math, period chart math, floating modal outside-dismiss, bottom nav 285ms glide, camera, or unrelated feature/UI behavior.

## Verification and status

Source-focused tests: `tests/app/headerMaterialMath.test.ts`, `tests/browser/chrome-motion-corrective.spec.ts`; existing modal, diary and Insights regressions remain applicable. Check at-rest transparency, increasing/decreasing scroll, sheet compact boundary, no bottom blur, no touched-scope errors and card/glass contrast on both viewport classes. Full browser QA, native iOS real Liquid Glass/Reduce Transparency, Android and user visual acceptance require separate actual evidence. A GitHub commit or Vercel READY status is not visual approval.

**Workflow A remains binding:** ChatGPT GitHub-managed coherent working copy, proportionate checks, **one guarded non-force main commit**; automatic existing Vercel Lab deployment. No sandbox, branch, PR, extra VM, Codex switch or `fitmacros-prod` writes.
