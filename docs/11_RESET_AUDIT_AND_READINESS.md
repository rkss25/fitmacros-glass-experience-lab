# Reset audit — findings and readiness
Audited: 2026-10-18, `experience-reset-20261018` source commit `3992e7b446a2679ce80f54444e576fd941018f9f`.

## Verified facts
- Reset branch tree had 13 entries: 11 files + 2 directories; no application code, packages, CI workflow, runtime configs or prior component assets.
- Previous main had 89 tree entries and still owns rejected Phase 1 lab source.
- GitHub comparison to reset branch reported 56 removed files, 9 new documents and 2 modified root files (before this audit's new documentation changes).
- Rejected correction PR #1 is closed and unmerged.
- `main` is still the repository default branch. Do not mistake this reset branch for deployed production.
- Production `rkss25/fitmacros-prod` is untouched.

## Findings and corrections
1. **Critical**: No executable app/build/tests/CI on clean branch. Intentional clean slate, but never advertise as deployment-ready. Rebuild all phases.
2. **Critical**: Documentation authored after deletion initially lacked legacy feature-ID traceability. Rebuilt in `08_FEATURE_PARITY_MATRIX.md`, preserving historical scope and new nutrient/widget requirements.
3. **High**: Detailed read-only prod source discrepancy notes had been deleted with old plan. New `09_SOURCE_AUDIT_AND_NONREUSE.md` preserves non-UI behavior/provenance.
4. **High**: No platform-specific evidence matrix; added `10_PLATFORM_ACCEPTANCE.md`.
5. **High**: Main/default still holds old app; reset is isolated. No forced main deletion while deployment is unknown or could become broken. The migration plan must intentionally update main after a functional tested replacement and validate the Vercel source.
6. **High**: Original authoritative full-feature and source files no longer in branch; new comprehensive documents are planned behavior, not independent completed real-source audit.
7. **Medium**: Pricing, free quotas, month/year paywall and AI provider costs cannot be inferred from a competitor screenshot. Listed as decisions.
8. **Medium**: UI palette and mockup were directionally liked, not precise pixel-locked implementation approval.
9. **Medium**: External HealthKit/Health Connect/activity data and Brain/Burn model must be incorporated without making micronutrient judgments.
10. **Medium**: No final complete nutrient schema validation against licensed composition source. Spec requires per-unit provenance, nullable values and coverage.

## Next execution gate
Rebuild the actual product from scratch following the new plan and capability matrix. Preserve the approved information architecture and complete-feature requirement. Deploy and merge only after verified cohesive functioning demo, unless the user separately chooses to publish an intentionally empty placeholder.
