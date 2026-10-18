---
name: capture-review
description: Implement four prominent AI-assisted food capture modes using a shared editable review model, with honest mock disclosure and independent food/log semantics.
---
# Capture and review
Read PRD sections E/F and UX spec section 7. Each Photo/Barcode/Voice/Text capture mode owns only its input mechanics and source metadata. All produce typed candidate item drafts for ONE shared Review/Edit flow. Real attachment optional for all; default method illustration is not a captured photo. Preserve user edits across retries. AI refinement presents a diff for explicit acceptance, never silently changes nutrition. Definition saving, logging, snapshot creation and schedule creation are distinct commands. Multi-item interpretation creates separately editable entries. Test all four inputs, error states, permission/cancel, quantity/date/category and coherent Today/Insights changes.
