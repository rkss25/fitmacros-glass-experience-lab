---
name: project-memory-and-handoff
description: "Maintain the active engineering state, decisions, evidence, and complete next-session handoff without stale historical authority."
---

# Source-backed engineering memory

## Authority and provenance

Read AGENTS.md, docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md and docs/ACTIVE_ENGINEERING_CONTRACT.md first. docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md is historical only where it conflicts. Workflow A is the default and Workflow B requires explicit user selection; preserve both exact upstream skills.

## Trigger

Every meaningful delivery, governance correction, major finding or new-session continuation.

## Prerequisites

Read actual GitHub main, docs/CURRENT_STATE.md, docs/DECISIONS.md, docs/HANDOFF.md, docs/ARCHITECTURE.md and docs/IMPLEMENTATION_PRESERVATION_REGISTER.md.

## Procedure

1. Record the exact starting and published SHA; source edits, candidate-only work and proposed changes must never be conflated.
2. Update docs/DECISIONS.md only for a new explicit decision or verified supersession; include the source and business reason.
3. Update docs/ARCHITECTURE.md only if owner/consumer contracts actually changed. Preserve existing product capabilities.
4. Update docs/CURRENT_STATE.md with precisely implemented vs pending and SOURCE / TEST / IOS BUNDLE / SWIFT / DEVICE / ACCESSIBILITY / USER visual evidence.
5. Update docs/HANDOFF.md with latest verified SHA, exact next work and outstanding blockers. Keep the record short; link to historical dated audits instead of duplicating them.
6. Maintain one active source of truth. Historical screenshots, reports, phase promises and old fallback experiments do not become approved iOS behavior without a new decision.

## Output

Concise current state, decision delta and handoff with direct source/commit references.

## Acceptance

A new agent can identify the current architecture, scope, tests and unknowns without treating historical claims or an unbuilt candidate as shipped.

## Recovery

Reconcile outdated statements with the live commit and actual user decision; retain original snapshots in Git history or docs/archive.

## Anti-pattern

Appending another conflicting 'latest' banner to every file, treating a mockup as reviewed without access, or recording imaginary independent QA.

## Example

A new native calendar podspec is SOURCE VERIFIED only; its CocoaPods regeneration, Swift compilation, iPhone screenshots and accessibility stay NOT TESTED until executed.
