---
name: domain-contract
description: Enforce correct food definition, logging, auto-log schedule, shared ledger and simulator data semantics.
---
# Domain contract
Read AGENTS.md and docs/product/EXPERIENCE_ARCHITECTURE.md. Domain functions have no framework dependencies. Distinguish definition vs log vs schedule; categories and quantities are never stored on definitions. Displayed daily totals, analytics and adjustments must all derive from a single ledger. Test correction behavior and snapshot immutability. Keep sample provider outcomes clearly labeled.
