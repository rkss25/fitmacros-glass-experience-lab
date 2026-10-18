---
name: phase-delivery
description: Govern coherent phase increments, shared ownership, feature-parity regression, GitHub/Vercel safety and truthful evidence.
---
# Phase delivery
1. Pin latest valid lab main and confirm production remains read-only. Read docs/product/06_IMPLEMENTATION_MASTER_PLAN.md and phase-dependent requirements.
2. State phase IDs, affected inventory rows, source owners, consumers, tests and browser/device evidence.
3. Implement in dependency order: domain/typed contracts, shared tokens/components, view-models, composable flows, platform adapters and screens; avoid duplicate component owners and fake abstraction.
4. Update exact feature inventory statuses and test acceptance journeys. Run check/typecheck/test/build and appropriate browser QA. Visual QA must inspect rendered screenshots, not only snapshots/tests.
5. Record pending hardware PWA/native installation tests as pending; never equate a successful GitHub Actions run with real phone validation.
6. Push safely without force, verify Vercel deployment corresponds to GitHub commit if published, update documentation and handoff.
