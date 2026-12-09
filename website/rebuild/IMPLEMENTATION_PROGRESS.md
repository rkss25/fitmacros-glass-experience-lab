# fitmacros Lab — Website Implementation Progress

## Latest development checkpoint — 9 December 2026 (unpublished)

Owner directed accelerated continued implementation. Live Lab main re-read at `350765179cdf547f05278cd12f818d02dd2646c0`, tree `e76a3ca0210efdb2aaa1a9dc2354906afc8f601b`. Existing project only; no test push, no Git write, no Vercel mutation or deployment this session. Prior approved skip update was acknowledged but exact independent readback still unavailable. No new owner approval required. Previous notes below are retained as evidence; this checkpoint supersedes their status summaries.

| Phase | Current state | Remaining work |
|---|---|---|
| P00 | Read-only baseline/governance complete for sequencing | Verify safeguard and guarded Workflow A publication |
| P01 | Architecture, templates, tokens, search and media validation implemented | Actual Work Sans/Manrope WOFF2 and license acquisition (network blocked); Node 24 test; formal validation |
| P02 | Home and shared responsive header/footer implemented locally | Complete final editorial selections, visual/reference acceptance and true browser navigation |
| P03 | Features hub plus four detail pages implemented locally | Final fidelity, claim and visual checks |
| P04 | Integration hub plus two platform detail pages implemented locally | Planned integration claims remain qualified; visual/reference acceptance |
| P05 | Listing/search template present, 16 article identities retained | Complete byte-verified editorial migration, article renderer, original lead imagery and review; article routes withheld |
| P06 | Support hub and seven source-informed iOS guide pages implemented | Remaining 13 guide records gated; original source/evidence and complete search QA |
| P07 | Nine utility pages implemented with qualified copy | Original methodology/legal migration, terms/privacy/cookies/delete-account, legacy route and external contact verification |
| P08 | Some cross-page QA executed | Full browser, accessibility, performance, redirect, visual consistency and content checks |
| P09 | Not accepted | Complete all required review content and G1 |
| P10 | Not started | Existing protected Lab project only, after G1 and verified settings |
| P11 | Not started | Separate launch authorization and release evidence |

**Implementation evidence:** `--preview` emits 26 real routes (19 of 40 mandatory routes, 7 of 20 conditional guides), 60 files. Shared layout, responsive disclosure navigation, finite reduced-motion walkthrough, product panels, support browsing, shared ranking and independent search indexes. 10 source-informed app illustration masters, 10 responsive variants, 3 original abstract decorative illustrations. Not native screenshots or release evidence. Product examples use explicitly illustrative rice portions and sample values, not a purported verified catalog record. Original article/legal text is not silently replaced with invented summaries. Contact handoff remains review-only. Source references include Logs, Insights, Library, category, QuickSearch, LoggingModal, FoodDetailsContent, FoodEntryContent, MetricTile, tokens, PersonalLibraryEditor, personalLibraryCategory from the pinned Lab main, and read-only production content from `5cc169604d0d7d0e80ff08f34c28f901d74280fd`.

**Executed validation:** Node 22.16.0, `node --test captures.test.mjs tests/*.test.mjs` **25/25 pass**; FFmpeg full decode **23/23**; loopback HTTP **26/26** routes (all noindex), 67 unique internal references checked, genuine unknown-path HTTP 404; Chromium static harness **65/65** render checks (13 representative routes × 320, 390, 768, 1024, 1440 widths), 3 interaction checks (desktop disclosure/Escape focus, mobile finite reduced-motion reel, support search/empty/clear). Browser normal navigation was blocked; static harness inlines CSS/images/modules, uses actual local search-index fixture and stubs history writes, so no real browser navigation, URL/history integration, touch/device, responsive source selection, or full accessibility acceptance claimed. Final preview screenshots inspected at 1440 and 390. Review build correctly rejects missing `/articles`; full build correctly rejects unresolved `CL-01:ios`. Existing P01 contrast evidence is historical and does not certify all added UI. Font files unavailable; current rendering uses system fallbacks. No G1/G2/G3 pass.

**Next execution priority:** complete original editorial/legal migration and required media, finish font assets and real browser QA, then verified publication and G1/P10 in order. Do not deploy unfinished pages. Evidence under `validation/current-*` and `validation/preview-build.json` in the local delivery package. Canonical repository tracker is still this single file.

---


**Unpublished P00/P01 continuation — 9 December 2026.** Intended authoritative repository path: `website/rebuild/IMPLEMENTATION_PROGRESS.md`. The existing tracker and baseline evidence are carried forward, not restarted. The owner has authorized P00 closure and P01 source implementation, including local continuation while connected publication is unsafe. Source work exists locally; no Git objects/ref writes or deployment. The owner-approved Vercel skip-setting reassertion was submitted and acknowledged; exact setting readback remains unavailable. P00 read-only work complete for sequencing, publication/acceptance open; P01 implemented in substantial part, validation/acceptance open. Latest owner hosting correction supersedes contradictory historical notes below.

## Authority and immutable input

- Website Delivery Contract — Implementation Readiness Edition · Final, 55 pages, SHA-256 `aaa3ee484e3f8ed2b9bc2c5873d58f5059471a8bab43a7610db81a05f8682613`.
- Website Implementation Master Plan, 23 pages, SHA-256 `ece370bc60c71621b8868a3fc8f8f38e6295f63bcda4c664809db3dae90c8602`.
- Owner authorization 2026-12-09 (latest): reuse the existing Lab Git repository and its existing Vercel project `fitmacros-glass-experience-lab`; retain Git link, replace old site at P10, no separate project. Keep the existing verified build-skip safeguard. P00 closure and P01 implementation authorized; no deployment before P10, no public launch, native or production changes.
- Live Lab `rkss25/fitmacros-glass-experience-lab/main` pinned and re-read: `350765179cdf547f05278cd12f818d02dd2646c0`; tree `e76a3ca0210efdb2aaa1a9dc2354906afc8f601b`; message “Unify Log Food search results and indexed match counts.” Private repository; GitHub permissions include push. No commit created or published; delivered SHA: **none**.
- Read-only production `rkss25/fitmacros-prod/main`: `5cc169604d0d7d0e80ff08f34c28f901d74280fd` (same as contract pin). Never publish there.
- The numbered core governs; reference images are composition examples, not product evidence. G1 at P09, G2 at P10, G3 at P11. Native release evidence is G3 only.

