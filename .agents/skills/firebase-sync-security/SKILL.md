---
name: firebase-sync-security
description: "Use for Firebase auth/rules, cloud personal histories, account sync and offline integrity."
---
# firebase-sync-security

## Trigger
Use for Firebase auth/rules, cloud personal histories, account sync and offline integrity.

## Prerequisites
Separate approval required for live rules/functions; run local emulator for backend changes.

## Procedure
1. Map every collection to owner/authorization, server-owned paths, indexes and read/write query cost.
2. Implement idempotent write IDs, reconciliation, tombstones and cache strategy respecting Firestore native offline semantics.
3. Run Firestore emulator owner deny/allow tests, multidevice retry and historical target invariants.
4. Confirm Free and Premium can sync account histories, but only authorized premium actions differ.

## Output
Rules/API/migration impact, emulator results, query budget and explicit deploy hold.

## Acceptance
No cross-user reads, insecure backdoor or paid-expiry history loss; emulator evidence real.

## Recovery
Disable risky adapter in Lab, restore rules version in emulator and test failing case.

## Anti-pattern
Never publish prod Firebase changes from Lab or add a second unowned personal-data store.

## Example
Expired premium user still reads their saved food history and logs food.
