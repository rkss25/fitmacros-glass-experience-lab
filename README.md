# FitMacros Experience Lab

**Status: discussion-only reset — 19 October 2026.**

This repository intentionally contains **only this README**. The prior Experience Lab application, experiments, implementation plans, tests, assets, and screenshots have been removed from the current branch contents. All previous Lab builds are **rejected as product designs** and must not be used as the starting point for a new implementation.

This README is the **handoff for a fresh product/UX discussion**, not an implementation brief or a claim of finished features. Previous Git commits may remain in repository history, and older Vercel deployments may remain accessible; neither is authoritative.

**Scope:** `rkss25/fitmacros-glass-experience-lab` only. **Never modify** `rkss25/fitmacros-prod`, its deployed site, real services, customer data, billing, credentials, or integrations during these discussions.

## Why we reset

Repeated AI-generated implementations turned an ambitious nutrition product into a generic dashboard or a thin app shell. The user rejected poor spacing, redundant controls, overlong descriptions, tinted green/blue dark themes, cramped mobile views, weak website coverage, inconsistent numbers, and prematurely declared completion. A passing build or visually neat mockup did **not** prove product quality.

We are **not** patching, restoring, or extending those rejected UI sources. Begin with product judgment, workflows, hierarchy, and visual design.

## Product vision

> **Simple on the surface, genuinely capable underneath.**

The user admires how Foodnoms groups functions, handles contextual sheets, shows nutritional results instead of AI explanations, and uses neutral light/dark themes. Treat Foodnoms as a **behavioral benchmark**, never a pixel-copy or borrowed asset/style. FitMacros must establish its own original identity.

Agreed design principles:

- Minimal layout, meaningful color, fluid motion, excellent execution. No unnecessary onboarding paragraphs inside daily workflows, giant decorative cards, redundant titles, or invented nutritional commentary.
- Use predominantly Lucide-style, unfilled icons for ordinary actions and lists. Create a coherent **original** treatment for the primary Food Log, Insights, Library and calorie/macro icons. Ordinary icons do **not** need tinted circle backgrounds.
- Light mode uses near-white/light-neutral surfaces; dark mode uses near-black/charcoal. Keep meaningful nutrient colors, selective brand accents and subtle glass for navigation, sheets or menus. Do **not** tint the entire dark interface blue or green.
- iPhone-sized screens must be designed at realistic iPhone 17 dimensions, with comfortable typography, proper touch targets, safe areas and **natural scrolling**. Do not squeeze an entire app into one poster. Design desktop browser, mobile browser, PWA, iOS and Android intentionally rather than stretching phone cards.
- Functionality should be discovered contextually. Fewer visible controls is **not** permission to remove existing product capabilities.

## Product structure to discuss and refine

The previously discussed mobile primary destinations are **Food Log / Today**, **Insights**, and **Library**, with a single consistent navigation bar and **one prominent Add Food action**. The exact final information architecture still needs cohesive mockup review. Secondary capabilities — Auto-Log, historical Adjustment, Brain/Burn, Simulator, Profile, settings, subscriptions, reports and support — must remain accessible without crowding the main journal.

**No second floating Search or Ask dock above the bottom navigation.** Tapping the main + or a meal-specific Add Food entry point should open the same contextual logging sheet, preselecting the correct date and meal. The sheet itself can hold Search or Ask, microphone, barcode/meal scanner, Quick Entry and related choices. Do not make the entire underlying diary untappable or obscure rows with fixed overlays.

**Calendar:** The standard seven-day strip should run chronologically left-to-right, with the selected/current day at the **rightmost end** rather than a future Monday–Sunday week. Historical browsing and future dates require deliberate controls.

**Food Log:** Fast date navigation; a clear but appropriately sized summary of recorded calories, protein, carbs and fat against user-established targets; meal groups; food name, serving, kcal and complete P/C/F on each entry; edit/move/delete and safe backdated logging. All numbers must come from the same ledger.

**Library:** Reusable foods, recipes and meals, clear category browsing, searchable items, and distinct actions for saving reusable definitions versus logging them on a specific date. Scheduled Auto-Log is a separate concept, not an accidental side effect of saving a food.

## Unified food capture and nutrition

Daily logging should support **text-assisted Search or Ask, voice, meal-photo scanning, barcode scanning**, and **manual Quick Entry**, including a nutrition-label scanner. Barcode/meal scanning may share one camera with a mode switch. All paths converge on a **single concise Review and Nutrition Facts editor**.