## P00 tasks and evidence

| Task | Work | Validation | Acceptance / next action |
|---|---|---|---|
| P00.01 | Baseline refreshed; relevant governance and builder source inspected | Live main/tree unchanged; six byte-matched files built locally; iOS-only config; no capture manifest/assets | Baseline and scoped governance review complete; re-read full affected files when constructing P00 delivery |
| P00.02 | Ownership, routes, claims inventoried; owner policy authorization recorded | Source reconciliation passed; existing Lab project verified Git-linked and sole authorized target | B-01 skip-setting reassertion acknowledged; exact independent readback unavailable; keep Git link, no test push; source work can proceed |
| P00.03 | Tracker drafted with all task IDs, pins, blockers and next actions | Local draft only; no published SHA | Blocked for repository initialization by B-01; publish through one guarded Workflow A transaction |
| P00.04 | Builder/test inspection and source reconciliation | 5/5 prior exact-source tests PASS; source URL sets match; preview build PASS; full/review modes fail as expected; partial public content retrieval | Source/build baseline complete; exact HTTP status and live sitemap unverified; P07 recheck required |

**Overall:** P00 read-only baseline and authority work complete for sequencing, connected publication blocked pending safeguard confirmation. P01 local development continued by explicit owner authority. No phase acceptance or G1/G2/G3 acceptance.

## B-01 — governance decision and operational blocker

The owner's explicit authorization resolves the policy ambiguity **in principle**: the native iOS Lab remains non-deployable; a single standalone marketing/support site rooted at `website/rebuild` may receive protected Vercel review only after phase prerequisites and operational safeguards. This does not amend the published repository until Workflow A completes. Keep the two canonical delivery skills byte-for-byte unchanged. Do not deploy P00 or incomplete website phases.

Vercel read-only evidence (team `team_xPcMj8sbulV4LPuyj942YEro`, hobby plan):

| Project | ID | Verified Git mapping / state |
|---|---|---|
| fitmacros-lab-website | `prj_RRs7Fyvam8JOJowoFurwPZskwkC5` | Exists; absent from linked-project context and Lab repository-ID filter. No current Git link verified. Returned Node 26.x; root/build/output/ignore settings not surfaced. SSO enabled `all_except_custom_domains`; only listed domain is `fitmacros-lab-website.vercel.app`. Actual signed-out protection not tested. |
| fitmacros-glass-experience-lab | `prj_1lAX4B642GVtOON7h5TprFTNyHIO` | Git-linked to `rkss25/fitmacros-glass-experience-lab`; only project returned by repository ID `1424038898` filter. Git source confirmed on latest deployment matching current main; eight recent main deployment records CANCELED. Historical `exit 0` ignore setting documented; current value not returned by connector. |
| fitmacros-lab-design-review | `prj_psNYEAISJQZ4nvZEj8jkOQ0zL8ey` | Not listed as Git-linked; not authorized as a second review target. |
| fitmacros-prod | `prj_VrP4YAJMViXa5qF3PJGRVnqYwDZ9` | Git-linked to `rkss25/fitmacros-prod`, not Lab. No production mutation. |

**CURRENT DECISION (supersedes former disconnection/separate-project recommendation):** Retain the existing Git link and use `fitmacros-glass-experience-lab` (`prj_1lAX4B642GVtOON7h5TprFTNyHIO`) as the only P10 review target. Separate `fitmacros-lab-website` and design-review projects are not used or modified. Latest readback: main remains `350765179cdf547f05278cd12f818d02dd2646c0`, project live=false, latest deployment `dpl_sgqBESPdWxesCUCaNetJzPHYwjqa` CANCELED, exact main SHA, Git source. Historical `exit 0` documented by the 18 November corrective record; eight recent canceled records previously verified. Official Vercel project-settings documentation confirms `exit 0` aborts builds (CANCELED), does not eliminate deployment records or quota consumption. Current project response does not include the live `commandForIgnoringBuildStep` field; current value and cancellation cause cannot be certified. Browser connector unavailable in this chat. Owner confirmation of live Ignored Build Step = `exit 0` / Don't build anything is the remaining readback; if different or unverifiable, the smallest reversible change is to reassert that setting on this project alone with explicit approval. No disconnection or test push. P10: root `website/rebuild`, command `node build.mjs --review ./dist`, output `dist`, Node 24 LTS target, protected access/noindex, exact SHA and rollback evidence. Current project reports Node 24.x, SSO `all_except_custom_domains`; actual signed-out protection and all P10 configuration are not verified. No deployment or domain changes.

## Source owners and intended delivery scope

