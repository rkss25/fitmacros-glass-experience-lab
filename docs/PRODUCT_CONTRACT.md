# Product contracts — single index

**22 OCT 2026 — `TWO_MODAL_TYPES_PLUS_CAMERA`:** [Modal Presentation Contract](MODAL_PRESENTATION_CONTRACT_2026-10-22.md) is a binding **UI** contract, complementary to the seven product behavior specifications, not an eighth domain spec. Two presentations, Floating and Fixed, plus FullscreenCamera exception. [Implementation plan](MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md); source migration not yet performed.

The following seven Lab documents remain canonical for *product behavior*. Separately, [**Native iOS First — Material and Motion**](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md) (`NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT`) is now the binding visual/material engineering contract without adding an eighth product-behavior spec. Their old "documentation-only / implementation not authorized" prefaces accurately described 19 October; Phase 0 foundation is now explicitly authorized, and functional implementation requires a separate milestone ticket. No product contract is silently replaced by that authorization.

1. [Production logic reuse / new UX boundary](PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md)
2. [Onboarding and goal management](ONBOARDING_AND_GOAL_MANAGEMENT_SPEC.md)
3. [Evidence-based target engine v1](EVIDENCE_BASED_TARGET_ENGINE_V1.md)
4. [37-nutrient tracking contract](NUTRITION_TRACKING_SPEC.md)
5. [Universal cloud/offline sync and food lookup](STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md)
6. [HealthKit/Health Connect Burn-only imports](HEALTH_INTEGRATION_SPEC.md)
7. [Historical BMR-only note](ONBOARDING_BMR_CALCULATION_SPEC.md) — subordinate historical pointer; **never** an independent onboarding source.

**Key integrity checks:** Date-effective target versions, unlimited individual weight observations (weekly goal pace only), null versus zero nutrients, cloud history for both Free/Premium, no AI normal search or barcode, explicit Photo/Text/Voice AI, no imported nutrition from HealthKit/Health Connect, no old production UI reuse. If a change conflicts, escalate the specific behavior, not ordinary visual spacing.
