# Approved fitmacros Food Logs + Insights — next visual review candidate
Date: 20 October 2026. This document is the consolidated implementation contract for the post-53846077 revision.
**User owns visual/device/functional acceptance. A deployed revision is not accepted without user review.**

## Visual language
- True black text (#000000), restrained semibold, use text scale rather than bold everywhere.
- Bright green primary accent; Calories red, Protein orange, Carbs green, Fats yellow, Water cyan.
- Flat, small five-nutrient circular icon badges; white Lucide strokes, colored values, no icon shadows. No card outlines.
- Brighter-than-card borderless white glass surfaces: real iOS 26+ glass via expo-glass-effect on supported compiled native builds, web CSS backdrop-filter fallback, conservative native fallback otherwise. Actual native/iOS glass NOT TESTED until device proof.

## Main navigation and diary
- Top Food Logs actions Share/Notifications/Lucide Settings in ONE capsule. Sticky header, initially no date subtitle; as carousel scrolls behind header, condensed title and date subtitle appear. Subtle fading/blur background; avoid a visible divider.
- Bottom four-destination floating capsule, icon labels close, stationary neutral highlight slides between destinations while the icon/label turn green. The Plus lives in a separate green circle on the RIGHT, outside the capsule; no Plus label. Opening modal hides bottom nav.
- Seven visible calendar dates: fixed centered selection region and scrollable/swipeable date content, no card or arrow buttons, tap moves date to center. Preserve selected day for meal logging and editing.
- Goal tiles are always two columns and never stretch an orphan tile; no nutrient icon; name, value vs target, nutrient-tinted progress track, concise status.
- Goals editing opens shared list modal of active and available metrics with +/−, drag handle and accessible move-up/down; five essentials cannot be removed but can be reordered. Persist layout.
- Tapping a goal tile opens seven-day weekly modal with stacked meal contributions Breakfast/Lunch/Dinner/Snack and selected-day breakdown; navigate weeks, never invent future entries.
- Nutrient Totals link immediately below Goals opens all 37 daily nutrient slots and % DV, % Calories Consumed and % Calorie Goal views, with missing data preserved.

## Meal presentation
- Separate external category label and small glass Plus on right; inside card a minimal expand/collapse control.
- Expanded with entries: colored five-nutrient summary ribbon ABOVE card, compact food list within card.
- Collapsed with entries: combined nutrient ribbon INSIDE card with food count + short names.
- No entries: no nutrient total; maintain very compact empty card.
- Food row taps open existing 37-nutrient snapshot/source detail modal, edit and safe delete. No shadow or unnecessary dividers.

## Insights
- Same half-width, no-stretch tiles slightly larger than Goals; previous seven days through today, source-calculated average with bar chart.
- Tap continues into shared Weekly, Monthly, Yearly trend details.
- Exactly the same widget-management modal and persistence, but optional tiles are removable.

## Focused food logging
- Global Plus and meal-specific Plus open shared modal (not routing to the old search page). Initial screen has six contextual non-scrolling suggestions, Manual Log, Something Else, and Search or Ask with microphone and scanner.
- No meal dropdown in initial modal. Final confirmation selects date-effective serving and meal category.
- Manual Log uses existing manual editor, persists custom food into My Library for future search.
- Typing searches deterministic official USDA curated library or saved My Library tab. "Ask" is explicit and starts with rules / reliable local library matches. Long descriptive or unmatched input MUST NOT be quietly assigned misleading nutrients; user sees transparent fallback until an authorized AI provider is configured.
- Web voice uses available browser speech recognition into same text/USDA lookup, separate modal with restart and close. Native speech integration remains NOT CONNECTED. No simulated transcription.
- Web photo/barcode uses device file capture/gallery; browser BarcodeDetector is used when available, with manual barcode fallback to verified catalog lookup. True native camera controls / photo interpretation and AI estimate provider are NOT CONNECTED in this Lab; do not simulate results or falsely advertise them.
- Always review matched food/source/nutrient data and serving/meal before saving. Preserve 37 null-safe nutrient slots. Genuine USDA library replaces AI nutrient estimates only when identity/preparation/ingredients reliably match.
- A real AI estimation provider (Gemini), nutrition quality benchmarking, image recognition and native device integration require dedicated follow-up implementation; no credentials, endpoints, usage limits or fake nutrients in the Lab.

## Engineering and verification
- Workflow A: complete candidate using pinned main GitHub tree, source/type/import checks and diff hygiene, one guarded non-force release to main, verify matching Vercel SHA/READY.
- Current base 53846077155605bb328d9d524f7a99faf8d6d8e2. Preserve 12,682 official USDA records built on npm install, 37 nutrients, dates, onboarding, state and provider boundaries. Never touch fitmacros-prod.
- Automated checks are diagnostics, not substitute for user validation. Report unrun native/photo/voice/AI and visual user-review gates honestly. Keep the 8 agents / 17 skills / original architecture intact.
