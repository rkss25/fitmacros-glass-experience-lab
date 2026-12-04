# FitMacros product website: rebuild brief

**Status:** replacement direction; the deployed mock diary is rejected. Passing HTTP or browser smoke tests does not meet the visual bar. Do not promote another intermediate build.

## Product and references

Build the public-facing product site for FitMacros on iPhone, not a web port. Lead with what a visitor can actually do: log a meal, understand the day, and revisit saved foods. The product should look and sound like FitMacros. Do not import competitor copy, illustrations, screenshots, icons, or layouts.

- [Foodnoms](https://foodnoms.com/): the primary reference. Lead with genuine app imagery and make each feature section prove one action.
- [MacroFactor Nutrition](https://macrofactor.com/macrofactor/): use clear product explanations and readable, purposeful evidence instead of calling everything powerful or “smart.”
- [MyFitnessPal](https://www.myfitnesspal.com/): make next steps and key features easy to find. Its functional web diary is a different scope. Do not implement accounts, syncing, or web logging under this brief.
- [Grok](https://x.ai/grok): a motion reference, not a reference for product appearance, content, or AI features. The user specifically wants expressive movement. Review the reference in a rendered browser before making claims about its exact choreography.

A screenshot-only site would be honest but static; a browser diary would repeat the rejected direction. Use a product walkthrough that switches actual app screens and explains what changed. The interaction shows the app; it does not ask visitors to simulate a food log.

## Composition and product evidence

1. A quiet wordmark and navigation, then one product-specific headline and one dominant action. Suggested copy: “Food logging that feels at home on iPhone.” Lead with an actual Logs capture and a visible action into the walkthrough. Use the current FitMacros Sapphire accent selectively; no glow, generic metric cards, or imitation Liquid Glass on the website.
2. Three chapters, using a single responsive product stage: **Log a meal** (Plus → search → portion confirmation); **See your day** (Logs, then real Insights); **Keep your own library** (Library and saved foods). Use the actual native screen labels. Leave Simulator out of the hero; give it a short, precise section only after its imagery and scope are verified.
3. Close with honest availability and a real help/privacy destination when verified. Use a working in-page action if the official App Store or beta URL is not confirmed. No invented App Store button, testimonials, user counts, awards, performance figures, sync, or AI feature claims.
4. Inspect all images for private data. Capture against the latest chosen Release build using the app's local sample profile. Record revision, screen, theme, device and crop in the asset manifest. The last known Simulator flow reached Confirm Food before save. Do not use its stills to claim later fixes were running or approved. If a capture is missing, hold the promotion rather than generate the app UI.

## Motion

Make one deliberate entrance, then give movement to transitions visitors control. On desktop, the product stage can stay in view while its chapter changes. On mobile, keep a single readable stage in normal flow with explicit controls. Crossfade the genuine screens with a subtle positional change (~240 ms), keep the frame and caption stable, and use short feedback on chapter controls. No scroll hijacking, no autoplay carousel, no decoration that obscures the app. Keyboard navigation, interruptions, back/forward and reduced-motion must stay functional; reduced-motion swaps state without transitions. With JavaScript off, product text and all chapter screenshots remain accessible.

## Implementation and promotion

- Work only under `website/` for this pass. Reuse the existing lightweight static setup unless a specific requirement warrants a new dependency. Remove the mock diary, metrics and reset path; do not restyle them into the replacement.
- Implement in reviewable order: screen inventory and copy; first fold with real imagery; remaining chapters and motion; accessibility/performance and Vercel preview. Review the actual rendered first fold on phone and desktop before building out repeated layout.
- Verify in WebKit and Chromium at 320/390/768/1440 CSS px, at 200% zoom, keyboard-only, touch and reduced-motion. Compare rendered screenshots, not only test output. Check anchors, focus, headings, image alternatives, all destinations, asset errors, unnecessary browser requests and layout shift. Compress real assets, reserve image dimensions, and lazy-load below-fold imagery; avoid autoplay video in the critical path.
- Ship a protected Vercel review URL from the dedicated Lab website project. Promote the stable URL only after visual review and verified availability copy, and record precisely what was tested. No native app, existing production project, Firebase, analytics, accounts, forms collecting data, or new platform ports here.
