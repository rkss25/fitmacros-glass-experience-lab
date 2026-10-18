---
name: product-audit
description: Verify actual production and modernization source, classify functional gaps vs presentation changes, and maintain full feature parity.
---
# Product audit
1. Pin read-only production repository main SHA; check complete repo route tree and applicable source, not a screenshot alone.
2. Read docs/product/01_SOURCE_AUDIT.md, 02_FEATURE_INVENTORY.md and 03_PRODUCT_REQUIREMENTS.md. Compare against current lab main.
3. Separate source-supported existing behaviors, newly requested capabilities, mock-only provider states, and cosmetic/navigation improvements. Only classify a product gap when it changes real functionality, domain, persistence, integration, or capability.
4. Preserve daily Adjustment override/delta, Brain guidance and quotas, historical snapshots, public content and account flows. Do not silently rewrite source behavior based on UI assumptions.
5. Update per-feature owner, route, implementation phase, evidence and unresolved risks.
6. Never read or transfer sensitive production .env contents into the demo.