- `website/rebuild/build.mjs`: standalone Node builder; `site-content.mjs`: page content; `index.html`, `site.css`, `site.js`: current Home/style/behavior; `captures.mjs`, `captures.test.mjs`: legacy media gate; `README.md`, `PRODUCT_SITE_BRIEF.md`: old site instructions, subordinate to locked contract. Retire the rejected sibling browser diary as a competing website owner; do not deploy it. Preserve native app, data, catalog, auth, billing, Firebase and unrelated owners. P01 replacement source is now locally implemented; pending Workflow A retirement/readback below.
- Existing builder source emits `index.html`, `features.html`, `help.html`, `privacy.html`, `availability.html`, `site.css`, `site.js` and optional capture files. `--preview` only bypasses capture manifest. Default requires missing `captures.json` and four authentic iPhone images; `--review` not implemented. This is known P01 work, not a requirement to obtain screenshots. Actual baseline preview/full/review commands now executed; see new evidence below.
- Production read-only input owners: `public/sitemap.xml`, `src/web/seo/routeManifest.js`, `src/features/public/articles/articleRegistry.js`, `waveAArticles.js`, `waveBArticles.js`, `src/app/(public)/` route tree and `src/app/(auth)/login.tsx`. P05 preserves substantive content, sources and exact slugs. P07 reconciles again, including actual HTTP. No private catalog export.
- P00 expected touched scope when unblocked: new canonical tracker; narrowly reconcile `docs/DEVELOPMENT_WORKFLOWS.md` and current governance pointers in `AGENTS.md`, applicable engineering/quality/handoff docs after complete base-SHA reads. Keep old native decisions intact. P00 documentation scope only; P01 standalone builder changes are independently authorized. No app code, dependencies, workflows, native configuration or generated artifacts. Exact changed path list must be checked before detached commit. No parallel status file.
- P01 schema direction: one manifest for routes, dispositions, claims, media, articles and support readiness; single template/render owner; separate search indexes sharing one pure matcher; static output only. All ready links resolve; pending claims/guide branches remain truthful. Fresh output dirs, review/full behavior and real HTTP 404; phase-specific tests, whole-site acceptance only at P09. Local Node 22.16.0 available, exact supported LTS production pin to reconcile with Vercel at P01. Do not add hosted CI.

## Validation ledger

| Check | Result | Evidence |
|---|---|---|
| Locked PDFs | PASS | Actual pages 55 and 23; SHA-256 above; extracted all pages; visual reference atlas and editorial examples inspected. |
| Live repository pins and Lab tree | PASS | GitHub commit/tree reads; untruncated tree; repeated main read unchanged. |
| Source migration set | PASS | Production sitemap 29 paths; SEO manifest 13 public base paths + 16 article paths (6 base, 6 Wave A, 4 Wave B); distinct slug count 16; set differences empty; 10 wave record references; 4 noindex utilities and external login verified by manifest and route tree. |
| Existing capture tests | PASS 5/5 | Node v22.16.0 on Linux; `node --test captures.test.mjs`. Both source files checked against GitHub blob hashes before running: `captures.mjs` `da6c720abf4071b959fff5a74befa3ebce87f444`; `captures.test.mjs` `92f04b2bfd598f67d36db9ca693b9b2efec566a7`. Fixture headers only; no real image decoding. |
| Ordinary GitHub Actions trigger | SOURCE CHECK PASS | Only `.github/workflows/curated-catalog-acquisition.yml`; push trigger main + exact workflow path, manual dispatch also allowed. Proposed docs-only changes do not match. Vercel separate. |
| Live HTTP migration | PARTIAL CONTENT / HTTP NOT TESTED | 30/34 public URL content retrievals via web; 4 articles inaccessible by retrieval; live sitemap and unknown route unavailable. Some retrieved pages were cached. curl DNS failure (exit 6, HTTP 000). No fresh exact status/header claims. |
| Vercel mapping / trigger | VERIFIED TRIGGER; PUBLICATION BLOCKED | Latest deployment `source=git`, exact current main SHA, CANCELED; 8/8 recent records canceled. Historical ignored build command `exit 0`; live setting not exposed. Current live skip-setting readback required before publication; retain Git link. |
| Baseline build / rendered browser / native / deployed smoke | BASELINE PREVIEW PASS; OTHER GATES NOT TESTED | Actual preview output verified; legacy full/review expected failure, existing destination rejected. No new browser/native/deployment acceptance. |
| Workflow A write/compare/non-force update/readback | NOT RUN | Stopped before Git object creation due to B-01; no candidate/branch/PR. |

## Route inventory

All paths below refer to the future standalone site except the explicitly external login. Retained source paths use `https://fitmacros.app` as read-only origin. No redirects, links, routes or website pages were implemented in P00.

| Route | Disposition / owner |
|---|---|
| `/` | P02 replace Home |
| `/features` | P03 replace hub |
| `/pricing` | P07 retain/revalidate |
| `/about` | P07 retain/revalidate |
| `/methodology` | P07 retain/revalidate |
| `/contact` | P07 retain routing-only; external handoff requires verification |
| `/support` | P06 replace hub |
| `/articles` | P05 retain listing |
| `/roadmap` | P07 retain/revalidate |
| `/careers` | P07 retain/revalidate |
| `/terms` | P07 retain/revalidate |
| `/privacy` | P07 retain/revalidate |
| `/cookies` | P07 retain/revalidate |
| `/articles/how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong` | P05 retain; ART-01 |
| `/articles/how-much-protein-do-you-actually-need-per-day` | P05 retain; ART-02 |
| `/articles/cutting-vs-bulking-vs-maintenance-how-to-choose-and-how-long-to-stay` | P05 retain; ART-03 |
| `/articles/why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them` | P05 retain; ART-04 |
| `/articles/meal-prep-for-macro-tracking-the-approach-that-actually-saves-time` | P05 retain; ART-05 |
| `/articles/when-to-adjust-your-targets-and-when-to-stay-the-course` | P05 retain; ART-06 |
| `/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent` | P05 retain; ART-07 |
| `/articles/why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence` | P05 retain; ART-08 |
| `/articles/how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes` | P05 retain; ART-09 |
| `/articles/manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense` | P05 retain; ART-10 |
| `/articles/what-observed-tdee-means-and-when-you-should-not-trust-it-yet` | P05 retain; ART-11 |
| `/articles/why-historical-targets-matter-when-reviewing-old-food-logs` | P05 retain; ART-12 |
| `/articles/plateau-water-weight-or-logging-noise-what-to-check-before-changing-calories` | P05 retain; ART-13 |
| `/articles/protein-is-on-target-but-calories-are-not-how-macro-crowding-happens` | P05 retain; ART-14 |
| `/articles/how-to-build-repeat-meals-without-eating-the-exact-same-thing-every-day` | P05 retain; ART-15 |
| `/articles/a-30-day-macro-review-what-to-look-at-before-changing-your-plan` | P05 retain; ART-16 |
| `/faq` | P07 retain noindex |
| `/troubleshooting` | P07 retain noindex |
| `/status` | P07 retain noindex |
| `/delete-account` | P07 retain noindex |
| `/features/food-logging` | P03 new route |
| `/features/auto-log` | P03 new route |
| `/features/nutrition-insights` | P03 new route |
| `/features/food-library` | P03 new route |
| `/integrations` | P04 new route |
| `/integrations/apple-health` | P04 new route |
| `/integrations/health-connect` | P04 new route |
| `/login` | Existing external resolver only, P07/P11; never Lab auth |
| Unknown path | P07/P09 real 404, noindex |

