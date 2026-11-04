> **HISTORICAL / SUPERSEDED PRESENTATION (4 November 2026) — NOT CURRENT IMPLEMENTATION AUTHORITY.** See [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). This preview guide includes historical SDK 57 native material assumptions. Current Expo SDK 58, one native header capsule, system dates/tabs and approved workflow supersede old setup recipes. No source rollback, deletion or user visual acceptance is implied.

---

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

## Device setup & build — only under explicitly authorized Workflow B

Workflow A remains the normal ChatGPT Direct GitHub development method. Workflow B is selected **only by the user's explicit instruction** to use a real local GitHub-connected checkout; it is never activated automatically. GitHub commits do **not** initiate native builds. The following steps are an optional, user-authorized native-build procedure, not routine Workflow A validation. Do not execute `eas login`, `eas init`, `eas device:create`, or any EAS cloud build command without separate explicit build authorization and suitable credentials. **No signed `.ipa` or install URL is produced by committing these files.**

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

- App source checks and executable web/browser validation: report only tests actually performed in the selected workflow. GitHub Actions are intentionally removed; there is no current hosted browser/source validation or auto-generated evidence.
- EAS project initialization: **NOT VERIFIED** until logged in and linked.
- Apple Developer provisioning and iPhone UDID: **NOT VERIFIED**.
- Signed .ipa and installation URL: **NOT CREATED** in this GitHub-only environment.
- Native iOS Liquid Glass/UI functionality: **NOT TESTED**.
- User approval: **PENDING**.

Official reference: https://docs.expo.dev/build/internal-distribution/

## Android standalone native installation — explicit local/native validation only

The previous `Lab standalone Android APK` GitHub Actions workflow and its `fitmacros-lab-android-apk` downloadable artifacts are **RETIRED and unavailable**. No GitHub commit automatically generates an APK or native test evidence.

When the user explicitly selects Workflow B **and** authorizes a native build, use the real local GitHub-connected checkout and a suitable Android SDK/Gradle toolchain or a separately authorized manual EAS build. The existing `eas.json` `preview` profile specifies `distribution: internal` and `android.buildType: apk`; it is configuration, **not authorization** to initiate EAS or incur cloud-build usage. To build locally, use the applicable Expo native-generation/build process in that authenticated and configured environment, and inspect/signature-check the actual resulting APK before offering it for installation.

On Android, install only an actual verified APK from the authorized build through the device Files installer, or use `adb install -r path/to/app.apk` on a developer-authorized device. Never direct anyone to fetch a new artifact from the retired GitHub Actions workflow.

For signed iOS internal distribution, the existing EAS preview profile, `app.fitmacros.lab` bundle identifier, Apple Developer registration, provisioning requirements and steps above remain applicable **only after separate user authorization**. Preserve Expo project linkage and valid signing credentials, but do not run `eas init`, register devices or request an EAS build automatically.

A successful local Gradle or EAS compilation is **BUILD evidence only**, not installed-device, iOS Liquid Glass, Android fallback, simulator, or user visual approval. Record physical-device/runtime verification separately.
