# Shared bottom search dock — 8 December 2026

Base: 772c3a3e4f9f295814cb584c12f0640aeae1cf5f. User reports resting Library search too wide, keyboard gap too large, and separate motion ownership. This delivery supersedes the unpublished width-only candidate 9d81da9780fda0e80afd80f07dc33e4b699b5718.

## Canonical ownership
- Both Plus Quick Search and Library Ingredients/Dishes/Meals use existing BottomTaskDockTransition. The existing native SwiftUI sheet and native page VStack respectively supply keyboard-resized viewports. The component owns width expansion and bottom clearance in both contexts, retaining overlay and inline placements to preserve the approved scroll behavior. Native viewport movement is not replaced with a custom timer, keyboard-height listener or new material.
- taskDockExtraSideInset remains the single resting/active width helper (12/0pt extra beyond standard page gutter). taskDockBottomClearance chooses an independent 8pt keyboard gap or existing resting safe-area compensation with minimum 8pt. Library no longer reserves the resting bottom gap on its VStack while editing. Focus and search activation are distinct; dismissing keyboard restores physical clearance, closing search collapses width. Plus uses the same helper and component, retaining its existing query, scanner, voice, multiline growth, and result scroll/empty-state reserve (unchanged numeric 96pt).
- Preserve the confirmed native Plus accent, route/modal ownership, all category functionality, shared GlassSearchInput, SystemGlassAction, glass grouping, and RH-0. No navigation, dependency, or native module changes.

## Validation
Compare exact detached candidate, run focused source checks, and verify guarded main. Full executable app/typecheck/lint and iPhone validation are pending. Native verification must compare both search docks: resting side/bottom optical spacing, keyboard gap (8pt within native resized viewport), motion synchronized with keyboard, active width and close behavior, no clipping, double insets, blank/overlapping results, new console or accessibility noise. Distinct hosts mean rendered motion parity is not proven by shared source alone.