Baseline: 29 canonical paths, 4 utilities, 7 new hub/detail paths = 40 planned non-guide site routes; up to 20 guide paths, ready-only; login external. App-only routes, modernization, digital association and auth endpoints excluded. No redirects authorized.

### Support inventory (P06, not ready)

| Category | Slugs (`/support/` prefix) |
|---|---|
| Getting Started | `getting-started` |
| Logging | `search-food`, `favorites-and-recents`, `portions-and-serving`, `edit-or-remove-food`, `offline-and-recovery` |
| Library | `recipes-and-ingredients`, `nutrition-estimates` |
| Nutrition | `unknown-vs-zero` |
| Auto-Log | `auto-log-setup`, `auto-log-pause-stop` |
| Integrations | `apple-health-setup`, `apple-health-troubleshooting`, `health-connect-setup`, `health-connect-troubleshooting` |
| Account & Privacy | `privacy-and-data`, `billing` |
| Logging (conditional) | `voice-logging`, `barcode-logging`, `photo-logging` |

### Claims (P03/P04/P11)

| Claim | Initial evidence boundary |
|---|---|
| CL-01 Food logging | Source-only iOS unified search; device/Android proof open |
| CL-02 Auto-Log | Planned mandatory Release 1; no fabricated workflow |
| CL-03 Insights | Scope confirmed; device values/limits unverified |
| CL-04 Library | Scope confirmed; source labels and coverage to inspect in phase |
| CL-05 Apple Health | Planned mandatory iOS; native evidence open |
| CL-06 Health Connect | Planned mandatory Android; Lab config iOS-only |
| CL-07 Voice/barcode/photo | iOS permission declarations only, not runtime proof |
| CL-08 Offline | Unverified |
| CL-09 Tiers/availability | Unverified; no invented store links/prices |

All source mockups labeled sample data when needed; no claim marked verified. Asset slots CAP and ART remain future implementation work. Contract references 25–55 guide original compositions, never copied competitor art.

## Master phase dashboard

P02–P11 remain Not Started / Not Tested / Not Accepted, no delivered SHA. P01 local implementation and scoped validation are recorded below; font acquisition and exact publication remain open. P00 source baseline checked; publication blocked. Task IDs from the locked runbooks:

| Phase | Tasks | Next action |
|---|---|---|
| P00 | P00.01–P00.04 | Verify current build-skip safeguard and finish P00 publication |
| P01 | P01.01, P01.02, P01.03, P01.04 | Local foundation implemented; finish font asset/license gate, validate and publish when safe |
| P02 | P02.01, P02.02, P02.03, P02.04 | Chrome, Home, finite reel and hero |
| P03 | P03.01, P03.02, P03.03, P03.04 | Four feature pages |
| P04 | P04.01, P04.02, P04.03 | Integration hub/details and claim records |
| P05 | P05.01, P05.02, P05.03, P05.04 | Editorial migration, imagery, listing and article template |
| P06 | P06.01, P06.02, P06.03, P06.04 | Support registry, templates, search and link readiness |
| P07 | P07.01, P07.02, P07.03, P07.04 | Utilities and migration/SEO |
| P08 | P08.01, P08.02, P08.03, P08.04 | Cross-site polish and imagery |
| P09 | P09.01, P09.02, P09.03, P09.04 | G1 full website acceptance |
| P10 | P10.01, P10.02, P10.03, P10.04 | G2 protected Lab review |
| P11 | P11.01, P11.02, P11.03, P11.04 | G3 public readiness; no cutover |

## Blocker register and next action

- B-01: Owner policy corrected; existing project remains Git-linked. Current unconditional build-skip safeguard readback outstanding; P10 protection/settings separately pending. Blocks connected publication, not P01 local implementation.
- B-02: Owner authorization received for P00 and P01. Legacy capture gate replaced in local P01 source; no native screenshot blocker.
- B-03: Mandatory native release evidence open; G3 only. B-04: stores/regions/tiers, approved Contact/legal handoff open; G3. B-05: Firefox and real-device browser evidence open; G3. B-06: no production cutover authorization; G3. No downstream phase accepted.
- Next action: verify current unconditional skip in existing Lab project (or obtain approval to reassert `exit 0` only if necessary); do not disconnect. Finish outstanding P01 font files/licenses and exact runtime checks. Refresh main and full affected owners, finish scoped governance checks and exact diff, apply canonical Workflow A for authorized coherent delivery when safe. No test push and no P02 implementation yet.
- Recovery: no published change to roll back. No deployment ID, new review URL or previous reviewed build established. Before P10 record verified deployment/rollback target, protect all URLs and keep production untouched.

<details>
<summary>Executed baseline capture validator test output</summary>

