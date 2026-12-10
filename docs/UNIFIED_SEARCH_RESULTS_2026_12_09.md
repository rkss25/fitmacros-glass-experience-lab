# Unified search results — 09 December 2026

## Approved contract

Only active Log Food Search/Ask has All, Recents, Favorites. All includes matching curated, personal, history and favorite identities. Recents uses eligible real logged entries and newest applicable snapshot, relevance then recency. Favorites uses persisted membership and relevance. Counts are full distinct fetched metadata matches, not displayed rows, initial-page counts or sums of overlapping views. Use catalog's explicit identity/equivalence metadata, never name-only deduplication. Preserve preparation variants, source and nutrient/portion snapshots. Catalog content, Library category browsing and initial suggestions are not redesign scope.

Canonical owners: `searchResults.mjs` orchestrates discovery, independent direct saved lookup, merge, rank and counts; `discovery-query.mjs` owns indexed metadata ranking; existing catalog adapters own hydration and offline fallback. Exact normalized names outrank phrase/prefix and alias/attribute/related matches. Personalization only breaks ties within relevance tiers, with bounded recent frequency. The native selector remains `SegmentedTabs` → `NativePeriodTabs`; counts are opt-in and native values are compact exact text suffixes, without a replacement selector. Fallback uses a smaller count font. Native independent count typography is not available through the existing string-valued selector API; device verification of fit, VoiceOver and selector motion is open.

One continuous virtualized list with shared result content and grouped surfaces. Initial 20 items, incremental 20, batch hydration <=100, retained cache across tabs in current result context, indexed metadata cache, and per-query result windows. No redundant category queries, artificial total or arbitrary 500-result cap. Empty query retains matching personal/saved suggestions, without materializing the whole catalog. Each selected empty tab has one shared empty state; all tabs remain present. Typing/voice/clearing retain tab, review return retains tab and query, close resets to All. No automatic Ask or keyboard dismiss on tab switches. Preserve measured filled-list and fixed empty-state dock clearances and the native scroll-under header.

## Evidence

Pinned source: cf7fca686a21f9a37d3b83d93bc536b28bc20234.

Executed isolated JavaScript using exact repository module bodies with imports supplied in the execution isolate. Actual authoring gzip decoded; rebuilt index from all 9,473 entries, no catalog edits. Four focused regression tests passed (23 assertions). Final real-catalog benchmark and added real-data test body passed 97 assertions; prior 40-row trial additionally checked saved matches outside initial page and logged snapshot retention. The final 20-row configuration:
 
| Query | Unique indexed matches | First result |
|---|---:|---|
| Egg | 294 | Egg |
| Fried Egg | 31 | Fried Egg |
| Chicken | 592 | Chicken |
| Chicken Breast | 59 | Chicken Breast |
| Chicken Adobo | 4 | Chicken Adobo |
| Rice | 500 | Rice |
| Pinoy spaghetti | 1 | Filipino-Style Spaghetti |
| calamansi | 27 | Calamansi Juice, Unsweetened |
| lye water | 3 | Suman sa Lihiya |
| eggpl | 12 | Eggplant |
| zzqvxnomatch | 0 | — |

Across these 11 queries, prior four category/window calls versus new unified metadata and initial visible window: 32 vs 10 nonempty hydration calls, 165 vs 140 hydrated rows, single isolated elapsed sample 108 vs 80 ms (not a device latency claim). Existing bounded catalog search first-30 identity ordering matched on all 11 queries. Counts required zero hydration; incremental second page hydrated only missing rows; repeated first page did not hydrate again. Separate synthetic 650-row test verified beyond-500 counts, same-name distinct IDs, independent favorites/recents and exact preparation beating frequency. The protected-catalog test's new body ran against reconstructed authoring data; full encrypted artifact/signature tests were not executed here.

Regression protection: tests/unified-search-results.test.mjs, tests/protected-catalog.test.mjs, migrated app search contracts and iOS source validator. Do not restore the superseded five-section assertions; retain all unrelated assertions.

## Preservation and open gates

Do not modify QuickSearch.tsx, quickSearchKeyboard.ts, useInlineSpeechSearch.ts, BottomTaskDockTransition.tsx or taskDockGeometry.ts for results layout. Keep accepted 29pt resting group, 17pt typing sides, 8pt keyboard clearance, WillHide settling, stationary voice, external X, waveform, 600ms minimum transcribing, cancellation/delivery, persistent input, upward four-line editor, photo/barcode/Ask and native glass. Confirmations, portions, persistence and offline catalog ownership are unchanged.

No dependency-backed complete TypeScript, lint, Expo build or native/physical-device run was available in the connector execution environment (no checkout or installed app dependencies). Source and isolated executable checks are not proof of keyboard animation, device offline launch/logging, actual native selector appearance or accessibility. These remain open. On iPhone verify rapid typing, voice/keyboard geometry, tab/empty state transitions, large-count fit, scroll-under header, long scrolling, favorite updates, confirmation return and saving, all other segmented consumers and airplane-mode operation. Do not claim these have passed.

### 10 December refinement — shared ingredient context
Count labels use parentheses with a regular, muted suffix. The counted iOS path uses the same system SwiftUI segmented Picker primitive with composed labels; ordinary tabs retain the original control. Shared source inventory and paginated results move into FoodSearchResults. Add Ingredient consumes the same search with an eligibility context and the shared isolated portion editor; selection updates the parent dish draft only. Native index transport exposes eligibility metadata without full nutrient hydration. No changes to the protected catalog or QuickSearch implementation are intended. Normal ranking, saved membership and ingredient eligibility need regression coverage; native rendering and interactions remain unverified until a device run.

### Publication evidence — 10 December 2026
User explicitly authorized direct-main publication with native/device validation to follow. Four isolated search-model scenarios passed in the connector's JavaScript execution environment (fixture URL parser; not the dependency-backed app suite). Exact prepared tree comparison found 31 changed or added files and no deleted files; QuickSearch, keyboard geometry, protected catalog asset and package manifest were unchanged. Full dependency-backed typecheck, lint, app/domain suites, catalog parity, native Swift compilation, and real-device visual/interaction acceptance remain NOT TESTED. Source preparation does not establish runtime correctness; specifically verify counted native Picker labels, ingredient eligibility and add/edit/cancel, nutrient reconciliation and Date/Category alignment on the installed build. No external or native validation is represented as passed.
