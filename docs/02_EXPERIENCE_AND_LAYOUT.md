# Experience and adaptive layout contract
## Visual system
Neutral near-white/soft gray surfaces in light mode; near-black/charcoal in dark mode. Selective accent color on actions and semantic nutrition categories. Do not tint the whole app blue or green. No emoji placeholders as the final visual system. Avoid card soup, repetitive headings, decorative gradients and gratuitous progress rings. Use typographic hierarchy, grouping, separators and whitespace. Glass/translucency is reserved for floating navigation, sheets and context menus, with legible fallbacks.

Design an original icon language: a distinctive small calorie/flame symbol; **C** for carbs, **P** for protein and **F** for fat with accessible semantic colors and text values; other nutrients have coherent non-color labels. These icons are compact, not large decorative dashboard emblems. Preserve contrast, touch targets, focus states and reduced-motion behavior.

## Mobile information architecture
Three primary destinations: Food Log, Insights, Library. One prominent add action. Do not duplicate these as a second tab set. Secondary tools live behind appropriate contextual or More navigation. Today header/date control remains visible and meaningful. Empty and populated states are equally polished.

## Logging composition
A single compact Search or Ask field is the primary entry point. The same surface exposes microphone and scan. Scanner switches between barcode and meal photo; Quick Entry provides manual nutrition values and nutrition-label scan. Avoid a separate explanation screen for each capability. Review shows food/recipe name, serving amount/unit, calories/macros, expandable ingredient and full Nutrition Facts, and a clear Continue/Log action. Preserve back/cancel/draft.

Use full-height or adaptive sheets for complex workflows; popovers for tiny choices; native-feeling transitions without deep confusing modal stacks. Sheet dismissal must not discard work silently.

## Insights composition
User controls widget selection/order. Default balanced two-column phone layout where legible, with larger spans for rich charts. Every widget displays a real seven-day metric snapshot and opens metric detail. No filler cards or fixed dashboard clutter. Detailed views switch week/month/year; longer-range gating only after entitlement policy is approved.

## Desktop/tablet
Do not stretch mobile cards to fill desktop. Use restrained content max widths, wider diary with contextual summary/quick logging panel, usable search width and balanced columns. Insights uses responsive metric grid with suitable chart sizes. Modal/sheet behavior adapts to keyboard and large displays. Native and PWA safe areas, scroll and navigation patterns are separately validated.

## Modal and density standards
Sheet after sheet is fine if each sheet has one clear purpose, predictable back/dismiss behavior and retained drafts. No verbose feature introductions or AI explanation panels. Avoid nesting inaccessible dialogs or leaving a new sheet behind an active focus trap. The competitor screenshots show interaction *patterns*, not design assets to copy. The earlier generated mockup was described as clean, but its exact layout and color are **not** pixel-locked.

## Visual approval gate
Before code-heavy implementation, produce coherent populated/empty mockups for Food Log, Add Food/Review, Insights, Library, Nutrition Facts and both themes at phone and desktop sizes. User visual approval is a separate quality gate from automated build success. The user requested all phases be completed, so do not indefinitely stall implementation awaiting approval of every individual screen; establish a coherent design checkpoint, finish all authorized phases and seek acceptance for the finished experience.