```text
TAP version 13
# Subtest: accepts distinct still payload headers from one pinned session
ok 1 - accepts distinct still payload headers from one pinned session
  ---
  duration_ms: 4.115566
  type: 'test'
  ...
# Subtest: rejects a missing, null or incomplete manifest
ok 2 - rejects a missing, null or incomplete manifest
  ---
  duration_ms: 0.741158
  type: 'test'
  ...
# Subtest: rejects duplicate filenames and duplicate contents under another name
ok 3 - rejects duplicate filenames and duplicate contents under another name
  ---
  duration_ms: 0.963814
  type: 'test'
  ...
# Subtest: rejects mixed revision, device and appearance
ok 4 - rejects mixed revision, device and appearance
  ---
  duration_ms: 0.785434
  type: 'test'
  ...
# Subtest: rejects a bare signature, a truncated chunk, and a wrong manifest size
ok 5 - rejects a bare signature, a truncated chunk, and a wrong manifest size
  ---
  duration_ms: 1.241993
  type: 'test'
  ...
1..5
# tests 5
# suites 0
# pass 5
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 108.874425
```

</details>

## Historical 9 December follow-up: incremental closure evidence (no writes; superseded hosting recommendation)

### B-01 exact source and operational evidence

- Live GitHub main still `350765179cdf547f05278cd12f818d02dd2646c0`, tree `e76a3ca0210efdb2aaa1a9dc2354906afc8f601b`. Latest Vercel deployment `dpl_sgqBESPdWxesCUCaNetJzPHYwjqa`, project `prj_1lAX4B642GVtOON7h5TprFTNyHIO`, source `git`, target `production` (legacy Lab environment only), Git ref `main`, exact current SHA, state `CANCELED`. GitHub combined status context Vercel `success` links to that canceled record, not proof of a successful build. Build-event query returned zero events; cancellation reason not exposed.
- Eight latest legacy deployment records, all main, all CANCELED: `350765179cdf`, `cf7fca686a21`, `69dcdb0b8169`, `107d5b3a2c34`, `605816e7d9d5`, `4303a67f431e`, `b074e19a2caa`, `5437db104ba1`. Dedicated website remains absent from linked project context; protection metadata enabled `all_except_custom_domains`; signed-out behavior not tested. No new deployments.
- Pinned `AGENTS.md` line 144 and `docs/QUALITY_GATES.md` line 180, plus full `docs/IOS_LOG_FOOD_TRANSITION_AND_VERCEL_GATE_2026_11_18.md`, record historical live setting `Ignored Build Step = exit 0` on 18 Nov. Vercel documents that canceled builds using the ignored step count toward quotas. Current exact setting is not exposed by the read-only project response; canceled state is consistent with historical mitigation, not conclusive attribution. No tracked vercel.json/ts/js.
- Official references: https://vercel.com/docs/project-configuration/git-settings and https://vercel.com/docs/project-configuration/project-settings. Historical disconnection recommendation is superseded by the owner correction: retain existing link, verify skip, no test push.

### Baseline executed evidence

Linux Node v22.16.0. Reconstructed six files from the pinned GitHub source and verified each exact Git blob with `git hash-object` before execution:

| File | Blob |
|---|---|
| build.mjs | `3991356d47f76da182749b967984b5dff3b426b1` |
| captures.mjs | `da6c720abf4071b959fff5a74befa3ebce87f444` |
| site-content.mjs | `276213c22cb32377a53ff837a7e37b70fd503f32` |
| index.html | `c363e5c2b47bdf2ebe5baebd326d3412b4c4bb04` |
| site.css | `2848ef8c7e5dfbcd25a65541c5ee310d458f76b3` |
| site.js | `b4cb87badeafeb7fba412dbfbd7f87f0523e76b8` |

| Command (fresh temporary output) | Actual |
|---|---|
| `node build.mjs --preview <new>/preview` | exit 0; exact 7 files: 5 HTML pages plus CSS/JS; all HTML noindex,nofollow; header/footer expanded |
| `node build.mjs <new>/full` | exit 1; authentic iPhone captures and captures.json required; no output directory |
| `node build.mjs --review <new>/review` | exit 1; usage error; no output directory |
| `node build.mjs --preview <existing>/preview` | exit 1 EEXIST; existing output preserved |

The failures are expected baseline limitations assigned to P01, not a new mandatory failure in P00. Previous 5/5 capture tests carried forward, not rerun. No new runtime acceptance. Root package engines `^22.13.0 || ^24.3.0 || >=26.0.0`; no tracked Node version pin.

Public content retrieval: all 18 non-article URLs (including 4 utilities and external login) and 12/16 article URLs returned page content; some crawls were older. Four article retrievals unavailable: manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense; plateau-water-weight-or-logging-noise-what-to-check-before-changing-calories; protein-is-on-target-but-calories-are-not-how-macro-crowding-happens; how-to-build-repeat-meals-without-eating-the-exact-same-thing-every-day. Live sitemap XML and deliberately invalid URL also unavailable via retrieval. Direct curl DNS failed. These are not proven broken routes or verified HTTP statuses. Source reconciliation remains 29/29, 16/16; P07 exact HTTP/headers recheck. No forms, sign-in or account actions attempted.

### Governance read-only review

Fetched pinned full contents of AGENTS, engineering constitution, active engineering, shared UI, preservation, quality gates, workflows, current state, decisions, handoff, RH-0, relevant alignment/incremental/delivery/design/QA/handoff skills and root package; inspected website/deploy/workflow/quality clauses and current normative sections. Large historical native-only material was programmatically scanned rather than separately reread line by line; full affected-file content must be preserved during future edits. The only approved policy exception is standalone marketing/support website review, not app web/PWA resurrection. `docs/DEVELOPMENT_WORKFLOWS.md` lines 9 and 25 conflict (retired native Vercel vs preserving existing Git link). Narrowly reconcile these, add current authority pointer and link single tracker in relevant governance/current state/handoff/quality documentation. Preserve RH-0 historical evidence, both canonical delivery skills, native files, dependencies, workflow and all product behavior. No app or governance mutations this turn.

