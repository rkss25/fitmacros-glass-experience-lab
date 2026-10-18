# Rebuilt feature-parity and traceability matrix
Date: 2026-10-18 · Reset branch `experience-reset-20261018`
Status: ALL NEW-LAB IMPLEMENTATION ITEMS PENDING. A document is not implementation evidence.

## Provenance and confidence
The preceding lab's archived inventory was based on a read-only examination of `rkss25/fitmacros-prod` at `86d83e80d25dc0d50a86540606d21b313c5ad6b9`. We retain **capability identifiers and behavior**, not the rejected UI implementation or the old planning documents. Existing-production evidence was historically classified P (present), M (modernization preview), N (new requirement). These historical flags are NOT verification in the empty reset branch and do not indicate a tested real provider. This matrix is an accountable migration scope baseline; full line-by-line/current-runtime production parity audit remains a Phase 0 gate.

| ID | Functional requirement (reconciled with reset) | Intended destination / acceptance | Phase(s) | Reset branch status |
| --- | --- | --- | --- | --- |
| PUB01 | Homepage sections, real navigation and CTA journeys | Public / all CTAs work | 3 / 8 | Pending rebuild |
| PUB02 | Product features and interactive feature previews | Public / no inert demo | 3 / 8 | Pending rebuild |
| PUB03 | Pricing, plans, FAQ, plan comparisons and truthful mock checkout | Public / prices not invented | 3 / 8 | Pending rebuild |
| PUB04 | About, methodology, transparent claims and references | Public / content integrity | 3 / 8 | Pending rebuild |
| PUB05 | Article index, topic filters, article detail, related reading | Public / direct slug URLs | 3 / 8 | Pending rebuild |
| PUB06 | Roadmap, careers and contact information | Public / direct links | 3 / 8 | Pending rebuild |
| PUB07 | FAQ, support center, searchable help, troubleshooting, service status | Public + More / useful content | 3 / 8 | Pending rebuild |
| PUB08 | Terms, privacy, cookie preferences and consent | Public + More / editable local consent | 3 / 8 | Pending rebuild |
| PUB09 | Contact and feedback form validation, simulated submit/response | Public + More / no real send | 3 / 8 | Pending rebuild |
| PUB10 | SEO metadata, page titles, indexing intent, accessibility/navigation | Public / route-specific metadata | 3 / 8 | Pending rebuild |
| AUTH01 | Social sign-in entry points: Google, Facebook, platform-available Apple | Auth / mock disclosure and state | 3 / 8 | Pending rebuild |
| AUTH02 | Email-link sign-in, request, pending/expiry/retry/error | Auth / mock end-to-end | 3 / 8 | Pending rebuild |
| AUTH03 | Session sign-out, return to entry, account-switch/reset demo | Auth / local simulation | 3 / 8 | Pending rebuild |
| AUTH04 | Onboarding step progression/back/validation, resumable draft | Onboarding / can complete | 3 / 8 | Pending rebuild |
| AUTH05 | Name, gender, DOB, height, current and target weight | Onboarding / validated units | 3 / 8 | Pending rebuild |
| AUTH06 | Goal, activity level, estimates, recommended plan, targets review | Onboarding / meaningful calculation or bounded fixtures | 3 / 8 | Pending rebuild |
| AUTH07 | New-user / returning-user states and empty state | Demo scenarios / persistent within demo | 3 / 8 | Pending rebuild |
| DAY01 | Date-scoped calorie, P/C/F totals and established targets; calorie icon/flame and compact P/C/F cues; full food-row macros. | Today / from ledger | 4 | Pending rebuild |
| DAY02 | Switch daily dates via previous/next/calendar; direct URL where feasible | Today / no hardcoded date | 4 | Pending rebuild |
| DAY03 | Daily meal entries grouped by category, each opens correct detail | Today / date-consistent | 4 | Pending rebuild |
| DAY04 | Delete/edit logs safely with confirmation and undo/recovery where designed | Today + Adjustment / history stable | 4 | Pending rebuild |
| DAY05 | Weight records remain supported, but create/edit/delete/check-in is accessed through the Insights Weight widget/details (not a Today check-in CTA). | Today + Insights / synchronized | 6 | Pending rebuild |
| DAY06 | Guidance, progress, goals, execution/behavior state | Today / clearly mock if engine absent | 4 | Pending rebuild |
| LOG01 | Prominent Search or Ask unifies library search and text-assisted food input; recent and favorites discoverable. | Quick Log / fast discovery | 5 | Pending rebuild |
| LOG02 | Quick Log chooses servings, meal category, date/time | Quick Log / correct derived totals | 5 | Pending rebuild |
| LOG03 | Four AI-assisted methods: Search or Ask text, microphone voice, scan-mode meal photo and scan-mode barcode; Quick Entry with label OCR is an additional manual flow. | Add / distinct capture | 5 | Pending rebuild |
| LOG04 | Photo camera/upload, permission/error/cancel/retry, review | Capture / simulation honest | 5 | Pending rebuild |
| LOG05 | Barcode scan/manual code, recognition/error/fallback/review | Capture / mock provider | 5 | Pending rebuild |
| LOG06 | Voice recording/transcript/edit/error/cancel/review | Capture / mock speech marked | 5 | Pending rebuild |
| LOG07 | Text description AI interpretation including multi-food | Capture / realistic sample processor | 5 | Pending rebuild |
| LOG08 | Analysis processing/progress and failures with meaningful recovery | Capture / no fabricated actual inference | 5 | Pending rebuild |
| LOG09 | Shared editable Review and single Nutrition Facts form: food identity, ingredients optional, quantity/unit, macros and available micronutrients; avoid verbose explanation. | Review / user controls each field | 5 | Pending rebuild |
| LOG10 | Optional camera image/attachment for capture and review; photo retention is NOT required, and no blanket mandatory stored image. | Review / images do not fake capture | 5 | Pending rebuild |
| LOG11 | Opt-in reanalysis, manual corrections preserved until accept | Review / never silent overwrite | 5 | Pending rebuild |
| LOG12 | Review selected date/time, category, servings, live nutrition | Review / two independent actions | 5 | Pending rebuild |
| LOG13 | Save corrected food definition to library independently of logging | Review / explicit toggle/action | 5 | Pending rebuild |
| LOG14 | Confirm & Log; save draft; multi-item grouped logging | Review / separate ledger mutations | 5 | Pending rebuild |
| FOOD01 | Create independent food definition, exactly one base serving | Food / NO category | 4–5 | Pending rebuild |
| FOOD02 | Create/edit description/details/ingredients/nutrition/photo/serving unit | Food / validation | 4–5 | Pending rebuild |
| FOOD03 | Browse saved foods, meals, favorites, system entries | Food + Manage Meals | 4–5 | Pending rebuild |
| FOOD04 | Enable/disable, favorites, edit/delete saved definitions with safe confirmation | Manage Meals / old entries preserved | 4–5 | Pending rebuild |
| FOOD05 | Meal grouping/composites, templates, source attribution | Manage Meals / true composition | 4–5 | Pending rebuild |
| FOOD06 | Premium quotas/locked templates and restoration messages | Manage Meals / simulated premium | 4–5 | Pending rebuild |
| AUTO01 | Dedicated Auto-Log list, enabled/disabled/filter/search | Auto-Log / clear status | 7 | Pending rebuild |
| AUTO02 | One food with multiple category/time/quantity occurrences | Auto-Log / >1 valid occurrence | 7 | Pending rebuild |
| AUTO03 | Start/end date, repeat days, timing, pause/resume/remove | Auto-Log / scheduled logic | 7 | Pending rebuild |
| AUTO04 | Dedupe, missed dates, edits after scheduled occurrence, deleted slot behavior | Auto-Log / deterministic | 7 | Pending rebuild |
| ADJ01 | Dedicated historical date selector and day totals | Adjustment / deep-link date | 7 | Pending rebuild |
| ADJ02 | Add, edit, remove dated food entries; corrected nutrition reflected everywhere | Adjustment / audit snapshots | 7 | Pending rebuild |
| ADJ03 | Production-specific daily adjustment overrides/delta semantics | Adjustment / distinct from entry edit | 7 | Pending rebuild |
| HIST01 | Multi-day daily breakdown, per-day drilldown, range/custom dates | Insights / no primary History duplication | 7 | Pending rebuild |
| INS01 | Seven-day configurable metric widgets with linked week/month/year drilldown; custom range/history subject to entitlement decisions. | Insights / real ledger | 6–7 | Pending rebuild |
| INS02 | Calories, macros, targets, balances, trends, comparison charts | Insights / color + labels | 6–7 | Pending rebuild |
| INS03 | Weight widget, seven-day trend, entry/edit/check-in through widget and drilldown; optional weight-photo capability retained. | Insights / sample computation | 6–7 | Pending rebuild |
| INS04 | Overall progress/Brain signals, guidance, recurring patterns and methodology | Insights / no false real engine | 6–7 | Pending rebuild |
| SIM01 | Dedicated simulator entry; baseline scenario vs editable scenario | Simulator / isolated state | 7 | Pending rebuild |
| SIM02 | Goal/timeframe, nutrition/activity, advanced influences, reset | Simulator / complete editor | 7 | Pending rebuild |
| SIM03 | Projection paths, feasibility, plateau, assumptions, guidance and explanations | Simulator / same model | 7 | Pending rebuild |
| SIM04 | Export detailed A4 report/PDF from same scenario and outputs | Simulator / actual file verified | 7 | Pending rebuild |
| PROFILE01 | Identity, profile photo, body fields, unit preferences, goal edit | Profile / local updates | 7–8 | Pending rebuild |
| PROFILE02 | Targets/calorie/macro adjustments and onboarding snapshot | Profile / proper model | 7–8 | Pending rebuild |
| PROFILE03 | Theme Light/Dark/System, app accent, preferences persisted | Settings / no theme inversion | 7–8 | Pending rebuild |
| PROFILE04 | Notifications, reminders, privacy/cookie preferences | Settings / meaningful controls | 7–8 | Pending rebuild |
| PREMIUM01 | Premium value/plan, trial/upgrade, monthly/annual presentations | Premium / mock pricing noted | 7–8 | Pending rebuild |
| PREMIUM02 | Trial/entitlement usage limits, subscription state, restore/manage | Premium/Subscription / demo-only | 7–8 | Pending rebuild |
| PREMIUM03 | Platform-specific provider context and ad/consent gates | Premium/Settings / simulated boundaries | 7–8 | Pending rebuild |
| SUPPORT01 | Support, FAQ, troubleshooting, status, contact and feedback | More / functioning pages | 7–8 | Pending rebuild |
| SUPPORT02 | Terms, privacy, cookie controls, account deletion/request/restore | More / mock destructive confirmation | 7–8 | Pending rebuild |
| ADMIN01 | Admin-only tools and Wiki/knowledge feature | Demo admin area / clearly restricted | 7–8 | Pending rebuild |
| ADMIN02 | Demo scenario selector/reset and test errors | Preview Controls / stable fixtures | 7–8 | Pending rebuild |
| SYS01 | Designed neutral near-white and charcoal/near-black Light/Dark/System themes, semantic nutrient accents, selective glass; NEVER tinted all-green/all-blue. | All / tested | 2 / 9 / 10 | Pending rebuild |
| SYS02 | Desktop, tablet, iPhone/Android browser adaptive, keyboard/touch/safe areas | All / tested with evidence | 2 / 9 / 10 | Pending rebuild |
| SYS03 | Installable, branded, offline-capable PWA shell and update path | Web / actual install | 2 / 9 / 10 | Pending rebuild |
| SYS04 | iOS Expo/React Native shell, Android Expo/React Native shell | Native lab / actual device builds | 2 / 9 / 10 | Pending rebuild |
| SYS05 | Data isolation, mock persistence/reset, no paid services or production traffic | Global / security review | 2 / 9 / 10 | Pending rebuild |
| SYS06 | Reduced motion, accessibility, focus/keyboard, chart labels, screen readers | Global / test | 2 / 9 / 10 | Pending rebuild |
| SYS07 | Route loading, bundle and memory budgets, animation performance | Global / measured | 2 / 9 / 10 | Pending rebuild |
| SYS08 | No broken CTA, every mocked external action explicitly simulated | Global / end-to-end | 2 / 9 / 10 | Pending rebuild |
| NUT01 | One unified full Nutrition Facts edit form across inputs, with calories, macros, selected vitamins/minerals and source basis | Quick Entry / Food details / Review | 5 | Pending rebuild |
| NUT02 | Nullable unknown vs measured zero; missing observations remain blank, partial daily aggregates disclose coverage | Domain / Today / Insights | 2–6 | Pending rebuild |
| NUT03 | Portion/unit conversion from per serving, per 100 g/ml and supported household units, consistent recalculation with unit normalization | Domain / Review | 2–5 | Pending rebuild |
| NUT04 | Nutrition-label OCR prepopulates serving size, macros and only actually legible/available micronutrients; correction/retake flows | Quick Entry / Scan | 5 | Pending rebuild |
| NUT05 | Source/provenance for label/database/manual/AI estimate and source-quality review, without intrusive AI essays | Domain / Review | 2–5 | Pending rebuild |
| NUT06 | Meal/recipe ingredient composition to aggregate supported nutrients; partial data handled honestly | Library / Review | 2–5 | Pending rebuild |
| NUT07 | Micronutrients are TRACKING ONLY: no synthetic limits, deficit warnings, percent-of-goal or red/green adequacy | Insights / Nutrition Facts | 6 | Pending rebuild |
| NUT08 | Nutrition snapshot and provenance survive logging and library edits; privacy-safe optional image nonretention | Domain / Log | 2–5 | Pending rebuild |
| UX01 | Single compact bottom or context-aware Search or Ask + mic + scan + add experience, not a launcher full of promotional tiles | Primary Add Food | 1 / 5 | Pending rebuild |
| UX02 | Scanner camera switches meal photo/barcode; label scanner accessible within Quick Entry; shared familiar camera shell | Capture | 1 / 5 | Pending rebuild |
| UX03 | Neutral light/dark, restrained semantic color, selective glass and original icons; calorie flame and clear P/C/F | Design system | 1–2 | Pending rebuild |
| UX04 | Phone, tablet, desktop distinct purposeful layouts with comfortable search and balanced density; modal/keyboard/focus validation | All | 1 / 9 | Pending rebuild |
| UX05 | Progressive disclosure with short labels, minimal titles, no explanations as default surface | All | 1 / 9 | Pending rebuild |
| WID01 | Add/remove/reorder configurable metric widgets, each showing real last seven days from the ledger | Insights | 6 | Pending rebuild |
| WID02 | Widget click opens metric detail with week/month/year data and appropriate chart; gated history is mock until policy final | Insights | 6 / 8 | Pending rebuild |
| WID03 | Weight capture/edit accessible through Weight widget/detail only, not a separate Today CTA | Insights | 6 | Pending rebuild |
| WID04 | Micronutrient widgets show amount/trend and coverage only; no assumptions about personalized nutritional targets | Insights | 6 | Pending rebuild |
| COMM01 | Shared metered AI-assisted usage allowance proposed for free users, exact quotas/pricing pending financial study | Premium / Capture | 8 | Pending rebuild |
| HEALTH01 | Future HealthKit/Health Connect only: normalized persisted steps, workouts, duration, active energy, weight; Burn calibration and existing weight domain, not an exercise tracker | Burn / Activity | 7 / 9 | Pending rebuild |
| QA01 | No new UI/accessibility/console noise, screenshot approval independent from CI, verify actual browser/PWA/iOS/Android evidence | QA | 10 | Pending rebuild |
| QA02 | Production read-only and lab mock isolation, no copied credentials, no real user data or providers | Security | 0 / 10 | Pending rebuild |
| PUB11 | Demo public website, onboarding and marketing remain complete despite food-first authenticated navigation | Public | 3 | Pending rebuild |
| FLOW01 | Photo, barcode, voice, text, Quick Entry and label scan all converge on one user-verifiable multi-item review/save/log transaction | Review | 5 | Pending rebuild |
| FLOW02 | Simulated processing clearly identifies demo mode; edit/cancel/retry/recover/draft and user correction preservation | Capture | 5 | Pending rebuild |

## Completion policy
Never drop any row merely because its former screen is gone. Consolidate navigation only, not function. Every row must ultimately link to a real code owner, automated scenario, visual evidence and explicit web/PWA/native verification (or honestly marked deferral). Mark `Implemented (source)` separately from `Browser verified`, `PWA installed`, `iOS/Android tested`, `Visual accepted`.

## Navigation corrections
- DAY05, INS03, WID03: weight create/edit belongs in Insights Weight widget/detail, not Today.
- INS01, WID01/WID02: configurable seven-day widgets and drilldown supersede a fixed dashboard. Longer-history locking needs entitlement approval.
- LOG03, FLOW01: scanner/camera and manual label OCR are distinct capture modes but share one review.
- NUT02/NUT07/WID04: missing micronutrients are unknown, partial sums need coverage, personal micronutrient limits are NOT inferred.
- SYS01/UX03: neutral dark/light identity overrides the rejected greenish/blueish tinted visuals.
