# Major-screen & FixedModal headers: motion, alignment, optical balance

**Approved scope, 28 October 2026.** Workflow A direct-to-main for `rkss25/fitmacros-glass-experience-lab`. Starting source: `5cab315c1b167b59ce6a77c317c09cd16f3afe84`.

## User-approved outcomes

- Logs, Insights, Library and Simulator show **only the large title at rest**. The page's existing tagline is retained but hidden until scrolling. Scrolling down progressively shrinks and raises the title as the tagline fades in; returning to the top reverses both. Do not remove existing major-screen header shrinking or compact actions.
- Neither major-screen header nor FixedModal has a permanently painted bottom horizontal divider. Translucent glass or blur-fade appears **only during content overlap/scroll**, fading organically at the lower edge.
- The right-side header pill is centered in the shared 74pt major-screen control row across every platform. The FixedModal X, title, Check/Share/Erase controls are centered in its existing 72pt iOS / 68pt fallback row. Avoid independent iOS/web top offsets, conflicting vertical padding or title lift.
- Moderate translucency: supported iOS uses actual native `GlassView` with reduced material opacity and a weaker gradient veil; web/PWA uses a moderate neutral translucent tint plus genuine backdrop blur and a soft fade, while non-glass native uses a moderated gradient. Avoid near-solid glass and hard panel edges. Keep stronger opaque fallbacks when Reduce Transparency is requested for accessibility.

## Ownership

- `src/ui/headerMaterialMath.ts`: authoritative main header and action heights, centered offset, title/tagline presentation and scroll blur math.
- `src/ui/Shell.tsx`: shared major-screen title/tagline transition, action-pill alignment, stable content offset and divider-free chrome. Applies to all four screens without per-screen forks.
- `src/ui/ModalPresentation.tsx`: existing FixedModal row geometry with fixed-height, vertically centered X/title/actions, no divider or independent title vertical lift.
- `src/ui/HeaderChrome.tsx`: shared scroll-only native iOS glass and web/PWA/Android blur-fade optics; preserve platform-specific material support.
- `tests/app/headerMaterialMath.test.ts`, relevant contract tests and the canonical skill/constitution: test and document the approved rules.

## Protected behaviors / verification

The existing Plus design, bottom nav/period selectors and timing, FixedModal height/drag/dismissal, food data, cards, navigation state and backend remain unchanged. Static/source checks and Vercel build only establish code/build integrity; **real desktop/mobile browser, Android and native iOS visual/interaction QA are separate pending gates**. User visual approval is not inferred.
