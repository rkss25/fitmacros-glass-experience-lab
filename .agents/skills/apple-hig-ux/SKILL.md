---
name: apple-hig-ux
description: Apply Apple's current Human Interface Guidelines to fitmacros UX decisions without locking unapproved layouts or functionality.
---

# Apple HIG-first UX

**Fitmacros redesign source rule:** [new experience policy](../../../docs/PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md) — DO NOT derive new UI/UX from existing `fitmacros-prod` screens or its Modernization Preview. Preserve functionality through UI-neutral services, not through inherited visual layouts, navigation, components or copy. Design proposed screens anew against Lab approvals and HIG.

## When to use

Every time a screen, workflow, component, navigation choice, layout, or interaction is discussed or reviewed.

## Source of authority

Read current official documentation first:
- https://developer.apple.com/design/human-interface-guidelines/
- https://developer.apple.com/design/human-interface-guidelines/design-principles
- https://developer.apple.com/design/human-interface-guidelines/designing-for-ios/
- https://developer.apple.com/design/human-interface-guidelines/layout
- https://developer.apple.com/design/human-interface-guidelines/accessibility
- https://developer.apple.com/design/human-interface-guidelines/tab-bars
- https://developer.apple.com/design/human-interface-guidelines/sheets

## Core Apple principles

Apply the eight HIG principles: **Purpose** (meaningful tasks), **Agency** (user choice, escape and undo), **Responsibility** (transparent, protective behavior), **Familiarity** (recognizable conventions), **Flexibility** (adapt to people and environments), **Simplicity** (necessary complexity only), **Craft** (precise and polished execution), **Delight** (satisfying useful interaction). Also enforce **Hierarchy, Harmony, Consistency**.

These principles guide decisions; they are not a mandate to imitate Apple's screen layouts exactly.

## Procedure

1. Identify the single user task being discussed, available reference evidence, and any *explicitly* approved constraints.
2. Map essential information, primary action, secondary actions, navigation and reversible states. Do not invent a feature to fill a visual space.
3. Compose content in readable scan order with clear alignment, grouping, hierarchy, appropriate whitespace, and concise labels. Avoid decorative redundancy and excessive instruction copy.
4. Prefer familiar interaction semantics: navigation controls change location, action controls perform actions. Apple specifically advises that tab bars navigate among top-level sections, **not** execute actions.
5. Disclose complexity progressively, but keep important capabilities discoverable; use sheets for focused temporary tasks, not as substitute page navigation.
6. Check Dynamic Type / scalable text, non-color feedback, contrast, touch targets (target **at least 44×44 pt on iOS**), safe areas, keyboard focus and screen-reader labels.
7. Present the outcome as **observed Apple guidance**, **your interpretation**, and **an unapproved proposal** where relevant. Ask for the user's decision and stop.

## Do not

- Treat minimalism as hiding necessary functionality.
- Set exact typography, spacing, colors or tab structure without user approval.
- Treat Foodnoms-specific behavior as an Apple HIG rule.
- Claim an interface is compliant without reviewing the rendered and interactive result.

## Output for a design discussion

One short summary of applicable guidelines and at most the next decision to approve. For an audit, list concrete violations with evidence and an appropriately scoped correction.
