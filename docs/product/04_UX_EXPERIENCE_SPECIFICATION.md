# 04 — UI/UX Experience Specification
Status: Authoritative target direction for the Experience Lab · 2026-10-18.
Related: 03_PRODUCT_REQUIREMENTS.md, 02_FEATURE_INVENTORY.md, 05_TECHNICAL_ARCHITECTURE.md and 06_IMPLEMENTATION_MASTER_PLAN.md.

## 1. Principle and references
**Minimal in layout. Rich in purposeful color. Fluid in motion. Premium in execution.**
The user accepted the high-fidelity five-step AI logging design study (Quick Log, Capture, AI Analyzing, Review & Edit, Logged) as a convincing direction; this is **not** pixel-locked source artwork nor production-proof behavior. Refine it through full product implementation. Real design behavior research should use verified primary references (Apple HIG, Material guidance, SakaniUI, liquidglass.dev), observing their actual interaction quality rather than blindly cloning them.

- The public website is its own conversion-and-information experience, allowing warm illustrations and colorful food photography; translucency/glass is optional.
- The authenticated app is calm and readable with **color reserved for brand, data, actions and meaningful status**. UI background is not required to be dark or uniformly glassy.
- Glass material treatment is concentrated in bottom navigation, floating actions, overlays and a few context surfaces. Never reduce saturation/contrast of information-heavy charts merely to make everything translucent.
- The same overall mobile screen composition, naming, sections, icon vocabulary and key actions should be recognizable across mobile browser, installed PWA, native iOS and native Android. Platform differences primarily concern safe areas, gestures, keyboard, system dialogs, haptics and motion nuances.
- Desktop is functionally equivalent but may use sidebar, panels, hover/focus affordances and more information density. Tablet should use intermediate behavior, not an awkward blown-up phone.
- App shells cannot simply be native WebViews masquerading as a true native experience.

