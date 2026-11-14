---
name: repo-audit-and-cleanup
description: "Use for repository inventory, source-to-decision reconciliation, safe cleanup, dependency review, and governance correctness."
---

# Evidence-based repository cleanup

## Authority and provenance

Current authority: root AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md, docs/ACTIVE_ENGINEERING_CONTRACT.md and actual pinned source. The former docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical, not an active fallback or visual specification. Workflow A is the default; Workflow B requires explicit user selection. Both upstream GitHub skills are immutable.

## Trigger

Repository-wide audit, cleanup, duplicate ownership, stale docs/skills, obsolete tests or dependencies.

## Prerequisites

Pin latest main; read AGENTS.md, docs/ARCHITECTURE.md, docs/IMPLEMENTATION_PRESERVATION_REGISTER.md, docs/CURRENT_STATE.md and docs/QUALITY_GATES.md. Read all consumers, including .ios resolution, dynamic navigation, local Expo modules and CocoaPods, before deletion.

## Procedure

1. Classify each candidate KEEP / CONSOLIDATE / CORRECT / RETIRE / HISTORICAL / PENDING VALIDATION and record evidence, affected consumers and rollback revision.
2. Verify root cause and canonical owner in app, src, modules, ios, scripts and tests; do not infer unreachability from a missing static import alone.
3. Protect logging, all 37 nutrients, null/zero behavior, persistence, ID and civil-date semantics, Copy/Move/Copy Day, camera/voice, widget, Simulator and PDF. Preserve in-use placeholders.
4. Retire only proven obsolete implementation and source-shape tests; retain meaningful domain, persistence, reliability and governance coverage.
5. When instructions conflict, update current authority and mark historical material clearly. Do not establish another agent hierarchy, test harness or release workflow.
6. Review the complete candidate diff, run executable gates where available and identify exact NOT TESTED native gates before publication.

## Output

Classification/removal ledger, canonical owner and consumer map, exact candidate diff, validation record and open P1/P2 register.

## Acceptance

No unreviewed deletion, no production scope change, no fabricated native verification, and no new active contradiction. Eight roles and twenty skills remain; both delivery skills retain exact upstream bytes.

## Recovery

Stop publication on a real mandatory gate failure or concurrent main change; re-pin, investigate and rebuild a safe detached candidate. Retain historical Git revisions.

## Anti-pattern

Maximum file deletion, speculative refactoring, treating a test filename as proof of obsolescence, or considering removed fallback code a native UI repair.

## Example

Before retiring a calendar renderer, inspect all route consumers, TypeScript platform resolution, Swift registration, Podfile and functional tests. Keep a native host and document any unverified linking.
