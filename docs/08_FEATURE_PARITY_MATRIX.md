# 102-capability feature-parity and evidence matrix

This is the clean-reset capability contract; source implementation status is not a declaration of production equivalence or device validation. Historical production references were read-only. All provider functions are mocked unless later explicitly authorized.

| ID | Required behavior | Source status | Phase |
| --- | --- | --- | --- |
| PUB01 | Homepage and CTA journeys | Mock source built; device QA pending | 3,8 |
| PUB02 | Product feature preview | Mock source built; device QA pending | 3,8 |
| PUB03 | Plan comparison and mock checkout | Mock source built; device QA pending | 3,8 |
| PUB04 | About methodology and references | Mock source built; device QA pending | 3,8 |
| PUB05 | Article index filtering and details | Not feature-complete; requires next validation increment | 3,8 |
| PUB06 | Roadmap careers contact | Not feature-complete; requires next validation increment | 3,8 |
| PUB07 | FAQ help troubleshooting status | Not feature-complete; requires next validation increment | 3,8 |
| PUB08 | Terms privacy cookie preferences | Partial/mock; verify parity | 3,8 |
| PUB09 | Contact/feedback form validation | Mock source built; device QA pending | 3,8 |
| PUB10 | SEO page metadata and navigation | Not feature-complete; requires next validation increment | 3,8 |
| AUTH01 | Mock social sign-in choices | Partial/mock; verify parity | 3 |
| AUTH02 | Email-link sign-in pending/expiry/retry | Partial/mock; verify parity | 3 |
| AUTH03 | Session sign-out and account reset | Mock source built; device QA pending | 3 |
| AUTH04 | Onboarding progression/back/resume | Partial/mock; verify parity | 3 |
| AUTH05 | Identity and body measures | Partial/mock; verify parity | 3 |
| AUTH06 | Goals activity estimate and targets review | Partial/mock; verify parity | 3 |
| AUTH07 | New and returning demo personas | Mock source built; device QA pending | 3 |
| DAY01 | Date-scoped calorie/macro status | Mock source built; device QA pending | 4 |
| DAY02 | Previous/next/calendar date navigation | Mock source built; device QA pending | 4 |
| DAY03 | Meal grouped dated entries | Mock source built; device QA pending | 4 |
| DAY04 | Safe edit/delete and undo | Mock source built; device QA pending | 4 |
| DAY05 | Weight check-in data synchronized with Insights | Mock source built; device QA pending | 4 |
| DAY06 | Guidance/Brain behavioral status | Partial/mock; verify parity | 4 |
| LOG01 | Find recent/favorite/system foods | Mock source built; device QA pending | 5 |
| LOG02 | Quick log date/meal/time/servings | Mock source built; device QA pending | 5 |
| LOG03 | AI input: photo barcode voice text | Mock source built; device QA pending | 5 |
| LOG04 | Camera/photo permission and review | Partial/mock; verify parity | 5 |
| LOG05 | Barcode/manual code review | Partial/mock; verify parity | 5 |
| LOG06 | Voice transcript/cancel/retry | Partial/mock; verify parity | 5 |
| LOG07 | Natural language multi-food interpretation | Partial/mock; verify parity | 5 |
| LOG08 | Processing/error/recovery states | Partial/mock; verify parity | 5 |
| LOG09 | Single editable AI review | Mock source built; device QA pending | 5 |
| LOG10 | Optional image capture/replace without mandatory retention | Partial/mock; verify parity | 5 |
| LOG11 | Optional reanalysis with manual corrections preserved | Partial/mock; verify parity | 5 |
| LOG12 | Review date/category/portion and live nutrition | Mock source built; device QA pending | 5 |
| LOG13 | Save to Library independently from logging | Mock source built; device QA pending | 5 |
| LOG14 | Confirm and log, draft, grouped multi-item | Mock source built; device QA pending | 5 |
| FOOD01 | One base serving without meal category | Mock source built; device QA pending | 4,5 |
| FOOD02 | Edit identity nutrients ingredients and optional photo | Partial/mock; verify parity | 4,5 |
| FOOD03 | Browse foods recipes and meals | Partial/mock; verify parity | 4,5 |
| FOOD04 | Enable favorite edit delete and stable history | Partial/mock; verify parity | 4,5 |
| FOOD05 | Meal compositions and source attribution | Mock source built; device QA pending | 4,5 |
| FOOD06 | Premium limits for template definitions | Partial/mock; verify parity | 4,5 |
| AUTO01 | Enabled/disabled list filter/search | Mock source built; device QA pending | 7 |
| AUTO02 | Multiple independent occurrences per food | Mock source built; device QA pending | 7 |
| AUTO03 | Recurrence time/start/end/pause/stop | Mock source built; device QA pending | 7 |
| AUTO04 | Deduplication and exception handling | Partial/mock; verify parity | 7 |
| ADJ01 | Historical date total and selector | Mock source built; device QA pending | 7 |
| ADJ02 | Edit/add/delete historical meal entry | Mock source built; device QA pending | 7 |
| ADJ03 | Daily override/delta separate from food logs | Mock source built; device QA pending | 7 |
| HIST01 | Multi-day food log breakdown and drilldown | Partial/mock; verify parity | 7 |
| INS01 | Seven-day/date-range/custom history | Partial/mock; verify parity | 6 |
| INS02 | Calories/macro targets/balance trends | Mock source built; device QA pending | 6 |
| INS03 | Weight trend/check-ins/averages | Mock source built; device QA pending | 6 |
| INS04 | Brain insight guidance and methodology | Partial/mock; verify parity | 6 |
| SIM01 | Simulator local scenario editor | Mock source built; device QA pending | 7 |
| SIM02 | Timeframe/activity/nutrition/advanced influences | Mock source built; device QA pending | 7 |
| SIM03 | Scenario charts/feasibility/guidance | Partial/mock; verify parity | 7 |
| SIM04 | A4 report PDF from same model | Mock source built; device QA pending | 7 |
| PROFILE01 | Profile photo/identity/body/units/goals | Partial/mock; verify parity | 8 |
| PROFILE02 | Targets and preserved onboarding snapshot | Partial/mock; verify parity | 8 |
| PROFILE03 | Light/dark/system/accent preferences | Mock source built; device QA pending | 8 |
| PROFILE04 | Notifications reminders consent | Partial/mock; verify parity | 8 |
| PREMIUM01 | Premium value monthly/annual and trial | Partial/mock; verify parity | 8 |
| PREMIUM02 | Usage/entitlements/subscription/restore demo | Partial/mock; verify parity | 8 |
| PREMIUM03 | Platform provider and ads/consent boundaries | Partial/mock; verify parity | 8 |
| SUPPORT01 | Help/FAQ/contact/feedback | Mock source built; device QA pending | 8 |
| SUPPORT02 | Legal privacy/cookie/delete account | Partial/mock; verify parity | 8 |
| ADMIN01 | Restricted admin and Wiki feature | Not feature-complete; requires next validation increment | 8 |
| ADMIN02 | Demo persona reset and error scenarios | Partial/mock; verify parity | 8 |
| SYS01 | Designed light/dark/system semantic nutrition | Mock source built; device QA pending | 2,9,10 |
| SYS02 | Desktop tablet phone adaptive keyboard safe areas | Mock source built; device QA pending | 2,9,10 |
| SYS03 | Installable offline PWA and updates | Partial/mock; verify parity | 2,9,10 |
| SYS04 | iOS/Android native shells | Scaffold/contract only; native provider/build pending | 2,9,10 |
| SYS05 | Isolated mock data and no production traffic | Mock source built; device QA pending | 2,9,10 |
| SYS06 | Reduced motion accessibility/keyboard focus | Mock source built; device QA pending | 2,9,10 |
| SYS07 | Bundle/route/memory performance | Partial/mock; verify parity | 2,9,10 |
| SYS08 | No inert CTA or fake live integrations | Mock source built; device QA pending | 2,9,10 |
| NUT01 | One full macro/micronutrient form | Mock source built; device QA pending | 2,5 |
| NUT02 | Nullable unknown versus measured zero and coverage | Mock source built; device QA pending | 2,5 |
| NUT03 | Validated unit scaling mass/volume and yield | Mock source built; device QA pending | 2,5 |
| NUT04 | Label OCR fills only recognized nutrients | Mock source built; device QA pending | 2,5 |
| NUT05 | Source provenance and confidence without AI essays | Mock source built; device QA pending | 2,5 |
| NUT06 | Recipe composition and partial nutrient coverage | Mock source built; device QA pending | 2,5 |
| NUT07 | Tracking-only micronutrients without limits | Mock source built; device QA pending | 2,5 |
| NUT08 | Snapshot/provenance retained without photo storage | Mock source built; device QA pending | 2,5 |
| UX01 | One Search or Ask, mic, scanner and plus dock | Mock source built; device QA pending | 1 |
| UX02 | Shared scanner modes and label flow | Mock source built; device QA pending | 1 |
| UX03 | Original neutral themes and calorie/P/C/F icon family | Mock source built; device QA pending | 1 |
| UX04 | Adaptive phone/tablet/desktop spacing and focus | Mock source built; device QA pending | 1 |
| UX05 | Progressive disclosure with minimal visible copy | Mock source built; device QA pending | 1 |
| WID01 | Add/remove/reorder metric widgets from catalog | Mock source built; device QA pending | 6 |
| WID02 | Seven-day widget with week/month/year detail | Mock source built; device QA pending | 6 |
| WID03 | Weight log/edit from Weight widget | Mock source built; device QA pending | 6 |
| WID04 | Micronutrient trend and observation coverage only | Mock source built; device QA pending | 6 |
| COMM01 | Shared metered AI free tier and price policy study | Partial/mock; verify parity | 8 |
| HEALTH01 | Only HealthKit/Health Connect normalized activity, weight and Burn signals | Scaffold/contract only; native provider/build pending | 7,9 |
| QA01 | Console/a11y/visual screenshots and real device gates | Partial/mock; verify parity | 10 |
| QA02 | Prod readonly and mock-provider isolation | Mock source built; device QA pending | 10 |
| PUB11 | Complete public/auth/marketing demo route parity | Mock source built; device QA pending | 3 |
| FLOW01 | Capture inputs converge to one review transaction | Mock source built; device QA pending | 5 |
| FLOW02 | Capture processing correction cancel/retry/draft lifecycle | Mock source built; device QA pending | 5 |

## Quality gates
- Complete feature/route smoke, data correctness, empty/error states and browser evidence in both themes.
- Real installed iOS/Android/PWA builds, captured evidence and source-to-deployment SHA required before release.
- Captured/estimated micronutrients are tracking-only; an unknown nutrient is not a measured zero.
- Commercial and third-party AI/provider agreements not invented.
- Preserve production semantics without importing production code or secrets.