## Historical P01 architecture and validation plan — prior preparation, superseded by implementation record below

P01.01: Extend existing `website/rebuild/build.mjs`, not a parallel implementation. `site-content.mjs` remains canonical content model entry; split registries only when warranted. Stable route records include path, template, owning phase, disposition, readiness, SEO, claim/asset refs; article and support records include stable IDs/slug, provenance, categories, relationships and publication readiness. Registry reserves 40 non-guide routes and 20 conditional guides; do not generate incomplete pages merely to satisfy count. Generate `index.html` per ready canonical route, shared layout/render functions, real `404.html`, environment-specific metadata and route/asset manifests. Ready links must resolve; planned dependencies recorded, never surfaced as dead links. Preserve excluded routes and no production redirects. No Expo import, auth, Firebase, private catalog, forms or analytics.

P01.02: Evolve existing `captures.mjs` into canonical media validation or rename it atomically with tests and imports. Preserve useful format, dimensions, corruption and duplicate checks; distinguish required source mockups, illustrative marketing/editorial art and optional assets. Fields: ID, local file/variants, page/section, alt, dimensions, rights, source SHA/platform/state where applicable, required/readiness. Verify actual decode with appropriate available local tooling; header checks alone not decode. Tests cover corrupt/missing/remote/escaping paths, duplicates, invalid dimensions, source mockup review pass and mandatory claim launch failure. No four-native-capture/session gate.

P01.03: One CSS semantic token system and shared responsive rails, self-hosted licensed Work Sans/Manrope subject to actual license verification; original vivid feature accents, calm editorial surfaces, focus/pressed/disabled contrast, 44px target aim, reduced motion. Propose Node 24 LTS website-only pin (root native package unchanged); exact supported runtime/patch and P10 project settings to verify. Existing local Node 22.16.0 proves baseline only. One pure deterministic local search matcher; independent Articles and Support indexes; NFKD/lowercase/strip marks/punctuation spaces; exact title then alias, every token, best field score 8/6/3/2, prefix half, exact category filter first, stable contract tie-breakers, no unpublished records. URL/history interaction assigned P05/P06.

P01.04: `node build.mjs --preview <fresh>` local-only; `--review <fresh>` permits contract-defined planned branches with truthful copy and finished required assets for ready routes; default `<fresh>` enforces mandatory launch claims and required assets. Phase-specific readiness fixtures validate architecture without demanding P02–P08 content; P09 enforces full review site acceptance, P11 full mode with native/launch evidence. No preview output upload. Validate all before committing output; reject existing destinations, unknown options, duplicate paths, missing/dangling references, invalid SEO/asset/claim records, unready guide links and forbidden inputs. Test local serving real 404 status, noindex/nofollow and review no sitemap/public canonicals; actual deployed headers/protection tested only at P10.

P01 validation plan: focused Node tests and isolated fixture builds with exact commands/runtime/revision; positive and negative fixtures for each mode, fresh/existing paths, output route/SEO/privacy/asset manifests, image decode, search normalization and ranking, 320/390 and desktop token samples and contrast checks. Run applicable source/governance checks under Workflow A without hosted CI or full native build requirement. P02 visual gate and P09 full Chromium/WebKit acceptance stay separate. No new approval gate for routine design, no P01 code written.

**Historical status at that earlier checkpoint:** P00 read-only work advanced; P01 was preparation only. The current implementation record follows.


## Current P01 local implementation and validation (9 December 2026)

**Status:** substantial source implementation in the one canonical `website/rebuild` root, unpublished. This is not a second site, a detached Git commit, a full repository checkout, or a deployment. Current base SHA is unchanged. Actual source delivery is a scoped local file set awaiting guarded Workflow A publication. The source phase remains open for fonts and additional checks; do not mark P01 Accepted or G1 complete.

| Task | Actual local change | Evidence / remaining work |
|---|---|---|
| P01.01 | Replaced old capture-gated build with one static route/content model, shared renderer, 40 required route records, 20 ready-only support paths, external login disposition, nine claim IDs (platform-specific states), asset slots and independent article/support indexes | Node fixtures validate route/metadata/claim and link boundaries; actual page copy/art/routes are P02–P07, not fabricated in this phase. |
| P01.02 | Evolved existing `captures.mjs` into WebP source-mockup/media validation. Local-only paths, dimensions, duplicate bytes, rights/source metadata, responsive variants, digest-bound decoder receipts. Actual FFmpeg decoder helper plus Chromium fixture decode. | Actual 32x48 fixture decodes, missing/corrupt/remote/duplicate and absent/stale proof tests; real product/editorial images and per-asset receipts later. WebP path implemented; AVIF not implemented; contract permits WebP. |
| P01.03 | Original semantic palette, responsive rail, feature accents, reading typography, focus/press/disabled states, reduced-motion CSS; shared deterministic search with separate indexes. Self-hosted font manifest and same-origin output validation implemented. | 20 tested contrast pairs, min 5.29:1; 320/390/768/1024/1440 CSS px static Chromium token sample, no overflow, keyboard first focus, 44px buttons. Work Sans/Manrope binary assets and license files unavailable; fallback system fonts used. Node 24 `.nvmrc` target; local Node 22.16.0 actual. Font assets and exact Node 24 run remain open. |
| P01.04 | Preview/review/full modes, safe fresh destination, route/asset/redirect manifests, private SEO by default, no public SEO without explicit release approval, actual local static serving real 404 | Real preview build emits 10 files, zero final content routes; review correctly rejects unfinished required routes and full rejects unverified mandatory claims. Isolated complete synthetic fixture exercises both modes. Node HTTP checks 200/404/noindex. Browser HTTP navigation blocked by environment; separate static rendering used. Actual Vercel 404/headers/protection at P10, full-site G1 P09. |