## 2. Visual language and design tokens
### Surfaces
- Background: mostly solid neutral, subtle brand accents where composition benefits; no blanket heavy gradients.
- Primary cards: clean, well-spaced, subtle elevation, consistent borders/radii. Information is on solid or nearly opaque surfaces for contrast.
- Navigation/overlay: selective blur/translucency with defined fallback when backdrop-filter unsupported, high-contrast mode, reduced transparency or constrained GPU.
- Food imagery: quality, appropriately licensed photography for real sample content; actual user uploads shown exactly as captured; no stock result passed off as an AI-recognized user photo.
- Iconography: coherent stroke weight and size; essential meaning also appears as label/tooltips.
- Clear type scale and numeric alignment for metric data; all important value/unit relationships visually readable.
### Color roles
- Neutrals: background, raised/elevated surfaces, borders, primary/secondary text and disabled states.
- Brand action: one distinctive accent system with high-contrast active, hover, pressed and focus variants. No requirement to make all headings/icons accent-colored.
- Semantic nutrition: Calories, Protein, Carbs, Fats use distinct and harmonized hue families; Eaten/Burned share relevant calorie semantics where appropriate but are differentiated by label/icon/marks.
- Other semantic: positive, warning, destructive, guidance, selection and chart comparison/target.
- Charts keep labels and non-color distinctions (dash/shape/pattern) for color-vision variance. Trend lines and rings must be expressive, not grayscale by default.
- Light and dark have separately curated values; no naive CSS invert. Default appearance follows OS System. Every swatch is contrast-tested on its intended surface.
- Token sample in \`packages/design/tokens.css\` is provisional; **not a locked production color selection**. Final token set approved only after browser screenshot review.

### Theming acceptance
Change to Light/Dark/System from Settings; the entire product, dialogs, forms, visuals and charts switch, preserving user input and current route. System responds to OS scheme changes. On PWA/native, status bar, native control text, safe area and splash colors are aligned as supported. Manual selection overrides OS until changed.

## 3. Motion specification and interaction quality
Motion should improve spatial understanding. No perpetual animation for decorative effect, and no arbitrary spinning icons.
| Interaction | Expected behavior | Accessibility/performance |
| --- | --- | --- |
| Bottom navigation | Indicator glides to selected destination, icon/label responds in a small confident pop/return, correct screen transition | Stable baseline geometry; reduced-motion immediate selection |
| Press and release | Slight centered scale-up then natural settle; composite icon + label animate together | Never animate to a smaller-than-resting destructive 'shrink'; don't impede rapid tapping |
| Modal/bottom sheet | Clear origin, gentle elevation/spring, constrained maximum height, natural keyboard avoidance | Escape/back/outside rules, focus trap/return on web, accessibility announced |
| Expanding details | Content reveals height/opacity smoothly, no jumps or hidden scrolling bugs | Prevent content clipping; reduced-motion variant |
| Nutrition changes | Numbers, progress arcs/bars and chart series update coherently from shared state | Motion paced, readable, no fake GPU-heavy shaders |
| Date navigation | Directional, smooth but fast day shift; selected date always visible | Historical edit follows correct selected date |
| AI analysis demo | Transparent states: checking → simulated result, with cancel, failure and retry | Does not imply remote provider success or make users watch needless delays |
| Success | Brief subtle confirmation plus actual navigation/retry options | Can read status with screen reader; no confetti requirement |
| Theme switch | Optional gentle color transition when safe | No flash, no forced animation if reduced motion |

Provisional motion tokens (tune against hardware): press 100–180ms, standard transitions 180–320ms, spring settles measured rather than a fixed time; avoid route transitions exceeding perceived responsive thresholds. Compositor-friendly transforms/opacity where possible. Expensive blur is disabled/reduced on constrained devices and tested at normal refresh rates. Every animation must be cancelable/interruptible and rapid-tap safe.

## 4. Public website layout and interactions
- Hero: compelling typography, clear product message, original food-oriented imagery, direct Get Started and learn-more CTAs; avoid fabricated trust stats.
- Navigation: meaningful routes, sticky/sensible on desktop, compact responsive mobile menu; proper active states.
- Feature exploration: engaging illustrations, working lightweight demos of logging, guidance, trends and simulator; demo data clearly labeled.
- Pricing: genuine product tiers/benefits, no arbitrary live rates without validated source. CTA leads to simulated auth/plan review, not mock charging claims.
- Methodology/Articles: readable editorial typography, topic/index filtering, articles with real unique routes, related content, references, responsibly labeled claims.
- Support and legal: full routes, readable mobile typography, contact/feedback validation (local simulated submission), privacy/terms, FAQs, troubleshooting, status, roadmap/careers/about.
- Search engine and accessibility: route metadata, crawlable content, good media alternate text; no inaccessible motion-only information.
- Public layout may be significantly different from app navigation while keeping logo, typography personality, accent and overall brand coherence.

## 5. Authentication/onboarding
- Auth entry has human, welcoming composition, clear provider/Email Link choices and realistic loading/retry/expired-link behavior. Native Apple option only where available. Mock mode conspicuously indicated.
- Demo auth should not require real email dispatch or Firebase. Provide "Continue with Demo Account" for frictionless review, with optional simulated methods to test.
- Onboarding is a coherent linear journey with back/edit/resume, validated fields, progress context, recommended targets and review. Do not create a merely decorative carousel.
- New-user account begins honestly empty or seeded by selectable persona. Returning seeded account contains coherent sample history and goals.

## 6. Authenticated responsive navigation map
### Mobile browser / installed PWA / native iOS & Android
Primary navigation: **Today | Food | + | Insights | More**.
- Today: day navigator atop daily hero, nutrition data, meals, weight and contextual adjustment.
- Food: Quick Log search/browse plus obvious four AI methods and visible Manage/Auto-Log/Create Food entry points. This avoids hiding functions in arbitrary tabs.
- Center +: opens a compact, beautiful Add launcher for four methods, quick saved-food log, weight check-in; create food available under Food with straightforward path.
- Insights: timeframe, trends, consistency/adherence, day breakdown and contextual Simulator route.
- More: Profile, Goals, Simulator, Adjustment, Auto-Log, Manage Meals, Subscription/Premium, Notifications, Appearance, Help/Legal and review tools where authorized.
Dedicated full screens for **Simulator, Adjustment, Auto-Log and Manage Meals**. Back navigation preserves context. No independent primary History tab; a selected old date is still first-class in Today and Insights.

### Desktop browser
Main sidebar includes primary routes and high-frequency secondary destinations (Simulator, Auto-Log, Manage Meals, Adjustment), global search, contextual profile and theme controls; content adapts to available width. Avoid overly dense multi-column screens or web-only workflows absent on phone.

### Tablet
Use two-column master/detail and responsive panels when useful; touch targets remain comfortable and important actions not pushed to inaccessible corners.

## 7. Canonical feature compositions
### Today
Selected date chip with previous/next and calendar. Hero prioritizes energy/goal balance and clearly distinguished macro data; include weight subview/check-in, daily meal list by Breakfast/Lunch/Dinner/Snack, guidance, Add and Adjust controls. Historic days visibly carry their date rather than saying "Today". Action changes propagate to Insights and weight reporting. Empty, over-target, partial and zero-day states specifically designed.

### Food & Manage Meals
Food search with recent/favorite/system/saved filters. Clear information architecture:
- Quick Log existing food → compact quantity/category/date composer.
- Create Food → one base-serving editor, save without recording consumption.
- Manage Meals → browse/edit/enable/favorite/delete saved definitions, composite meals, premium states. No duplicated Create Form implementation.
- Auto-Log dedicated schedule manager → independently editable timed/day/quantity/category occurrences.
Food thumbnails can be real photos, allowed assets or consistent fallback illustrations; never invented user capture.

### Four assisted captures
Each method has an intentional capture surface:
1. Photo: camera framing, photo library, preview, retake and permission fallback.
2. Barcode: scanner focus, manual entry, identification source and fallback.
3. Voice: distinctive recorder UI, waveform/feedback, editable transcript, retry.
4. Text: contemporary spacious prompt composer with examples and result correction.
These are equally discoverable. All transition to the same **Review & Edit** experience.

### Shared AI Review & Edit
- Hero image region displays actual attached photo when present or beautiful, method-specific branded artwork otherwise. Take photo / Upload always available on all methods; replace/remove without losing edited fields.
- Food title, AI source, description, details and editable ingredients, confidence/uncertainty not overstated.
- Four colorful, accessible nutrition metrics based on one base serving; summary tap opens full nutrition editor.
- Immediately available serving multiplier, category, day/time; maintain distinction between base serving vs consumed quantity.
- Multi-food inputs yield repeatable food cards with individually editable nutrition and one combined log confirmation.
- "Edit Details" opens a substantial, polished sheet/full-screen editor with validation; user can fix every field without an AI call.
- "Refine with AI" displays before/after proposal, preserves user changes unless explicitly accepted. Photo attachment alone doesn't alter nutrition.
- "Save to Food Library" is optional and independent from Confirm & Log; save-only action available. Draft persistence across modal dismissal.
- Keyboard avoidance, capture permissions, low-light/photo-loading, error, offline and mock-provider states tested.
- On confirm: transaction update to dated log ledger, subtle feedback, "View in [date]" and "Log Another" paths.

### Adjustment
Date navigation, selected day totals, per-entry add/edit/remove, and **separately represented production-supported daily adjustment deltas/overrides**. The user must understand whether changing a meal or adjusting overall daily totals. Reversible demo transactions with clear confirmation; all views update.

### Insights
Colorful metric-specific charts with shared date selectors, readable axis/unit formatting, target vs actual, tooltips with touch adaptation, daily drilldown, weight check-in progress, scores/adherence/consistency, coaching/guidance and link to dedicated Simulator. Differentiate source-derived numeric aggregates from canned coaching fixture messages.

### Simulator
Dedicated premium-planner experience. Prominent outlook, editable scenario composer (goal/timeframe, nutrition/activity, advanced assumptions), projected weight chart, summary, influences, expanded guide and PDF export. Scenario changes never mutate real profile/targets. Exported A4 document uses the **same current scenario and projection output**, with Guide expanded, adapted for print.

### More / supporting
Profile, theme/accent, subscription mock, notifications/reminders, cookies/privacy, support/FAQ, troubleshooting, contact/feedback, legal, account deletion simulation, and discoverable Admin/Wiki demo only in authorized review mode. All routes own complete content.

## 8. Responsive acceptance matrix
| Context | Navigation | Layout | Input / system |
| --- | --- | --- | --- |
| Desktop >= wide breakpoint | Sidebar/top actions | Content grid + coherent cards | Mouse hover + keyboard, focus and shortcuts where appropriate |
| Tablet / narrow desktop | Collapsible sidebar or bottom adaptive | Adaptive split / single col | Touch & keyboard |
| iPhone Safari | Consistent mobile bottom nav | Single column, sheets | Camera permission/mock, safe area, dynamic keyboard |
| Android Chrome | Same mobile structure | Single column, sheets | Android back, keyboard, safe area |
| Installed PWA | Same recognizable mobile UI | Standalone-safe | Status bar/splash, offline/update and app lifecycle |
| iOS native | Same visual composition | Native safe area | Platform-native dialogs, smooth gestures, haptics where suitable |
| Android native | Same visual composition | Native safe area | Predictive/back conventions, keyboard, native modal affordance |

Breakpoints are determined after content testing; device/user-agent sniffing is not the only mechanism. Support both pointer and touch on tablets. Functional parity is mandatory, not identical CSS pixels.

## 9. Visual quality acceptance
Review at least public/home, auth, Today, Food, all four capture paths, AI Review, Auto-Log, Adjustment, Insights, Simulator and More in light/dark; both phone and desktop plus a tablet sample. Evaluate hierarchy, original identity, data legibility, motion feel and app consistency against the approved direction. Independent UX QA records screenshots, interactions and specific shortcomings. A generated mockup alone is **not** production visual sign-off.
