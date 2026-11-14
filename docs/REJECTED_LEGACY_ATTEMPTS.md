> **HISTORICAL SNAPSHOT — 20 OCTOBER 2026:** The old 77-file-repository and 'current main is clean' statements below describe that October baseline, **not** today's native iOS Lab. For actual status see [current state](CURRENT_STATE.md), [Apple-native policy](APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md), and [handoff](HANDOFF.md). Preserve this report as rejected-work provenance only.

# Rejected legacy UI attempts — excluded from active build (20 October 2026)

The user explicitly rejected previous login/onboarding/food-log attempts. Those designs, source patterns and old demo deployments **are not implementation sources or visual references**.

Verified live Lab `main` before this new implementation: `5b56f79b6c7e0f4da018ca899d112adbd0c54d5e`, **77 tracked files and no `app/`, `src/`, old assets or application code to remove**. Therefore the current main source is already clean; do not import code from earlier branches or Vercel artifacts.

Three pre-existing old GitHub branches were discovered and inspected:
- `corrective-product-rebuild-20261019`
- `experience-reset-20261018`
- `phase1-experience-correction-20261018`

At inspection all three resolved to old one-file trees (README only, tree SHA `bb9fd2eef6f9a137ab7203673ab2d126d505f1d5`), not working app baselines. **REJECTED / DO NOT MERGE OR CHERRY-PICK.** Branch references are retained as recoverable historical pointers because GitHub branch deletion was not available through the connected tools; this is explicit exclusion, not an assertion that refs were deleted.

The Vercel project exists but scope-protected project/deployment inspection reported HTTP 403 and previously deployed experiences have NOT been certified or cleaned up remotely. Never treat the old Vercel output as an approved visual reference or claim it was deleted.

Active UI foundation must be written from current Lab canonical product specs and the 20 October UI/UX-first objective. Preserve the eight agents, seventeen skills and user-approved functional decisions. Any new application code must use realistic sample data, real working state and persistent demo flows, no live Firebase or advanced sync.
