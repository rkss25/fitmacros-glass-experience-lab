# fitmacros Lab — signed iOS preview installation

**22 OCT — `TWO_MODAL_TYPES_PLUS_CAMERA` NATIVE QA:** [Modal Contract](MODAL_PRESENTATION_CONTRACT_2026-10-22.md) and [Implementation Plan](MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md). In an authorized real native iOS test, verify interactive frosted FloatingModal motion, anchored flip/outside/down-drag dismissal, bottom-attached FixedModal ~90% full-width X and solid green white Check/dirty handling, and true FullscreenCamera. Verify VoiceOver, Reduce Motion/Transparency, safe areas and keyboard. Web/Vercel never proves native glass. No native build or Workflow B authorization in this docs-only revision.

**NATIVE GATE & MOTION CONTRACT (22 Oct 2026):** [Native iOS First Material/Motion](NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md) is authoritative. This build guide describes one way to obtain evidence and is not authorization to switch Workflow A to B. Signed iOS install/simulator must actually demonstrate genuine system liquid glass, interactive button response, possible native material transitions/grouping, reduced transparency/motion settings and no additional custom shadows. An iPhone Safari page or green Vercel build cannot verify any of these. Bottom separate blur-fade removal and top-fade recalibration remain PENDING app corrections.

This is a separate **Lab app**, bundle ID `app.fitmacros.lab`. It must never replace or deploy the production `fitmacros-prod` app.

## Included native build configuration

- Expo SDK 57, Expo Router, React Native, `expo-glass-effect` native `GlassView`.
- `eas.json` preview profile: `distribution=internal`, `ios.simulator=false`, standalone preview (no dev server).
- Native Liquid Glass via `GlassView` on iOS 26+; the code has a regular-view fallback elsewhere.
- Web CSS progressive blur is distinct from native iOS glass. Safari tests **do not** validate iOS rendering.
- App uses a Lab-only bundle identifier, demo data and no production Firebase/backend changes.

## Device setup & build — authenticated workflow on Mac

The GitHub-only Workflow A executor cannot access the user's Apple Developer signing credentials or run Expo EAS in the user's authenticated session. **No signed .ipa or install URL is produced by committing these files.**

In a checkout of `rkss25/fitmacros-glass-experience-lab` on `main`:

```bash
git pull --ff-only origin main
npm install --no-audit --no-fund
npm run typecheck
npm run lint
npm run test:app
npx expo install --check
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest device:create
npx eas-cli@latest build --platform ios --profile preview
```

1. `eas init` may add the generated `extra.eas.projectId` to `app.json`; this must be kept for future builds and committed only to the Lab repository. Never guess the project ID.
2. `eas device:create` registers the **actual iPhone** before signing. The Apple Developer account must authorize the ad hoc provisioning profile. An iPhone that is not included in the profile will not install the `.ipa`.
3. After the successful EAS build, open the actual EAS-provided internal-distribution install URL on that registered iPhone. Do not use the Vercel URL to install a native binary.
4. First-run QA: **actual iOS 26+ GlassView and supported GlassContainer merging/interaction**, press and native material motion, modal animations/system popups as available, Reduce Motion/Reduce Transparency/Increase Contrast, camera and picker permissions, weekly swipe and diary totals, delete confirmation, charts and period control, bottom-nav glide **without separate bottom blur overlay**, gradual strong top fade, safe areas, status bar, dynamic font scaling, VoiceOver, orientation and background/foreground behavior.
5. Run actual simulator/parser/native/runtime testing and store evidence before describing **iOS verified**. An EAS build marked successful still requires iPhone QA.

## Known gates

- App source, web build and rendered Chromium tests: independently tracked by GitHub Actions.
- EAS project initialization: **NOT VERIFIED** until logged in and linked.
- Apple Developer provisioning and iPhone UDID: **NOT VERIFIED**.
- Signed .ipa and installation URL: **NOT CREATED** in this GitHub-only environment.
- Native iOS Liquid Glass/UI functionality: **NOT TESTED**.
- User approval: **PENDING**.

Official reference: https://docs.expo.dev/build/internal-distribution/

## Android standalone native installation candidate — 22 October 2026

The EAS `preview` profile requests `buildType: apk` on Android. The `Lab standalone Android APK` GitHub Action compiles a standalone Android release APK from its precise main commit with Expo prebuild and Gradle, then checks the APK signature before uploading it to that run's artifacts. This is for private Lab evaluation ONLY, not store signing or production release. **Only a SUCCESS action with an actual downloadable artifact is an APK delivery.**

On Android: download and extract the matching-commit `fitmacros-lab-android-apk` Actions artifact; open its APK using Files, allow the file manager to install apps if requested, then install and run fitmacros Lab. Alternatively use `adb install -r path/to/app.apk` on a developer-authorized Android device.

For signed iOS internal distribution: ensure Expo EAS project linkage using your authenticated account (`npx eas-cli@latest login`; `npx eas-cli@latest init`), register the actual iPhone (`npx eas-cli@latest device:create`), and build (`npx eas-cli@latest build --platform ios --profile preview`). This requires valid Apple Developer credentials/provisioning. Use only the actual EAS-provided install URL after a successful signed build. Do not assume EAS initiation or signing has occurred. Check native iOS glass and Android fallback only on installed devices; browser builds cannot validate them.