AI-assisted recipe results should directly show recognizable food name, serving and unit, calories, P/C/F, and an optional ingredient disclosure. Users can adjust the portion or unit and nutrition recalculates. Editing ingredients, saving as Recipe or Meal, and splitting foods may be contextual secondary actions. Avoid walls of AI reasoning or confidence prose. Do not require permanent capture-image storage by default; precise privacy and provider behavior remain to be defined.

**One canonical Nutrition Facts form** contains both macronutrients and supported micronutrients (fiber, sugars, sodium, vitamins, minerals and other available fields). Available observed values are filled; missing values stay **blank/unknown, never fabricated zero**. Known values scale reliably from a verified serving basis, units and source provenance. A user's manual correction must remain intact.

## Insights philosophy

Users can add, remove and reorder metric widgets. Each widget provides a useful **seven-day** view, opens metric-specific history, and may offer week/month/year ranges. Weight check-ins belong within the **Weight widget/detail** rather than cluttering Food Log. Original compact calorie and C/P/F icon language should be consistent; nutrient visualizations should match the metric rather than repeat the same chart everywhere.

**Micronutrients are tracking-only:** display recorded amounts, gaps in coverage and trends. Do not invent user-specific vitamin/mineral goals, limits, adequacy scores, deficiency alerts, or percent-to-target. Calories/macros can compare with the user's actual established targets.

Longer historical periods and shared free AI-use allowances are interesting monetization patterns, **not final approved price/entitlement policies**. The competitor's AED 12 monthly price observation is not a FitMacros pricing decision. Costs, quotas, privacy and subscriptions need later discussion.

## Full public website must not disappear

The previous Lab failed by replacing the meaningful public site with a tiny generic landing/auth shell. The new experience must account for a **complete responsive public website**, not just an authenticated nutrition app. Preserve the existing production site's information architecture as a read-only **functional/content reference**, including Home, Features, Pricing, About, Methodology, Articles and article detail, Roadmap, Careers, Contact, Support, FAQ, Troubleshooting, Status, Terms, Privacy, Cookies, and account help. Exact presentation is a design topic, not permission to copy production implementation into the Lab.

Public marketing, regular-browser sign-in, installed PWA standalone login and native auth may have **different shells**, but must feel like one brand. Real authentication methods and legal/commercial facts must never be invented.

## Existing FitMacros depth is retained as product scope

The product extends far beyond basic food logging: historical edits/adjustments, schedules/Auto-Log, insights, Brain and energy/Burn intelligence, Simulator scenarios and reports, user profiles and targets, subscriptions/account flows, and eventual platform-specific integration. These should be mapped and evaluated **through discussion and read-only review** before the next technical plan. Do not equate "fewer main tabs" with dropping functionality.

## How the next conversation should work

**Discussion and design only until the user explicitly authorizes implementation again.**

1. Begin with a candid critique of the actual end-to-end product and consumer-app references, not another long generic feature list.
2. Agree on a product map: public website, logged-out/auth, logged-in Food Log/Insights/Library, secondary features and shared logging journey.
3. Design screen-by-screen using genuine **iPhone 17-sized** light/dark mockups plus deliberately adapted desktop browser compositions; include populated and empty states, real data consistency and modal transitions. **One screen at a time for user feedback**. Never generate the full app unreviewed.
4. Decide the single navigation/action system, spacing/type scale, nutrient icon family and canonical modal/component patterns; record user decisions before moving to the next screen.
5. Resolve domain and business questions only when necessary: complete nutrient catalog and unit basis, capture/AI sourcing and quotas, free/premium boundaries, data privacy, public content and cross-platform semantics.
6. **Only after explicit design signoff and new authorization:** write a verified feature inventory and phased engineering plan. Do not resurrect old Phase 0–10 completion claims or declare all phases passed from CI.

### Acceptance principles

The interface must communicate through its behavior and composition rather than explanatory copy. Review aesthetics with actual screenshots **and** functional journeys, not build tests alone. Keep a single source for calories/macros and dated history. Do not claim real provider/native QA without actual evidence. Respect the selected visual theme and adapt it to platform and accessibility needs.

## Start here in the next session

> We are starting fresh discussions for the full FitMacros product/UX redesign. Read this README as the only active brief. We reject all previous Experience Lab UI/code and do **not** want implementation yet. Help map the full public website and authenticated app, propose a coherent modern interaction/layout system grounded in the user-provided Foodnoms references, then review realistic iPhone 17 and desktop designs **one screen at a time**. Keep explanations short, be critical, retain all valuable FitMacros functionality, and wait for my approval before implementing anything.
