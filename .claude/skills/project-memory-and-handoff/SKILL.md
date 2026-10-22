---
name: project-memory-and-handoff
description: "Use after every delivery or handoff; use at task start for orientation."
---
# project-memory-and-handoff

## Binding modal presentation contract

**TWO_MODAL_TYPES_PLUS_CAMERA**: Record approved two-type modal classification + FullscreenCamera exception as LOCKED; existing OverlaySheet/WidgetManager/LoggingModal/context menu migration as NOT IMPLEMENTED; six accepted visual follow-ups remain pending. Update Decisions, Current State, Handoff and exact commit/deployment separately; ensure next session reads both canonical modal spec and implementation plan. Read `docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md` and `docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md` when relevant. Documentation change only, not source implementation; `WORKFLOW_A_STRICT_DIRECT_MAIN` remains active.

## Native iOS First — binding

**NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT**: Consult `docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md` before any UI/material/motion task. Record user-approved native-first iOS/motion with faithful web/Android fallbacks, rejected excessive outlines/shadows/bottom blur, and explicitly PENDING implementation/device acceptance. **WORKFLOW_A_STRICT_DIRECT_MAIN** stays active; this documentation change does not modify or verify native running UI.

## Trigger
Use after every delivery or handoff; use at task start for orientation.

## Prerequisites
Read live branch SHA and `docs/CURRENT_STATE.md`, not a remembered older snapshot.

## Preserve working and failed approaches
For each user-reviewed screen release, record what worked, what failed, what was explicitly rejected, and which accepted elements stay locked. Update `docs/CURRENT_STATE.md`, `docs/DECISIONS.md`, `docs/HANDOFF.md` and the dated session-learnings file, keeping actual CI/deployment and user aesthetic acceptance separate. Do not allow older “five-food catalog” or outdated Vercel ID notes to supersede current implementation facts.

## Procedure
1. Record stable behavioral choices in `docs/DECISIONS.md` with authority and superseded rule.
2. Update `docs/CURRENT_STATE.md` with implemented vs planned and PASS/FAIL/NOT TESTED by platform.
3. Update `docs/HANDOFF.md` with minimal next ticket, exact test evidence, commit link, CI/deploy blockers.

## Output
Short accurate decisions/current-state/handoff documents without history dump.

## Acceptance
Latest SHA can be recovered; no untested gate labeled pass or unclear next action.

## Recovery
Correct the claim against logs and commit; preserve prior baseline for forensic recovery.

## Anti-pattern
Do not rewrite a narrative about approval as proof of code or real agents.

## Example
Vercel GET 403 is BLOCKED, not a deployment success.
