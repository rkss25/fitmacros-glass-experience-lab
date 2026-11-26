# Curated library — GitHub acquisition exception (26 November 2026)

User explicitly selected GitHub Actions only for source acquisition and processing. This is a narrow exception to the 25 October cost-protection policy, not another publication workflow or permission to restore CI/deployments. Workflow A continues to govern guarded publication; Workflow B remains explicit opt-in. Baseline 890bc82fe32f601cb99af7804eb03194bede8e28.

## Owners and scope
The existing offline authoring owner scripts/catalog/ acquires and normalizes the three registered USDA archives. The dedicated workflow .github/workflows/curated-catalog-acquisition.yml runs only on manual dispatch on main or a push to main changing that exact workflow definition. One Ubuntu runner, 15-minute timeout, serialized concurrency, read-only contents, pinned official actions, no credential persistence, no npm install, no app builds or deployment. The prior blanket workflow ban is narrowed by scripts/catalog/workflow-policy.mjs, shared by both existing governance validators. Other workflow definitions remain prohibited; the exact approved workflow Git blob is guarded. No source lock, UI, runtime, dependency, native or personal data changes. Existing postinstall remains active pending catalog migration.

## Procedure and evidence
Run focused catalog tests, stage official sources using acquire.mjs, inspect candidate archive hashes and source dictionary/coverage through report-acquisition.mjs. Per-source reports include archive byte count, SHA-256, source record counts, nutrient observations by original ID/name/unit, LOQ, missing core, null/zero coverage and candidate portions. Report is source inspection, not curated data. Upload compact receipts and reports only (3 days retention); raw ZIPs are not persisted as artifacts. The report accepts candidate hashes only from matching acquisition receipts and rechecks actual archive bytes via loadPinnedArchive; previously pinned hashes must match. Never rewrite source-lock.json automatically. Review receipt, actual source dictionary and reports, then separately pin verified source checksums through guarded Workflow A. Future processing is likewise GitHub Actions only. If a source fails acquisition or inspection, preserve the failure evidence and correct it without inventing values or substituting sources. No manual archive upload fallback.

## Cost and completion gates
The run is bounded to 15 minutes, but available free minutes and billing are account-specific; no guarantee of zero charges. Do not use scheduled runs, ordinary app push triggers, macOS runners, full CI, release builds or additional artifact storage without explicit approval. Do not rerun repeatedly if the first run fails due to network, billing or permission restrictions. The first run and artifact access must be independently verified; source publication is not runner success. CL-0 remains open pending acquisition evidence, source pins and dictionary verification, taxonomy/identity/GTIN/evidence gates, full consumer audit and native SQLite feasibility. Do not begin bulk CL-1 on incomplete evidence.

## First successful run and verified source pins

GitHub Actions run [45771465834](https://github.com/rkss25/fitmacros-glass-experience-lab/actions/runs/45771465834), job 139744846634, source commit `ff3e600c45a1ee4383de1acb0944c3d719bcc123`, completed 26 November 2026 with success in all steps. Eight focused catalog tests passed, zero failed. Download, receipt generation, archive-byte checksum validation, source dictionary/coverage inspection, and evidence upload succeeded. Evidence artifact 15093913063 (10,587 bytes, three-day retention) was downloaded independently; SHA-256 `a343e473b9e1948e21a83a55deaf22baa3639e263ff87b559a60aa1ee064b670` matched the GitHub artifact digest, ZIP CRC passed, and the receipt, summary and all three reports reconciled on archive bytes, hashes, source identity, counts and 37 nutrient slots. This is verified acquisition evidence, not a native or production acceptance result.

| Source ID | ZIP bytes | Records | Missing core | With portion candidates | Portion candidates | Dictionary definitions |
|---|---:|---:|---:|---:|---:|---:|
| usda-foundation-2026-10 | 696866 | 424 | 155 | 291 | 394 | 235 |
| usda-sr-2018-04 | 13456312 | 7793 | 0 | 7533 | 14449 | 149 |
| usda-fndds-2021-2023 | 3835292 | 5432 | 1 | 5432 | 22193 | 65 |
| Total | 17988470 | 13649 | 156 | 13256 | 37036 | 449 |

The three acquired ZIP hashes are now pinned in `catalog/source-lock.json` via a separate guarded evidence commit, with source URLs, release metadata, rights and attribution unchanged. No raw archive or generated runtime file is committed. This lock change is not a workflow trigger.

### Findings and remaining checks

Foundation currently reports 155 incomplete-core records, including 145 with no mapped energy. Its dictionary includes energy IDs 1008, 2047 and 2048; carbohydrate by difference (1005) and by summation (1050); total sugars IDs 1063 and 2000; total folate 1177 without DFE 1190. Review definition equivalence and exact precedence before changing mappings; these observations are not approval to merge different definitions. SR Legacy and FNDDS expose 1190 DFE. Across all three reports, added sugars and net carbs are unknown under the current mapping; maintain null rather than zero. Portion observations are candidates only, not approved default servings or density evidence. Review record-level evidence, complete taxonomy/identity/GTIN and consumer audit, and native SQLite feasibility before bulk CL-1. No final curated count or runtime artifact yet.

GitHub runner logged a deprecation warning for the pinned actions' Node 20 action runtime (forced to Node 24); the run succeeded. The catalog scripts themselves used pinned Node 22.16.0. Review a future guarded action-version refresh without broadening cost/trigger policy. Full app/governance/native/device tests were not run by this acquisition job.

## 26 November 2026 — consolidated CL-1E/F/G continuation
Source authoring expands the verified 722-Food checkpoint by 230 exact source/portion selectors (952 proposed). Compilation is a candidate, not a production release. All earlier digests, explicit frozen CL-1D IDs and ordered individual record hashes remain gated; 12,688 historical definitions must round-trip exactly. The existing approved acquisition workflow is the only source-processing route. CL-1F commercial/GTIN evidence and CL-1G native dependency, packaging, migration and device evidence remain open. Do not start CL-2 or declare CL-1 complete. See docs/CURATED_LIBRARY_CL1E_2026_11_26.md.
