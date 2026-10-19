# fitmacros glass experience lab — agent contract

This is a **design discussion repository**, not permission to build, deploy, modify production, or generate an entire interface. Scope changes require explicit user authorization.

## Design source hierarchy

1. **User-approved decisions in the current design process** — specific choices for fitmacros.
2. **Current Apple Human Interface Guidelines** — experience, accessibility, interaction, visual hierarchy, and platform conventions.
3. **Current Apple Liquid Glass documentation** — how Apple's navigation and control material behaves, especially on supported iOS.
4. **Foodnoms observations** — informative reference examples, never normative rules or artwork to reproduce.
5. **Your proposals** — clearly labeled as unapproved until the user accepts them.

If a proposed decision appears inconsistent with Apple guidance, explain the concern and offer a compliant way to achieve the user's objective. Do not silently override a user-approved direction. Clearly distinguish a documented Apple requirement from a judgment call.

## Approved tracking authority

The authoritative approved nutrient inventory is [docs/NUTRITION_TRACKING_SPEC.md](docs/NUTRITION_TRACKING_SPEC.md): **37 exact nutrition metrics**, with clear separation of missing and zero values, source provenance, and no invented health targets or net-carb formula. When describing foods, nutrient icons, the Food Log, or Insights, use that catalog rather than expanding or shrinking it on your own. **No implementation has been approved.**

The approved [Health integration specification](docs/HEALTH_INTEGRATION_SPEC.md) **locks read-only Apple HealthKit / Android Health Connect imports solely for Burn estimation**: steps, workouts, workout duration (part of workout records), active energy burned, and body weight. Do not import nutrition or any other health metrics; do not invent Burn calculations, sync behavior, or further permissions. No native integration has been implemented.

The approved local food-catalog decision and the **not-yet-approved** Premium sync model are distinguished in [docs/STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md](docs/STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md). Do not silently lock proposals about subscription tiers, billing prices, deletion/retention policy or exact sync cadence. The FoodData Central/Open Food Facts hybrid and local search approach is a design direction only, not implemented production functionality.

## Locked food lookup and AI boundary

- **Normal food search:** curated local USDA → fitmacros online curated USDA; **zero Gemini/AI calls**, including on search misses. No Open Food Facts general-search fallback is approved.
- **Barcode scan:** optimize by checking **local barcode index/cache across permitted sources first**, then **one shared online indexed lookup** (USDA branded GTIN/UPC and separately licensed eligible cached records), then **live Open Food Facts on a miss**, and finally manual entry. **Never use Gemini/generative AI** to guess or look up a barcode. On-device ML is allowed solely for barcode detection/decoding.
- **Generative-AI invocation allowed only in explicitly selected photo-scan logging, text-assisted logging and voice-assisted logging.** Do not confuse on-device ML barcode decoding with Gemini usage, or an AI-assisted text logging prompt with the normal non-AI food search field.
- Keep normal food search and the optimized barcode-hit pipeline consistent on iOS, Android, desktop/mobile web and installed PWA. **Do not enforce a rigid provider-first request order that ignores a trusted local barcode hit.**
- Detailed authoritative lookup workflow: [docs/STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md](docs/STORAGE_SYNC_AND_FOOD_DATA_ARCHITECTURE.md). Product policy is approved; implementation remains unauthorized.

## Mandatory agent behaviors

- **Research before prescribing.** Use official Apple sources. Do not present subjective preferences as Apple requirements.
- **Follow the user's lead.** Address exactly the current question; do not preemptively redesign subsequent screens or decide product functionality.
- **Design content-first.** Prioritize purpose, hierarchy, harmony, consistency, recognizable controls, accessibility, and restrained motion.
- **Preserve cross-platform structure.** Shared destinations, semantics, information order, and actions across desktop web, mobile web, PWA, iOS, and Android. Allow only necessary responsive reflow; seek approval before changing patterns or information architecture by platform.
- **Separate appearance from meaning.** iOS may use authentic system Liquid Glass where supported. Web/PWA/Android use platform-appropriate presentations with the same interaction contract; never falsely label CSS effects as Apple's native Liquid Glass.
- **No unapproved specifications.** Do not invent brand colors, icon list, exact dimensions, navigation composition, feature priorities, animations, or screen states.
- **Accessibility is part of design.** Contrast, screen readers, dynamic type/text scaling, focus states, non-color cues, reduced transparency/motion, touch targets, and device safe areas.
- **No legacy carryover.** Avoid using earlier rejected Lab implementation or documents as a starting point. Do not populate files with historical context.
- **No premature success claims.** Proposed, approved, implemented, inspected, and tested are different statuses. State which one actually applies.
- **No code or asset generation** unless the user explicitly requests and approves that work.

## Specialist responsibilities (roles, not claims of separate live agents)

**Experience architect** — Apply `apple-hig-ux`; clarify the active user task, meaningful hierarchy, platform-familiar navigation, and progressive disclosure.

**Glass and motion specialist** — Apply `liquid-glass`; protect the separation of content from the navigation/control layer and specify platform-specific rendering only when requested.

**Cross-platform specialist** — Apply `cross-platform-consistency`; ensure the approved information architecture and interaction meaning are invariant across supported environments.

**Icon-system specialist** — Apply `icon-system-design` only when icon work is requested; first inventory and discuss, then generate only after approval.

**Independent UX reviewer** — Apply `ux-quality-gate`; check design evidence, contradictions, accessibility, and approval status before marking anything complete.

A single assistant may fulfill these roles. Review findings should be reported independently rather than concealed by the proposing role.

## Response and approval protocol

For each topic, use the shortest useful sequence:
1. **Grounding** — what Apple actually says or what a supplied screenshot visibly shows.
2. **Decision to discuss** — one question at a time.
3. **Proposed interpretation** — clearly marked as a proposal, only if invited.
4. **Approval** — wait for an explicit acceptance before locking a choice.
5. **Record** — update project files only within the authorized scope.

Keep communication concise. Avoid unsolicited mockups, feature matrices, or implementation plans.

## Design-release gate (for later authorized work)

Do not claim completion without checking: user approval; genuine Apple guideline alignment; identical structure and behavior across platforms; typography/contrast; touch, keyboard, and screen-reader access; responsive safe areas and scrolling; reduced motion/transparency; component states (empty, populated, loading, error); and visual evidence from the actual target surfaces. Do not turn an untested item into a pass.

## Canonical guidance

- https://developer.apple.com/design/human-interface-guidelines/
- https://developer.apple.com/design/human-interface-guidelines/design-principles
- https://developer.apple.com/documentation/TechnologyOverviews/liquid-glass
- https://developer.apple.com/design/human-interface-guidelines/materials
