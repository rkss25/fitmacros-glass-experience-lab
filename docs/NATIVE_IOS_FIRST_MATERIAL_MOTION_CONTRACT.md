> **25 NOV 2026 — GLOBAL NATIVE iOS MODAL CURVATURE (MANDATORY POLICY; BLOCKED IMPLEMENTATION).** All four outer corners of standard/immersive/compact FixedModal and every floating modal role must follow Apple's native adaptive geometry at the actual surface boundary. FixedModal keeps zero exterior side/bottom padding; floating insets and all existing geometry, native material, layout, motion and behavior stay intact. Shared presenter ownership is not proof of a matching visible contour. Existing safe-area radius proxies are unresolved migration debt. No device-radius estimates, private APIs, synthetic masks or competing presenters; native integration changes requiring a new bridge or dependency modification need separate explicit approval. See [evidence, owner map and validation gates](IOS_GLOBAL_MODAL_CURVATURE_FEASIBILITY_2026_11_25.md). Theme, color and chart work remains paused.

> **HISTORICAL / NOT CURRENT VISUAL AUTHORITY (11 November 2026).** This document records an earlier source audit, design experiment, status or implementation. It does not override the user's newer [native-first, shared premium experience architecture](NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md), active [shared UI rules](SHARED_UI_EXPERIENCE_CONTRACT.md), or current [preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md). In particular, old fallback glass imitation, 1.13x bloom, 190ms dwell and premature visual lock-tests are superseded. Preserve factual historical evidence; inspect live code and later user approvals before implementing.

# Native iOS first — background platform reference

**STATUS:** Native implementation background only. For current approved glass/matte/motion decisions see [Active Engineering Constitution](ACTIVE_ENGINEERING_CONTRACT.md) and [Interaction and Theme Consistency](GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md). All earlier conflicting latest/pending/approved UI banners are retired; native iOS validation remains separate and cannot be inferred from browser tests.

# fitmacros — Native iOS First: Material and Motion Contract

**22 OCT — `TWO_MODAL_TYPES_PLUS_CAMERA` SUPERSEDES OLD MODAL TAXONOMY:** [Modal Presentation Contract](MODAL_PRESENTATION_CONTRACT_2026-10-22.md) and [Modal Implementation Plan](MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md) define FloatingModal short-task real native frosted glass (center or anchored adaptive), FixedModal ~90% bottom-attached long-task configuration, and dedicated FullscreenCamera exception. Subtle reflective rim also belongs on solid selected date / green white Check controls. No thick perimeter borders, ring stacking or shadows. **Source modal migration pending; this document update does not claim runtime approval.**

**IMPLEMENTATION UPDATE (22 October 2026):** [Native iOS First source corrective](NATIVE_IOS_FIRST_IMPLEMENTATION_2026-10-22.md) supersedes the historical 'implementation pending' status below. Source now includes eligible native `GlassView`/`GlassContainer`, restrained fallbacks, **bottom blur overlay removal** and graduated top blur. This does **not** mark native iOS/Android/PWA or iPhone visual acceptance passed.

**Authority:** User-approved 22 October 2026.  
**Decision ID:** `NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT`  
**Status:** LOCKED DESIGN DIRECTION; SOURCE CORRECTIVE CANDIDATE IMPLEMENTED 22 OCT 2026; NATIVE RUNTIME NOT TESTED; USER VISUAL REVIEW PENDING.  
**Execution:** `WORKFLOW_A_STRICT_DIRECT_MAIN` in `docs/DEVELOPMENT_WORKFLOWS.md`.  
**Scope:** fitmacros Glass Experience Lab. `fitmacros-prod` stays read-only.

## Native iOS first — binding order

For each new or corrected interface:
1. Design the **actual supported native iOS** material, interactive behavior, animations and motion first. iOS is the visual and motion reference.
2. Implement with genuine system APIs where supported: Apple's Liquid Glass for eligible floating navigation and controls, native interaction/motion and system presentations where applicable.
3. Develop deliberate **mobile web, Safari, installed PWA and Android fallbacks** that reproduce the same *quality and behavior*, not a pile of CSS borders and shadows. Desktop remains a deliberately adaptive, spacious layout.
4. Validate real platform behavior when tooling/device access exists and report untested surfaces as NOT TESTED. Web does not prove iOS-native motion.

**Native-first is design/implementation order, NOT a workflow switch.** Workflow A is the unchanged `github-direct-main-delivery` ChatGPT Direct GitHub transaction: pin main, validate the candidate Git objects, and publish ONE guarded non-force update, then verify the existing Git-linked Vercel deployment and user review. A shell clone is not required. Workflow B (local native/Apple/EAS/Codex) is **only with explicit user selection**. Do not require device signing, a new machine or another workflow for Lab docs and source work.

One Expo/React Native/TypeScript application shares domain logic, task flows and navigation intent across platforms; presentation and motion implementations may differ.

## Canonical surface and motion roles

