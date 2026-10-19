# Decisions and open requirements

## Locked by conversation
- Original Phase 1 implementation is rejected/deleted; new source must not copy or depend on it.
- Clean neutral theme light/dark; icons use Lucide-like strokes with NO background fills behind ordinary list icons; shared bottom nav across mobile screens. Full iPhone-scale layouts and natural scrolling rather than compressed posters.
- Three primary destinations Food Log, Insights, Library and one prominent contextual Add Food flow. Text/Search or Ask, microphone, scan meal/barcode, Quick Entry including label scan. AI functions are result-first; no verbose AI explanation UI.
- Full unified Nutrition Facts input form for macros/micronutrients; only known values filled, unknown remains null and values scale with portion/unit.
- Personalized macro/calorie targets only; micronutrients purely observed tracking, not judged against fictional personal limits.
- Customizable 7-day Insights widgets, click through history, Weight check-in through widget; longer history potentially premium.
- Retain AutoLog, Adjustment, Simulator, Brain/Burn and all supported product routes, isolated from the actual production app.
- All phases requested; documentation state must not be mistaken for full implementation or native QA.

## Still pending approval/evidence
Exact final brand accent, full consistent screen family signoff, visual performance on iPhone/Android, provider/model/OCR/barcode source, nutrition database license, AI and premium quotas/prices, HealthKit and Health Connect integration, real sign-in and billing, complete publication/legal/security readiness, real native builds and app-store compliance.
