# Glass Lab — Current Session Entry and Handoff

Authority: [Active Engineering Constitution](ACTIVE_ENGINEERING_CONTRACT.md); user instruction and live GitHub `main` override old snapshots. This file is a continuation index, NOT an implementation order.

## Completed recovery and 25 October 2026 follow-up
The previous recovery already copied canonical Workflow A unchanged (`e263f21eb5a1d83814d8f521f7df4a473f70558b`), retired the competing release skill and all 25 Claude mirrors, and kept eight agent roles. The follow-up adds the unchanged canonical Workflow B skill (`fbb513f43b0c3e73fa2c28b9d0978a5efcb4c9b2`) and updates selection-aware governance and existing validators. Inventory: 8 roles, 20 skills including two existing shared Lab prerequisites. **Default A; B only when explicitly user-selected; no automatic fallback.** Neither native/application implementation nor additional hosting/infrastructure is authorized by this governance work.

## 25 October 2026 — cost-control decision
The user explicitly removed all four GitHub Actions workflows to avoid depleting the 2,000 monthly included minutes (screenshot: $12.10 consumed, fully discounted; no billed amount at that time). **No hosted CI on pushes, no Android APK Actions, no browser Actions, no Actions artifact jobs.** Workflow A remains normal continuous Git-object development with honest source validation; Workflow B is explicit local execution/testing. The original upstream workflow skills remain byte-for-byte unchanged. Existing Git-linked Vercel deployment remains and has independent quota limits. Never recreate `.github/workflows/` without new explicit authorization; historical artifacts may persist until removed/expired.

## Session startup
1. Verify live `main` SHA/tree and current source. No assumed checkpoint.
2. Read [constitution](ACTIVE_ENGINEERING_CONTRACT.md), [workflow](DEVELOPMENT_WORKFLOWS.md) and [agent entry](../AGENTS.md).
3. Read [current UI topic authority](GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md) only when modifying that UI scope. Preserve earlier locked choices where compatible.
4. Inspect actual implementation and test evidence; don't treat historical "latest" status notes as active commands.
5. Route through the orchestrator and exactly ONE user-selected canonical workflow (A by default). Audit ownership and consumers, perform applicable available validation and publish safely under the selected skill.

## Evidence status rule
The existence of source, passing static tests, a Vercel READY state, a successful native build or a historical handoff is never proof of user visual approval. State actual evidence classes separately. No Vercel Sandbox. `fitmacros-prod` is read-only.

## Historical recovery
The original narrative handoff, earlier governance wording and dated lessons are recoverable in Git history from pre-governance commit `2ff11f71a46b7759d03a26863e693193396db07f`. Do not copy superseded historical commands back into this active file.