### Evidence and environment

- `node --test captures.test.mjs tests/*.test.mjs`: 23/23 PASS (Linux Node 22.16.0); raw TAP included in delivery evidence. Tests cover deterministic search weighting/prefix/AND/category/order, schema, incomplete route/launch claim rejection, real synthetic WebP fixture header and decoder proof, missing/stale/remote media, noindex, fresh output and font-gate rejection. No full native/npm suite run, no hosted CI.
- Local `node build.mjs --preview <fresh>`: 10 files, foundation sample only, no real site routes claimed. Actual `--review` / default commands deliberately fail until required content and claim evidence exist; isolated synthetic review and full fixtures pass their respective gates.
- `node verify-media.mjs assets/p01-fixture.webp`: real FFmpeg WebP decode success; digest-bound evidence file saved. The synthetic fixture is test data only, not a product image and not included in the source asset registry.
- Local `node serve.mjs` and Node HTTP fetches: `/`, `/site.css`, `/indexes/articles.json` return 200; unknown path returns actual HTTP 404 with useful HTML; all four return X-Robots-Tag noindex,nofollow. Chromium browser loopback navigation failed with ERR_BLOCKED_BY_ADMINISTRATOR. Static Chromium 144.0.7559.96 rendering via set_content (actual generated markup with exact local stylesheet inlined) separately passed five widths, zero page errors/external requests, keyboard first focus and 44px controls; 390 and 1440 screenshots inspected. Not full browser HTTP QA, WebKit QA, or approved page art.
- Font files/license receipts absent, actual WebKit and Node 24 unavailable/unrun. Font gate deliberately fails review/full if required families are missing. Do not claim licensed fonts installed. Complete actual font acquisition and proof before P01 closure.
- P00 source governance: proposed `docs/DEVELOPMENT_WORKFLOWS.md` based on byte-exact blob `f8a1bd07e17b709a9d56b7f563fc269c0b301dd6`; two conflicting paragraphs reconciled. New `docs/WEBSITE_REBUILD_AUTHORITY_2026_12_09.md` records current owner decision; README points to one rebuild root. Full repository governance validation / exact Git tree comparison remains pending before publication. Historical native docs are not altered.

### Publication scope and next action

Use the attached scoped local source archive, not a fresh implementation. Replace existing `website/rebuild` implementation files, retire obsolete `website/rebuild/index.html` and `site.js` (template builder/search matcher now sole owners), replace root website README. The rejected sibling interactive demo must not remain an active/parallel site; plan to remove its root entry, CSS, demo scripts and tests after checking pinned consumers at the publication transaction. No source mutation has occurred remotely. Retain only one authoritative tracker. Re-read live `main`, reconcile any concurrent work, verify all changed/deleted paths and relevant governance checks, create one detached Git-object commit per authorized coherent delivery, compare and perform one guarded non-force update only after verified safe publication. No new branch, PR, project or deployment.

The only owner-side operational decision is confirmation that existing project's Ignored Build Step is still `exit 0` / Don't build anything, or approval to reassert exactly that setting if needed. No additional design approval requested. P10 replaces the old site on the same project; P09 full-site acceptance, P11 public approval unchanged.


## Latest owner-authorized safeguard action and continuation

The owner expressly authorized reasserting `Ignored Build Step = exit 0` on the existing Lab project only. The connected Vercel update request targeted `prj_1lAX4B642GVtOON7h5TprFTNyHIO` and contained only `commandForIgnoringBuildStep: "exit 0"`. The API returned the target project normally without an error; its response omits this field, as does the subsequent project GET. The returned updatedAt was unchanged. Thus the request is acknowledged, not an independent readback of the persisted setting. Subsequent read confirmed the same Git link, project ID, Node 24.x, existing access-protection metadata, `live=false`, and unchanged latest canceled deployment `dpl_sgqBESPdWxesCUCaNetJzPHYwjqa`; GitHub main is still `350765179cdf547f05278cd12f818d02dd2646c0`. No test push or deployment, no other settings submitted. No further owner approval is needed for the same setting. Treat P00 publication as pending independently verifiable evidence under the existing no-unsafe-push requirement, not as a development stop.

P01 regression rerun: `node --test captures.test.mjs tests/*.test.mjs` from `website/rebuild`, Linux Node 22.16.0, 23/23 passed. Font assets/license evidence, Node 24 runtime verification, scoped governance validation and publication remain open. No downstream scope or new project introduced.

## 9 December 2026 — full protected review implementation

Owner explicitly requires a browseable review before visual acceptance and authorizes completing and publishing on the existing Lab project. This supersedes the earlier stop-before-review decision; all other release and protected-scope requirements remain. Base still `350765179cdf547f05278cd12f818d02dd2646c0`. The selected project is `prj_1lAX4B642GVtOON7h5TprFTNyHIO`, Git link retained. P00/P01 previous evidence is preserved above. P10 is now authorized for the protected review; public launch is not.

