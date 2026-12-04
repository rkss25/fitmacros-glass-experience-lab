# FitMacros iPhone product website

This is the release candidate, not the public deployment. Its static pages share one navigation and footer and do not require any framework or service. See PRODUCT_SITE_BRIEF.md for the visual direction and final review.

- To inspect incomplete work locally: `node build.mjs --preview /tmp/fitmacros-site-preview` (use a new directory), then serve that output locally. Never upload this output.
- To produce the release artifact: `node build.mjs /tmp/fitmacros-site-release` (use a new directory). This fails before creating output until four native captures are available.
- Store WebP files under `captures/` with a `captures.json` mapping for `logs`, `confirm-food`, `insights`, and `library`. Each value has `file`, the actual pixel `width` and `height`, `alt`, native source `revision`, `device` and `appearance`. Verify each capture is genuine and contains no personal data. Each entry must be a distinct still WebP with matching pixel dimensions, and all four must share the same revision, device and appearance. Build checks do not prove an image decodes fully or that it shows the intended screen.
- Run `node --test captures.test.mjs` for focused checks. Review the final rendered imagery, motion, layout, page links and release availability copy in Safari/WebKit and Chromium before uploading a release artifact. Keep noindex and review protection until public launch is approved. No official download link is asserted by this repository.
