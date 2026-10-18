# Cross-platform acceptance and evidence matrix
Every acceptance item needs screenshots and functioning interactions with realistic mock data, not only a successful compilation. No platform has passed on the clean reset branch.

| Surface | Required adaptive behavior | Minimum verification | Current |
| --- | --- | --- | --- |
| Desktop web 1440px+ | Balanced diary/details/summary composition, functional wide Search or Ask, no unused card deserts | Screenshots, tab/keyboard, every add flow, responsive resizing | Not built |
| Narrow desktop/tablet | Navigation and content regrouped intentionally, no overflow, usable sheets | Screenshots 768–1200 px, pointer/touch, modal focus | Not built |
| iPhone browser | Safe areas, floating input, mic/scan, meal switcher, sheets, keyboard and camera lifecycle | Safari test and screenshots, log-to-Insights continuity | Not built |
| Android browser | Same functional model, native back, keyboard/permissions, responsive camera | Chrome device test and screenshots | Not built |
| Installed PWA iOS | Standalone navigation, home-screen icon, offline/update recovery, auth demo session | Actual home-screen install & use | Not built |
| Installed PWA Android | Standalone navigation, service worker/cache/update, back gesture | Actual install and offline recovery | Not built |
| Native iOS | Matching content hierarchy, proper safe areas, native scanner/voice permissions and input focus | Actual Expo/Xcode build and simulator/device test | Not built |
| Native Android | Matching content hierarchy, Back behavior, voice/camera permissions and input focus | Actual Android build and emulator/device test | Not built |

## Core acceptance journeys
- Public website -> mocked auth -> onboarding -> Today -> log via each capture -> edit Nutrition Facts -> change serving -> save recipe or log -> verify Today and Insights.
- Label scan with only some vitamins available: unknown fields blank; partial daily aggregate flags incompleteness.
- Change past day's category/quantity; Today, history/Adjustment and widgets reconcile. Library definition edits do not alter old diary snapshots.
- Two Auto-Log occurrences same food on different times/categories dedupe correctly.
- Weight logged and corrected from Insights Weight widget, not Today.
- Simulator scenario-only changes never change persistent profile; generated report values match chart data.
- Insights micro trends show intake only, no fabricated target judgments. Week/month/year entitlement states clear and truthful.
- One compact logging entry bar; scanner modes correct; camera and microphone permissions/cancel/retry do not lose unsaved corrections.
- Test Light/Dark/System, reduced motion, screen reader labeling, keyboard, touch target size, focus trap and modal escapes without new console noise.

## Evidence labels
Documentation drafted ≠ source implemented ≠ unit tests passed ≠ browser smoke ≠ visual quality approved ≠ PWA installed ≠ native build ≠ provider wired. Each phase handoff must use these exact distinctions.
