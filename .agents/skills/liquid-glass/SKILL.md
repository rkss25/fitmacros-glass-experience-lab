---
name: liquid-glass
description: "Use ONLY for explicit native system-material/motion decisions where supported, not default look."
---
# liquid-glass

## Trigger
Use ONLY for explicit native system-material/motion decisions where supported, not default look.

## Prerequisites
Consult latest Apple HIG material guidance and platform support; ensure legibility.

## Procedure
1. Determine if the control/navigation material genuinely benefits from native glass and platform supports it.
2. Apply supported system material rather than hand-built over-blur; use quiet opaque equivalents on other platforms.
3. Check contrast, reduced transparency/motion, scrolling and clear content hierarchy.
4. Document platform variant without changing core task flow.

## Output
Optional material spec, accessibility review and fallback behavior.

## Acceptance
Content remains legible and platform affordances native-appropriate.

## Recovery
Replace intrusive effect with plain accessible surface; retain navigation actions.

## Anti-pattern
No shiny glass on every card, blurred data grids or CSS claimed as Apple-native.

## Example
Use a supported native navigation material on iOS and a neutral solid surface on web.
