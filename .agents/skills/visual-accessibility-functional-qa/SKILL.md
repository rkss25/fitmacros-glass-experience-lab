---
name: visual-accessibility-functional-qa
description: "Use after UI work or before release, independently from the maker."
---
# visual-accessibility-functional-qa

## Trigger
Use after UI work or before release, independently from the maker.

## Prerequisites
Get actual commit/build, flow ticket and installed Playwright/real browser or device.

## Procedure
1. Use desktop and mobile viewport screenshots; test real navigation, keyboard, focus, touch and scrolling.
2. Review VoiceOver/TalkBack, labels, contrast, dynamic text, reduced motion and safe areas.
3. Verify food/target data content, empty/loading/error/pending states and no new console/a11y warnings.
4. Label each platform PASS/FAIL/BLOCKED/NOT TESTED with reproduction/screenshots; return critical fails to maker.

## Output
Independent finding matrix and evidence references, not unverified approval.

## Acceptance
Every critical task functions and no introduced touched-scope visual/accessibility/console regression.

## Recovery
Create concise repro and minimal regression spec; re-run same evidence after correction.

## Anti-pattern
Do not approve from source review alone or invent a second agent's signature.

## Example
Mobile keyboard opens on food search without covering results or bottom actions.
