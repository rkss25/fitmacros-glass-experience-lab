> **HISTORICAL / SUPERSEDED PRESENTATION (4 November 2026) — NOT CURRENT IMPLEMENTATION AUTHORITY.** See [current preservation register](IMPLEMENTATION_PRESERVATION_REGISTER.md), [active engineering](ACTIVE_ENGINEERING_CONTRACT.md) and [shared UI contract](SHARED_UI_EXPERIENCE_CONTRACT.md). SDK 57 device-build and dependency guidance is historical. Current package.json uses Expo SDK 58; never execute old iOS commands without source/official SDK and local environment verification. No source rollback, deletion or user visual acceptance is implied.

---

# SDK 57 physical iPhone setup

Scoped local implementation, 26 October 2026. Baseline: `62cc9944aa8be1dd2f56ed9320620b2c778e33b7`.

`app.json` enables the official `expo-build-properties` option `ios.enableSceneSupport`.
Expo stays on SDK 57; its minimum patch is raised to the already installed 57.0.31
because scene support requires at least 57.0.23. Reanimated 4.5.1 and Worklets 0.10.1
are exact direct dependencies matching SDK 57. No animation source was changed.

Sources: [Expo SDK 57 build properties](https://docs.expo.dev/versions/v57.0.0/sdk/build-properties/),
[Expo SDK 57 Reanimated](https://docs.expo.dev/versions/v57.0.0/sdk/reanimated/),
and the installed Expo `bundledNativeModules.json`.

`npm run ios:prepare` backs up existing native source and the Podfile lock to a new
`~/.fitmacros-native-backup-*/ios.tar.gz`, installs pods, then applies only the official
build-properties mods and `plugins/with-ios-build-fixes.cjs`. It does not run prebuild
or replace the native template. Existing team, bundle ID, entitlements, Podfile and
custom native files are retained. Pods/build products are regenerable and excluded
from these repeated source backups. The initial full native snapshot, including Pods,
is `~/.fitmacros-native-backups/20261026-233410/ios-before.tar.gz`.

The local plugin quotes Xcode script paths, disables User Script Sandboxing for the
app project, and puts framework signing after CocoaPods embedding. The signing script
signs and verifies embedded frameworks using Xcode's selected real identity, rejects
unsigned physical-device builds, and skips simulators. It does not change the signing team.
Run preparation again after any standalone `pod install` or native regeneration.
Never use `prebuild --clean` to repair this checkout.

## Mac Terminal

First stop any paused run in Xcode with Product → Stop (Command-period). A paused
older process can keep displaying a white launch screen and block new launches
even after a corrected app installs successfully.

Connect and unlock the iPhone, enable Developer Mode, and trust the Mac. Existing
Xcode signing must remain valid. Use Release for a standalone app with bundled JavaScript;
it does not need Metro or a network connection to launch.

```sh
cd "/Users/rkss25/myFiles/Micro SaaS/fitmacros - React Native/Repos - Main/fitmacros-glass-experience-lab"
npm_config_cache="$HOME/.npm-fitmacros-lab-cache" npm_config_package_lock=false npm install
npm run ios:prepare
xcodebuild -workspace ios/fitmacrosLab.xcworkspace -scheme fitmacrosLab -configuration Release -destination 'id=00008120-000E11A126FB601E' -derivedDataPath /tmp/fitmacros-device-derived -allowProvisioningUpdates build
xcrun devicectl device install app --device 00008120-000E11A126FB601E /tmp/fitmacros-device-derived/Build/Products/Release-iphoneos/fitmacrosLab.app
xcrun devicectl device process launch --device 00008120-000E11A126FB601E --timeout 15 app.fitmacros.lab
```

If remote launch times out, open the installed app from the iPhone Home Screen.
For another phone, obtain its identifier with `xcrun devicectl list devices`.
For development with hot reload, use Debug instead of Release (including the product
path) and keep `npx expo start --lan --clear` running in another terminal. Debug needs
local-network access to Metro; Release is the independent startup check.

## Evidence

- PASS: Expo dependency check; npm tree has one compatible Reanimated/Worklets pair;
  TypeScript; agent/workflow checks; CocoaPods installation; repeated native mods
  produce byte-identical files; simulator signing skip and unsigned-device rejection.
- PASS: Xcode 27.1 Debug and Release builds for the physical iPhone; strict recursive
  codesign verification of both app bundles; both builds installed successfully.
- PASS: iOS export generated a Hermes bundle; Release app contains `main.jsbundle`.
- Debug device result: user reported a white screen; Metro received no device bundle
  request. Remote launch initially acknowledged success, later attempts timed out.
  The standalone Release build was then installed to isolate Metro connectivity.
- White-screen root cause identified in Xcode: the old process PID 30997 was still
  paused at `UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption`.
  Stopping that stale debugging session allowed immediate launch of the corrected
  Release app, confirmed running as PID 31027 from the newly installed app path.
- PASS: user confirmed the interface is visible after stopping the stale debugger.
  The interface's appearance was explicitly not accepted; no UI changes are authorized here.
- One post-launch Release crash report (PID 31027) showed a React Native fatal JS
  exception without its message. A subsequent console-attached launch evaluated the
  bundled JavaScript and rendered; that crash was not reproduced during this check.
  Interaction/stability testing remains pending; do not claim it is resolved.
- Physical-device visual review, animations, background/foreground, deep links and
  camera permissions remain separate tests, not established by configuration checks.
- No Expo SDK upgrade, UI redesign, production writes, hosted CI, or deployment.

The pre-existing `.gitignore`, `expo-env.d.ts`, and native edits were preserved.
The native project was untracked when this work began; source edits remain local.
