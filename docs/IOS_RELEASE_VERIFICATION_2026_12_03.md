# iOS release verification checkpoint, 3 December 2026

This is the next verification pass, not a completed acceptance record. The last built and exercised revision was `6380c1b796c9ec53166a599cdffd68850a0c2faa`: an unsigned Release on iPhone 18 Pro Simulator (iOS 27.0), installed and launched, with the demo → Logs → Plus → Log Food → banana → Confirm Food flow passing. Screenshots confirmed the complete remaining-calories line and lowercase `ml`. That run stopped before Save. All later iOS changes need a new build.

## Release build and Simulator

- Pin the current GitHub SHA and build in an isolated copy that contains the exact source and correct generated catalog artifacts. Keep the original checkout, its local Podfile.lock edits, device data, and signing unchanged. Record the source SHA, Xcode and iOS versions, build and install results, and test artifacts. No backend or production account: use the Lab demo and local entries only.
- Repeat demo → Logs → Plus → Log Food → banana → Confirm Food. Adjust portion, choose date and category, tap Check once, and verify exactly one entry and the right totals after native dismissal and a cold relaunch. Check cancel/discard and rapid repeated Check separately. Keep persistence-error simulation in scripted tests unless the native build already has an approved local harness.
- In that same isolated run, capture Confirm Food before Check, then capture Logs, Insights and Library after verifying one local save across a cold launch. Use the same demo profile, pinned revision, device and appearance for all four website assets. Check each exported WebP decodes, matches the named screen and actual dimensions, and has no personal data. Capture any discrepancy such as sheet corner exposure separately, rather than concealing it. See [website asset checks](../website/rebuild/README.md).
- Compare Logs, Insights, Library and Settings in light/dark appearance and larger text. Look for clipped row titles, misaligned sections, unreadable KPI strips, obscured content, and unintended changes at default size. Exercise Quick Search with keyboard open, empty/results views, and Close/back; capture only relevant comparisons.
- Verify Insights → Simulator reachability, Library category create/empty states, and the existing Widget Manager save, cancel and reorder interactions. These actions are distinct from any physical-iPhone acceptance.

## Physical iPhone

- Camera: test genuine preview, barcode and photo/gallery paths, denied permissions, and close/reopen by X and swipe. Verify a just-closed camera session never opens a new review or shows feedback after return to Log Food.
- Voice: allow/deny permissions, begin speech, go to Home and return with the sheet open. The status must no longer say “Listening…”, words already shown must remain, and only an explicit retry may restart. Verify quick retry, sheet close, and Continue with a transcript.
- Check VoiceOver reading order and category action labels, larger text, and reduced motion/transparency.
- On one physical iPhone and the same pinned Release build, compare Camera **Barcode** and **Meal Scan** with a bright neutral target against Widget Manager **Edit Goals** and **Edit Insights** (Insights → Edit widgets). Hold appearance, orientation and text size constant. Inspect all four outer corners at rest and during opening/dismissal, and scroll both Widget Manager sheets. Check that the fixed sheets stay full width and bottom flush without added padding. Save uncropped stills and short recordings for side-by-side comparison; mark obscured contours inconclusive, not passed. Follow [the native adaptive-curvature stop gate](IOS_GLOBAL_MODAL_CURVATURE_FEASIBILITY_2026_11_25.md); a bridge or dependency change requires separate authorization.
- Record any Confirm Food bottom-edge sliver separately from the camera and Widget Manager comparison. Do not mask it for the evidence captures.

Record pass, fail, or not run per item. A successful build is not visual approval; confirm iOS acceptance with Ronel before implementing other app platforms.
