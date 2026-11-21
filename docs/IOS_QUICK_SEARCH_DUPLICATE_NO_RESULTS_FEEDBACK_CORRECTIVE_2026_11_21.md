# Quick Search — duplicate no-results feedback corrective

**Date:** 21 November 2026  
**Pinned GitHub main baseline:** `61263f5560f454fc851c4ac178efff21043c9f8b`  
**Evidence:** User iPhone screenshot `IMG_6867.png`, with recognized phrase “Hello hello hello”: the correct centered `No Results Found` empty state is present, but an additional red `No reliable library match. Refine the search or add manually.` appears below the floating Quick Search dock.

## Root cause and authoritative owner

`src/ui/LoggingModal.tsx` already computes `allSearchSectionsEmpty` from the actual five-source discovery model and renders exactly one reusable `ListSearchEmptyState` when every source has no items. Separately, the same screen renders `message` as a generic accessibility alert below the result area. Both the Voice Recorder `onUse` unmatched branch and the Ask `interpret` unmatched branch can set a *routine no-match* string in `message`. The generic alert does not distinguish those redundant routine notices from actionable permission/capture/density/save errors, so two no-results explanations appear for one query.

## Scoped correction

The existing LoggingModal remains the only screen/state/result owner and the existing `ListSearchEmptyState` remains the only canonical whole-search empty-state presentation. New **pure status policy** `src/ui/logFoodFeedback.ts` holds the exact existing Ask and voice no-match strings and exposes `shouldShowLogFoodFeedback(message,screen,allSearchSectionsEmpty)`. It suppresses **only** those two routine notices when `screen==='search'` **and** the authoritative centered all-empty result is already shown. If either condition is false, those notices retain their previous visibility. The generic status renderer now uses that predicate; there is no new UI element or alternate empty handler.

**Preserved:** voice transcription and modality/dismissal, Ask interpretation, original message wording in nonempty-result situations, actual no-results lookup/domain/scroll state, centered icon/title/description and vertical geometry, native floating glass Search/Ask bar, keyboard/KAV and four-line editor, camera fixes and native module, real microphone/camera/barcode errors, food validation, ambiguous suggestions, matched confirmation, saving errors and navigation. No other screens, packages or runtime configuration changed.

## Validation and remaining evidence

Updated `tests/app/quickSearchAutosizeAndUnifiedEmpty.test.ts` covers both routine messages under all-empty/nonempty/wrong-screen states; legitimate alerts are never hidden; the one centered result and one guarded bottom alert remain. `scripts/verify-ios-only-source.mjs` now guards the same single-owner condition. **13 isolated executable pure-policy assertions passed in Node 22 with TypeScript type stripping**, testing the exact policy source in a focused harness. These are not a full `npm run test:app` pass. Candidate source assertions, GitHub diff, and guarded publication are independent.

**PENDING:** A full project `npm run test:app`, `npm run typecheck`, `npm run lint`, `npm run ios:doctor`, native build, physical iPhone and user screenshot verification; do not claim native acceptance on the basis of pure-policy tests.

**Device acceptance:** Repeat voice Use with “Hello hello hello” and Ask with an unmatched phrase: one centered `No Results Found`, **no second red no-match text** below the dock. Check valid search results and ambiguous suggestions still show appropriately, and genuine microphone, camera, barcode, density and save errors remain available. Verify keyboard open/closed, multiple text lines, dark native glass, and scanner remain unchanged.

## Governance and delivery

Implementation follows repository `AGENTS.md`, local `.agents/skills/`, engineering constitution, ownership/registry, preservation and quality rules, and **Workflow A** (one detached complete candidate tree/commit, exact file diff, fresh main-head guard, non-force single fast-forward). No Superpowers, Context7, Figma or other external agents. The camera corrective `61263f5` is the pinned starting point and must be preserved unchanged. This corrective addresses only the unintended second no-results text, not any design or search-domain revision.