- P01: acquired upstream Work Sans and Manrope exact TTF/OFL source blobs, SHA-1 checked against Google Fonts repository; fonttools generated WOFF2 Latin/punctuation subsets with accompanying original SIL OFL 1.1 text. Actual review build verifies font file hashes and license records. Actual local Node 22.16.0; deployed Node 24 check pending.
- P02–P04: prior implemented Home, feature and integration content preserved. Planned features remain qualified; no fabricated device behavior. P05: migrated exact 16 original article records from production source `5cc169604d0d7d0e80ff08f34c28f901d74280fd`, every introduction, section (including bullets), conclusion, date, source reference and related slug compared for exact equality. Source hashes in canonical registry. Added unique local editorial illustrations and responsive variants. P06: nine ready guides; remaining eleven conditional guides retained in inventory and omitted from public browse until appropriate release evidence. P07: all required route paths now implemented, legacy privacy/terms/cookies/account deletion content retained with explicit review scope; final legal/availability/contact cutover still open. Methodology body/source references migrated intact. No production writes.
- Exact local `node build.mjs --review /tmp/fm-review` passed, 49 ready routes (40 required + nine guides), 50 HTML documents including real 404 body, 55 decoded WebP assets, 1,957 same-origin document links/assets checked, zero dangling links. Actual `node --test captures.test.mjs tests/*.test.mjs` 25/25 passed. Former test expecting an unfinished real review was updated to demand successful review and keep full-mode mandatory claim rejection. No public sitemap/canonical, noindex metadata, no external requests needed for content. Full mode remains intentionally gated. Site-only Vercel config supplies security headers. Browser network navigation blocked locally by administrator; full deployed browser/WebKit/performance and native release verification remain outstanding, not silently passed. G1/G2 and public approval remain separate.
- Publication scope: complete changed/new files in website/rebuild and governance documentation, superseded website demo and obsolete rebuild index/site.js removed. No app, production, package, catalog or upstream workflow skill changes. Temporary private migration transfer is not source or deployment output. Git commit and deployment exact IDs recorded from actual publication readback, never invented.

## 9 December 2026 — owner-rejected visual delivery: corrective review

The owner rejected the initial protected review as far from the reference, particularly its static feel and generic visual composition. Prior visual acceptance is explicitly NOT GRANTED. This iteration retains the 49 route records, source-checked copy, article/legal bodies, search, native evidence labels and protected release gating. No native app or fitmacros-prod changes. Original dark navy full-width Home composition with a three-part Logs/food/Insights collage; self-hosted generated food photo in 760/380px WebP (both independently FFmpeg-decoded and hash bound); distinct cobalt, warm yellow, blue and coral chapters; enlarged product frames; revised shared navigation, feature chapters, editorial and support layouts. One existing finite reel owner retained with two cards per desktop view, mobile peek, 270ms transition; 580/560/550ms staggered hero artwork intro, 480ms one-shot desktop visual reveals, 150ms control feedback, reduced-motion instant and no endless autoplay. Content remains visible without JS.

Evidence: exact pinned source baseline `2a0b6b858fbc2d3b2b4900cb80dcd6bc7e43ee38`; actual review build 49 ready routes and 25/25 existing Node tests pass. Chromium in-memory harness executed exact CSS, embedded licensed fonts, asset bytes and concatenated client module bodies; 60 layout samples over 12 route types at 320/390/768/1024/1440, finite desktop/mobile reel click-to-settle and reduced-motion behavior passed, no observed page/console errors. Local browser HTTP navigation remains blocked by policy, so these are not full deployed browser or Safari acceptance. Final owner visual approval, complete live browser interaction/performance QA, additional editorial photography and refinement, original source mockup fidelity/device validation, conditional guides and P11 launch evidence remain open. Protected review only; no public launch authorization.

## 9 December 2026 — ChatGPT visual and browser QA takeover

The prior implementation remains the functional baseline, not a visually accepted design. Exact Lab base: `c6b03c9299c32a2a0a09fabe52826596e07f6f02`. Existing Lab protected Vercel project only. Owners: `templates/layout.mjs` (shared markup), `site.css` (site art direction and interaction styles), `site.mjs` (shared interaction), existing build test suite, and this tracker. Unchanged: route/content and asset manifests, 16 migrated articles, ready-guide gates, fonts, image files, Vercel configuration, production and native app code.

- Home: one cohesive deep violet / cobalt / lemon / peach composition across desktop and mobile. The phone, food photograph and source-based nutrient crop occupy the same stage with reserved geometry and readable sample-data labeling. Keep the proper review CTA and source-only language. Strengthen full-width Nutrition / Library chapters and differentiate the reel cards without changing app content.
- Motion/interaction: keep the staggered opening under 650 ms. Add one short 340 ms, 12 px mobile reveal to decorative chapter visuals; no continuous phone motion or scroll interception. Reduced motion and JS-off show all content. Give the reel a named, keyboard-focusable track with Left/Right/Home/End; avoid resetting a running move from an unchanged ResizeObserver callback. Preserve touch and finite snap bounds.
- Editorial/support: featured reading now actually precedes article search, as specified. Support still leads with search and now gives it a dedicated visual surface. Shared ranking and no-JS browse are unchanged.

Fresh evidence against this exact change set (Node 24.22.3, actual local HTTP, no in-memory browser shim): 27/27 Node tests; review emits 49 routes; every route returned 200 and noindex, 1,527 local page/path/fragment references resolved, unknown route 404 and review sitemap absent. Full mode still correctly rejects unverified mandatory native claim. 75 Chromium responsive spot checks (15 routes x 320/390/768/1024/1440) with no overflow, missing H1, detected broken images or uncaught errors; six Home/Articles/Support WCAG-tagged axe scans at 390/1440 reported zero violations. Real Chromium and WebKit each passed nine interaction/error checks including mobile menu Back/Escape, article query navigation/Back/reload, support fallback/reset, keyboard reel, finite rapid moves and one-shot/reduced motion. This is not a full manual accessibility certification or physical Safari run; Firefox runner failed to launch here.

Three cold Chromium mobile runs each for Home, Food Logging, Apple Health, Articles listing and detail, and Support, using 80 ms RTT, 200 kB/s downstream, 4x CPU slowdown. Median LCP range 0.63–2.18 s; median CLS below 0.001; maximum encoded resource body transfer 456,709 B (Home); 13,350 B JS. Local lab evidence only, not Vercel regional or field measurements.

Remaining: protected review visual acceptance, authenticated live browser and real-device QA, Firefox, and P11 native functionality/availability/legal evidence. Native release remains separate. Do not describe this review as a public launch.
