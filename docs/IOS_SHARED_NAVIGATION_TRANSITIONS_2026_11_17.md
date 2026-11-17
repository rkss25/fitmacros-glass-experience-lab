# Shared native screen transitions — 17 November 2026

**Repository:** rkss25/fitmacros-glass-experience-lab  
**Pinned base:** c48ea7e6ab696f792d0712fad3f6f83f2958ad53  
**Scope:** Native iOS route transition ownership, background continuity, tab-bar chrome and Log Food first-frame initialization.

## Root-cause candidates found in source

The root Stack used animation:none on iOS while 16 secondary routes separately specified transitions.detailPage. The native Search-role Plus is a tab, not a Stack push; selecting it also hid the tab bar using a separate animation. The logging draft reset in a passive React effect could produce a second frame after activation. The navigator had no Expo Router ThemeProvider to align scene backgrounds in light/dark modes. These are source-verified inconsistencies, but **not proven physical-device causes**.

Expo Router explicitly documents ThemeProvider for native tab/stack white flashes and dark Liquid Glass flicker, and disableHiddenAnimation for immediate tab chrome changes. Documentation: https://docs.expo.dev/router/advanced/native-tabs/ and https://docs.expo.dev/router/advanced/stack-toolbar/.

## One canonical owner per semantic transition role

| Role | Owner | Consumers and behavior |
| --- | --- | --- |
| Navigation theme and scene background | app/_layout.tsx, navigationCanvasColor in src/ui/tokens.ts | Same appearance-derived color for the root Stack and Expo Router navigator, including light/dark transitions |
| Detail push/pop | transitions.detailPage in src/ui/interactionMotion.ts | All secondary Stack.Screen routes inherit the existing 290ms native simple_push preset; no screen-local copies |
| Main tab navigator | transitions.tabRoot in src/ui/interactionMotion.ts, app/(main)/_layout.ios.tsx | Logs, Insights, Library and SF Plus follow Apple-owned native tab behavior, not a fabricated Stack animation |
| Full-screen food search | src/ui/LogFoodScreen.tsx, src/ui/LoggingModal.tsx | The /log system Search tab and /log-entry pushed task share screen, logging state and inputs; tab bar conceals without additional animation; log-entry retains gesture-disabled exception |
| Fixed / floating / contextual modal | Existing ModalPresentation and native menu adapters | Keep their distinct system presentations, without layering a global page push/fade over the modal |

**Design requirement:** Shared transitions are identical across consumers of the same **semantic role**, not literally identical motion for tabs, pushed pages, sheets and pop-up menus. No screen-local fade, white placeholder, extra invisible overlay, cloned navigator, artificial timer, gesture duplication or loss of native Liquid Glass response.

## Bounded source changes

1. Root Stack inherits transitions.detailPage, while the main tab root uses transitions.tabRoot. All 16 explicit repeated per-secondary-screen presets are removed. No route is deleted.
2. Root ThemeProvider uses a memoized current theme and the same navigationCanvasColor as the Stack contentStyle. Navigation theme changes with existing appearance preference, including system mode.
3. NativeTabs uses disableHiddenAnimation but preserves hidden={taskPresented||fullScreenFoodSearch}, system Search-role Plus and three main content tabs.
4. Search-role tab resets the existing LoggingProvider draft in a layout effect rather than a passive effect before the first visible frame.
5. Existing Library transition contract is updated; a focused sharedNativeTransitionContract enforces root ownership, theme, native Plus path, and absence of per-screen animation overrides.

**Preserved:** Food logging/Ask/manual/photo/barcode/voice/save behavior, Simulator, Library, Settings, header and list components, current FixedModal and FloatingModal semantics, Apple-native tab art and motion, Pods, dependencies, platform scope and deployment workflow.

## Validation and acceptance

| Gate | Status |
| --- | --- |
| Source audit, pinned GitHub main, owner map | REVIEWED |
| Candidate source/contract comparison | SOURCE CHECK ONLY |
| npm ci, agents:verify, ios:doctor, test:app, TypeScript, lint, full validate | NOT EXECUTED |
| Native Xcode/Pods build, install and simulator runs | NOT EXECUTED |
| iPhone tab switches, detail push/pop, Plus first frame/held state, background continuity in light/dark | PENDING |
| iPhone tab bar hide/show, repeated Plus open/close, date/Library/Settings/Simulator routes, quick input focus | PENDING |
| Keyboard, VoiceOver, Reduce Motion, Reduce Transparency, dismiss/discard/save | PENDING |

**Device QA criteria:** No transient white/black/incorrect-color frame; no content jump or stale Log Food draft; no loss of native Glass interaction; no double response to tap/hold; no alternate screen transition when navigating to equivalent destinations. If flicker remains, record a slow-motion device capture and trace the canonical native owner before making further changes. Commit/source checks do not imply native or user acceptance.
