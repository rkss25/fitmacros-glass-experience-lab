# 02 — Feature inventory & behavioral parity matrix
Audited source: fitmacros-prod commit 86d83e80d25dc0d50a86540606d21b313c5ad6b9. New lab implementation statuses are **NOT BUILT** unless otherwise noted.
Keys: P = production implementation exists; M = modernization preview implementation exists (often simulated); N = newly required lab demo flow; review against source before marking as complete.

| ID | Capability and required demo behavior | Existing evidence | Destination / acceptance focus |
| --- | --- | --- | --- |
| PUB01 | Homepage sections, real navigation and CTA journeys | P | Public / all CTAs work |
| PUB02 | Product features and interactive feature previews | P | Public / no inert demo |
| PUB03 | Pricing, plans, FAQ, plan comparisons and truthful mock checkout | P | Public / prices not invented |
| PUB04 | About, methodology, transparent claims and references | P | Public / content integrity |
| PUB05 | Article index, topic filters, article detail, related reading | P | Public / direct slug URLs |
| PUB06 | Roadmap, careers and contact information | P | Public / direct links |
| PUB07 | FAQ, support center, searchable help, troubleshooting, service status | P/M | Public + More / useful content |
| PUB08 | Terms, privacy, cookie preferences and consent | P/M | Public + More / editable local consent |
| PUB09 | Contact and feedback form validation, simulated submit/response | P/M | Public + More / no real send |
| PUB10 | SEO metadata, page titles, indexing intent, accessibility/navigation | P | Public / route-specific metadata |
| AUTH01 | Social sign-in entry points: Google, Facebook, platform-available Apple | P/M partial | Auth / mock disclosure and state |
| AUTH02 | Email-link sign-in, request, pending/expiry/retry/error | P/M | Auth / mock end-to-end |
| AUTH03 | Session sign-out, return to entry, account-switch/reset demo | P/M | Auth / local simulation |
| AUTH04 | Onboarding step progression/back/validation, resumable draft | P/M | Onboarding / can complete |
| AUTH05 | Name, gender, DOB, height, current and target weight | P/M | Onboarding / validated units |
| AUTH06 | Goal, activity level, estimates, recommended plan, targets review | P/M | Onboarding / meaningful calculation or bounded fixtures |
| AUTH07 | New-user / returning-user states and empty state | M | Demo scenarios / persistent within demo |
| DAY01 | Daily nutrition totals (calories/eaten/burned, P/C/F) with targets | P/M | Today / from ledger |
| DAY02 | Switch daily dates via previous/next/calendar; direct URL where feasible | N (preview field unused) | Today / no hardcoded date |
| DAY03 | Daily meal entries grouped by category, each opens correct detail | P/M | Today / date-consistent |
| DAY04 | Delete/edit logs safely with confirmation and undo/recovery where designed | P/M | Today + Adjustment / history stable |
| DAY05 | Weight check-in: create/edit/delete/list, optional actual photo | P/M | Today + Insights / synchronized |
| DAY06 | Guidance, progress, goals, execution/behavior state | P/M partial | Today / clearly mock if engine absent |
| LOG01 | Browse/search food library, recent, favorites, templates/system foods | P/M | Quick Log / fast discovery |
| LOG02 | Quick Log chooses servings, meal category, date/time | P/M | Quick Log / correct derived totals |
| LOG03 | Four prominent capture methods: Photo, Barcode, Voice, Text | P partial, M 3 simulated, N text | Add / distinct capture |
| LOG04 | Photo camera/upload, permission/error/cancel/retry, review | P/M | Capture / simulation honest |
| LOG05 | Barcode scan/manual code, recognition/error/fallback/review | P/M | Capture / mock provider |
| LOG06 | Voice recording/transcript/edit/error/cancel/review | M simulated, P placeholder surface | Capture / mock speech marked |
| LOG07 | Text description AI interpretation including multi-food | N | Capture / realistic sample processor |
| LOG08 | Analysis processing/progress and failures with meaningful recovery | P/M | Capture / no fabricated actual inference |
| LOG09 | Unified editable review: name, description, details, ingredients, base serving/macros | M partial, N refinements | Review / user controls each field |
| LOG10 | Default method illustrations; optional take/upload/replace/remove image in ALL 4 methods | N | Review / images do not fake capture |
| LOG11 | Opt-in reanalysis, manual corrections preserved until accept | N | Review / never silent overwrite |
| LOG12 | Review selected date/time, category, servings, live nutrition | P/M | Review / two independent actions |
| LOG13 | Save corrected food definition to library independently of logging | N | Review / explicit toggle/action |
| LOG14 | Confirm & Log; save draft; multi-item grouped logging | N | Review / separate ledger mutations |
| FOOD01 | Create independent food definition, exactly one base serving | M partial / P legacy category | Food / NO category |
| FOOD02 | Create/edit description/details/ingredients/nutrition/photo/serving unit | P/M | Food / validation |
| FOOD03 | Browse saved foods, meals, favorites, system entries | P/M | Food + Manage Meals |
| FOOD04 | Enable/disable, favorites, edit/delete saved definitions with safe confirmation | P/M | Manage Meals / old entries preserved |
| FOOD05 | Meal grouping/composites, templates, source attribution | P/M | Manage Meals / true composition |
| FOOD06 | Premium quotas/locked templates and restoration messages | P | Manage Meals / simulated premium |
| AUTO01 | Dedicated Auto-Log list, enabled/disabled/filter/search | P/M variants | Auto-Log / clear status |
| AUTO02 | One food with multiple category/time/quantity occurrences | M, N vs prod legacy | Auto-Log / >1 valid occurrence |
| AUTO03 | Start/end date, repeat days, timing, pause/resume/remove | P/M | Auto-Log / scheduled logic |
| AUTO04 | Dedupe, missed dates, edits after scheduled occurrence, deleted slot behavior | P domain signals, N demo | Auto-Log / deterministic |
| ADJ01 | Dedicated historical date selector and day totals | P/M | Adjustment / deep-link date |
| ADJ02 | Add, edit, remove dated food entries; corrected nutrition reflected everywhere | P/M | Adjustment / audit snapshots |
| ADJ03 | Production-specific daily adjustment overrides/delta semantics | P | Adjustment / distinct from entry edit |
| HIST01 | Multi-day daily breakdown, per-day drilldown, range/custom dates | P/M | Insights / no primary History duplication |
| INS01 | Range presets and custom date range with honest empty data | P/M | Insights / real ledger |
| INS02 | Calories, macros, targets, balances, trends, comparison charts | P/M partial | Insights / color + labels |
| INS03 | Weight trend and check-ins, averages, pace, adherence/consistency | P/M partial | Insights / sample computation |
| INS04 | Overall progress/Brain signals, guidance, recurring patterns and methodology | P/M partial | Insights / no false real engine |
| SIM01 | Dedicated simulator entry; baseline scenario vs editable scenario | P/M | Simulator / isolated state |
| SIM02 | Goal/timeframe, nutrition/activity, advanced influences, reset | P/M | Simulator / complete editor |
| SIM03 | Projection paths, feasibility, plateau, assumptions, guidance and explanations | P/M partial | Simulator / same model |
| SIM04 | Export detailed A4 report/PDF from same scenario and outputs | P, M placeholder toast | Simulator / actual file verified |
| PROFILE01 | Identity, profile photo, body fields, unit preferences, goal edit | P/M | Profile / local updates |
| PROFILE02 | Targets/calorie/macro adjustments and onboarding snapshot | P/M | Profile / proper model |
| PROFILE03 | Theme Light/Dark/System, app accent, preferences persisted | P/M | Settings / no theme inversion |
| PROFILE04 | Notifications, reminders, privacy/cookie preferences | P/M | Settings / meaningful controls |
| PREMIUM01 | Premium value/plan, trial/upgrade, monthly/annual presentations | P/M | Premium / mock pricing noted |
| PREMIUM02 | Trial/entitlement usage limits, subscription state, restore/manage | P/M | Premium/Subscription / demo-only |
| PREMIUM03 | Platform-specific provider context and ad/consent gates | P | Premium/Settings / simulated boundaries |
| SUPPORT01 | Support, FAQ, troubleshooting, status, contact and feedback | P/M | More / functioning pages |
| SUPPORT02 | Terms, privacy, cookie controls, account deletion/request/restore | P/M | More / mock destructive confirmation |
| ADMIN01 | Admin-only tools and Wiki/knowledge feature | P; preview review controls M | Demo admin area / clearly restricted |
| ADMIN02 | Demo scenario selector/reset and test errors | M | Preview Controls / stable fixtures |
| SYS01 | Light, dark and system appearance with cross-theme semantic charts | M | All / tested |
| SYS02 | Desktop, tablet, iPhone/Android browser adaptive, keyboard/touch/safe areas | P/M | All / tested with evidence |
| SYS03 | Installable, branded, offline-capable PWA shell and update path | P | Web / actual install |
| SYS04 | iOS Expo/React Native shell, Android Expo/React Native shell | P baseline | Native lab / actual device builds |
| SYS05 | Data isolation, mock persistence/reset, no paid services or production traffic | N | Global / security review |
| SYS06 | Reduced motion, accessibility, focus/keyboard, chart labels, screen readers | P/M partial | Global / test |
| SYS07 | Route loading, bundle and memory budgets, animation performance | N | Global / measured |
| SYS08 | No broken CTA, every mocked external action explicitly simulated | N | Global / end-to-end |

## Status policy
A row can be: NOT BUILT / SOURCE BUILT / STATIC TESTED / BROWSER VERIFIED / INSTALLED PWA VERIFIED / DEVICE VERIFIED / VISUAL APPROVED / DEFERRED WITH APPROVAL. Separate source of truth for every verification class; don't use a single "complete" flag. Initial lab domain-contract tests do not satisfy these feature journey rows.

## Review-required observations (not invented certainties)
- Historical adjustments have an existing specialized production delta representation. Re-check precise allowance before implementing edit UI and snapshots.
- Existing production meal templates have legacy category/defaultServing fields. New lab's Food Definition + Log + Schedule must not silently discard semantics needed by templates.
- Real Google/Facebook/Apple and email-link behavior depend on provider settings and cannot be verified in a mock-only lab.
- Production Brain outputs are complex and not all trivially recreatable; use independently marked deterministic fixtures for engine-owned guidance rather than ungrounded copy or a counterfeit scoring engine.
- Ad placements, quotas and subscriptions require nuanced parity as demonstrations without real vendors.
