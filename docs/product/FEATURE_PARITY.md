# Feature-parity inventory — required capability gates

> **Summary only.** For authoritative implementation and verification use [02_FEATURE_INVENTORY.md](02_FEATURE_INVENTORY.md), [03_PRODUCT_REQUIREMENTS.md](03_PRODUCT_REQUIREMENTS.md), [04_UX_EXPERIENCE_SPECIFICATION.md](04_UX_EXPERIENCE_SPECIFICATION.md), [05_TECHNICAL_ARCHITECTURE.md](05_TECHNICAL_ARCHITECTURE.md), and [06_IMPLEMENTATION_MASTER_PLAN.md](06_IMPLEMENTATION_MASTER_PLAN.md).

Source of reference: production repository `rkss25/fitmacros-prod`, particularly `src/modernization-preview` plus existing public/features directories. This is the **starting inventory**; confirm detailed edge cases against actual code before feature completion.

| Capability | Redesigned home | Notes |
|---|---|---|
| Public homepage, features, pricing, articles/blog and detail, methodology, about, roadmap | Public website | Real links/content; no empty placeholder pages |
| Auth flows (email/magic link, social routes, sign-out and recovery when supported) | Auth | Demo mode, no real auth/provider calls |
| First-use onboarding & targets | Onboarding | Editable draft and review |
| Daily nutrition, logged meals and weight | Today | Date navigation; per-day truth |
| Historical daily entries and summary breakdown | Today / Insights | No loss from removing History primary nav |
| Add/update/remove historical logs | Adjustment | Dedicated, entry-specific semantics |
| Quick Log saved/recent/favorite foods | Food | No manual creation hidden inside Quick Log |
| Photo capture, barcode capture, voice capture and text-based AI food parsing | Add actions | Four distinct capture paths, each with shared review |
| AI result review and correction | Shared Review | Optional photo for every method; source attribution |
| Create and edit independent one-serving food definitions | Food Creation | **Never assign meal category here** |
| Log quantity/category/date/time | Food Log | Snapshot derived from base serving |
| Saved foods, meal templates, enabled/favorite/deletion | Manage Meals | Distinct dedicated destination |
| Recurring Auto-Log, time/category and multiple occurrences | Auto-Log | Distinct destination; independent schedule |
| Insights charts, trends, target comparison, scores, adherence, weight progress and guide | Insights | Derived from ledger where appropriate |
| Simulator projection, scenario editor, advanced assumptions, reset and A4 report | Simulator | Never changes saved targets; report and onscreen shared model |
| Weight check-ins and history | Today / Insights | Actual mutable sample records |
| Profile/targets, theme/accent, reminders, notifications, cookies/privacy | More / Settings | Light/dark/system supported |
| Premium plan/trial/subscription and restoration flows | Premium / More | Clearly simulated transactions |
| Help/FAQ/contact/feedback/troubleshooting/status/legal | More / Public | Meaningful views and route navigation |
| Sample reset, demo personas and testable empty/error states | Preview controls | Developer review only |
| Desktop web, tablet, iPhone browser, Android browser, installed PWA, iOS native, Android native | Platform variants | Source presence != runtime validated |

## Change control
Each capability must be tagged **implemented**, **simulated with meaningful interaction**, or **missing** with evidence references. Never mark a capability complete because a visual card exists. Any omitted item requires explicit user acceptance.
