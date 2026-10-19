# fitmacros — glass experience lab

**Status:** Design foundation established · 19 October 2026  
**Mode:** Discussion and design only. No app implementation or icon generation has been approved.

## Direction

Design fitmacros using **Apple's Human Interface Guidelines (HIG) as the primary design authority** and **Apple's Liquid Glass guidance for the functional glass layer and motion**. Study Foodnoms as a real-world reference for clarity and usability, **not** as a template to copy or as an authority over Apple.

We are defining the experience from first principles. This repository contains no approved screen designs, final icon inventory, or production implementation.

## Non-negotiable design principles

- Honor Apple's **Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft, and Delight**.
- Establish **Hierarchy, Harmony, and Consistency** throughout the interface.
- Prioritize content, legible typography, logical grouping, predictable interactions, meaningful whitespace, and user control.
- Simplicity means removing unnecessary complexity, **not useful functionality**.
- Use Liquid Glass **sparingly in the navigation/control layer**; do not coat content cards with glass. Ensure contrast, accessibility, scroll legibility, and appropriate fallbacks.
- Keep the **same information architecture, screen structure, navigation destinations, actions, content order, and core interaction semantics** across desktop web, mobile web, installed PWA, iOS, and Android. Responsive sizing/reflow is allowed without silently changing the structure. Native glass appearance and motion may vary by platform.
- The user's choices and approvals drive the design. **Do not independently lock screens, component compositions, workflows, iconography, spacing tokens, or features.**
- Do not carry forward any historical Lab assumptions or plans. Only new explicitly approved decisions become project direction.
- Work one design decision at a time; keep proposals and replies concise. Do not start implementation without explicit authorization.

## Working method

1. Examine the relevant official Apple guidance and any reference screenshots the user provides.
2. Distinguish **Apple's guidance**, **observed reference-app behavior**, and **a fitmacros proposal**.
3. Discuss the particular design question; present options only when useful.
4. Wait for the user's decision. Record approved decisions only, in current project files, when asked.
5. Inspect design output against Apple guidance, accessibility, structural parity, and the agreed behavior before declaring readiness.

**Next discussion:** Identify the UI icons required for fitmacros, then design an original coherent icon family. No list or art is preapproved yet.

## Agent instructions and design skills

- [AGENTS.md](AGENTS.md) — project agent operating contract and review gates.
- [.agents/skills/apple-hig-ux/SKILL.md](.agents/skills/apple-hig-ux/SKILL.md) — HIG-first experience architecture.
- [.agents/skills/liquid-glass/SKILL.md](.agents/skills/liquid-glass/SKILL.md) — Apple material and motion rules.
- [.agents/skills/cross-platform-consistency/SKILL.md](.agents/skills/cross-platform-consistency/SKILL.md) — stable structure, platform-specific presentation.
- [.agents/skills/icon-system-design/SKILL.md](.agents/skills/icon-system-design/SKILL.md) — original icon inventory and approval workflow.
- [.agents/skills/ux-quality-gate/SKILL.md](.agents/skills/ux-quality-gate/SKILL.md) — independent design/accessibility review.

## Official design references

- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Apple Design Principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)
- [Apple Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/liquid-glass)
- [Apple Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- [Apple Adopting Liquid Glass](https://developer.apple.com/documentation/TechnologyOverviews/adopting-liquid-glass)

These references are maintained by Apple and may evolve. Consult the current guidance during design reviews.