| Element | iOS native target | Fallback target |
| --- | --- | --- |
| Circular X, back, check and icon controls | Genuine interactive Liquid Glass | Bright clean translucent/frosted circles; very subtle directional glints |
| Top action group | Grouped native glass, GlassContainer where appropriate | Bright restrained frosted pill, sharp icons |
| Bottom navigation shell | Genuine system glass functional surface | Clear/frosted floating control, nearly no drop shadow |
| Bottom selected item | Subtle **silver-gray** selection with native-appropriate glide | Subtle neutral silver/gray fill; sharp **green** icon/label, NO glow |
| Compact confirmation popup, anchored mini-menu | Native frosted glass/system presentation where supported | Frosted popup container, crisp content |
| Cancel/Delete/Save *inside* frosted popup | Calm semantic neutral/destructive/accent fills | Calm semantic fills, no glass rings inside glass rings |
| Selected calendar date | Primarily **solid green** with selective rim glint | Solid accent with restrained shiny edge, not a heavy white outline |
| Period navigation | Compact, neutral system-appropriate material | Calm slightly translucent pill |
| Content cards, graphs, four mini-meal summaries | Standard solid content surfaces | Standard solid white/neutral content surfaces |

Glass belongs to the navigation/functional layer, not everyday cards. Keep existing fitmacros color brand, food/insights concepts, and accepted layouts. Foodnoms is a *reference for subtle native material hierarchy*; ChatGPT iOS screenshots supplied by the user are a reference for *clean floating glass without heavy shadow*. Do not copy third-party art or branded layouts.

**Never add glow to selected icons or labels.** No decorative dark shadows, stacked full-perimeter borders or concentric rim rings. Let the native material render itself; fallback implementations use backdrop diffusion and at most subtle *directional* reflective edges with almost no shadow. Sharp typography and icons always.

## Native Liquid Glass and motion

Check actual Expo version and runtime support first. Current repository declares Expo SDK 57 and `expo-glass-effect ~57.0.3`. Supported iOS 26+ runtimes may use `GlassView`, `GlassContainer`, `isInteractive`, `isGlassEffectAPIAvailable()`, `isLiquidGlassAvailable()`, and supported animated `glassEffectStyle` changes. **Do not assume a regular React Native Modal automatically becomes a native glass popup.** Select appropriate native presentation when technically supported.

Liquid Glass includes native interactive material responses and, for appropriate grouped shapes, fluid material transitions. Preserve distinct **app-defined motion** (bottom-nav glide, date carousel/week swipe, modal transitions), which GlassView does not magically provide. Where unsupported, implement restrained, responsive fallback animations. Do not set an iOS GlassView or its ancestor's opacity to 0 as a generic fade: Expo documents this can break the glass effect. Do not stack custom shadows and borders over genuine native system glass.

Test Reduce Motion, Reduce Transparency, Increase Contrast, VoiceOver/screen readers, dynamic type and safe areas. Respect system accessibility preferences; do not overclaim parity from a static screenshot. Only contemplate SwiftUI/UIKit bridges if a specific requirement cannot be achieved with supported Expo APIs and after authorization.

## Locked blur and navigation corrections — NEXT UI IMPLEMENTATION

- **Bottom:** **REMOVE the separate bottom blur-fade overlay entirely.** Bottom navigation itself floats and provides its own backdrop separation. Preserve Plus, safe areas, scrolling content padding, persistent animated active highlighter and exact route behavior.
- **Top:** **KEEP the user's gradual progressive top blur**, but properly calibrate stronger concealment directly behind title/action pill and a smooth falloff into content. No harsh opaque cutoff. Do not reveal the compact date before the natural scrolling date strip is sufficiently obscured.
- **Active navigation:** subtle solid/translucent silver-gray active fill, no shadow/glow or repeated outline; icon and label stay **sharp fitmacros green**.
- **Popups:** compact frosted confirmation/menu containers; semantic action fills within; no concentric rings.
- **Cards:** normal solid white/neutral surfaces, including chart and mini summary cards.

Do not alter working date/data authority, food CRUD, multiple-date meal Copy, meal-scoped Delete All, chart scaling/goal lines, header animations or nav glide while changing materials.

## Canonical owners, verification and historical precedence

`src/ui/GlassSurface.tsx`: platform material renderer; `src/ui/tokens.ts`: solid cards; `src/ui/Shell.tsx`: persistent header/nav and bottom selected animation; `src/ui/PeriodNavPill.tsx`: period controls; `src/ui/NutritionFacts.tsx`: compact modal primitives; `src/ui/HeaderChrome.tsx`: gradual *top* fade; existing date/week components: authoritative selected date.

**Current running status:** Previous material candidate at `3015ed7fb56d603dfc14dc9b4c79d2add14bd087` was explicitly rejected for excessive shadows, outlines, rings and glowy selection. Its bottom blur still exists. This DOCUMENTATION-ONLY ticket does **not** change those running UI details and is not user acceptance. Older docs describing bottom blur, silver outlines or web-first glass are retained as historical evidence, now **SUPERSEDED** by this contract.

Evidence is separate: SOURCE type/lint/contracts; WEB rendered Safari/mobile/PWA/desktop behavior; NATIVE iOS actual compatible device/simulator glass+motion and accessibility; ANDROID real fallback; exact GITHUB SHA/VERCEL deployment; explicit USER visual approval. Each reported PASS/FAIL/NOT TESTED/BLOCKED without conflation.

**Priority:** latest explicit user instruction > this native-first design/material contract > `WORKFLOW_A_STRICT_DIRECT_MAIN` execution contract > other current canonical product/engineering policies > older plans and unapproved screenshots. Neither this document nor an older handoff authorizes changing `fitmacros-prod`.

## Official implementation references

- Apple HIG Materials: https://developer.apple.com/design/human-interface-guidelines/materials
- Apple Adopting Liquid Glass: https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass
- Expo SDK 57 GlassEffect: https://docs.expo.dev/versions/v57.0.0/sdk/glass-effect/
- Lab native evidence/setup: `docs/IOS_PREVIEW_BUILD.md`
