---
name: ux-quality-gate
description: Independently evaluate approved fitmacros UI/UX work against Apple's HIG, material rules, cross-platform parity and actual evidence.
---

# Independent UX quality gate

**Mandatory anti-legacy design gate:** [new UI/logic boundary](../../../docs/PRODUCTION_LOGIC_REUSE_AND_NEW_UX_POLICY.md). Reject proposed screens that copy old production or the old Modernization Preview merely to preserve visual parity. Verify **new Lab design fidelity** and independently check that production functional behavior was preserved through reusable or adapted nonvisual logic. Legacy appearance is not an acceptance criterion.

## When to use

Before accepting a mockup, icon family, prototype, interaction, or implementation as final; also when an earlier output needs critique.

## Independence

Do not accept the originating designer's claims as proof. Check against Apple's official published guidance, the user's **actual** approvals, and the artifact in front of you. A visually pleasing screenshot is not sufficient evidence of complete behavior.

## Review sequence

1. **Approval trace:** Is the artifact within the current user's approved scope? Flag invented functionality, navigation, iconography, colors and layout as proposals or unapproved changes.
2. **Apple HIG:** Purpose/agency/responsibility/familiarity/flexibility/simplicity/craft/delight; hierarchy/harmony/consistency; legibility, spacing, affordances, predictability and reversible actions.
3. **Material audit:** Glass belongs on functional navigation/controls, not content decoration. Inspect translucency, scroll contrast, surface edges, appropriate native use, and reduced-transparency state.
4. **Interaction audit:** Check tap targets (generally >=44×44 pt iOS), focus order, keyboard and voice labels, empty/populated/loading/error states, menus, back/dismiss, and reduced-motion feedback.
5. **Platform parity:** Compare desktop browser, mobile browser, PWA, iOS and Android with the approved shared structure. Presentation-only differences are expected; unexplained structural differences require approval.
6. **Visual craft:** Check hierarchy, type, density, gutters, optical alignment, state consistency, light/dark contrast, balanced white space and avoidance of excessive outlines/glow/glass.
7. **Evidence:** State what was directly inspected (screenshots, prototypes, source, devices). Mark any device/native/runtime/accessibility checks **not tested** until completed.

## Output format

- **Result:** Pass / needs changes / insufficient evidence.
- **Blocking issues:** Only actual Apple-rule, accessibility, approved-contract, or serious usability violations; say why.
- **Suggestions:** Nonblocking opportunities, clearly distinguished from requirements.
- **Next user decision:** At most one, if necessary.

Keep findings short and specific; avoid sweeping redesign prescriptions. Recheck official documents if the policy interpretation is uncertain.
