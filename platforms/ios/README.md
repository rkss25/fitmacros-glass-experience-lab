# iOS native shell gate — not verified

The web app is packaged as a Capacitor project with a distinct lab bundle ID. To generate a native iOS project on a Mac:

1. Install Xcode and Command Line Tools.
2. Copy `native-package.json` to `package-native.json` as reference; install `@capacitor/core`, `@capacitor/cli`, `@capacitor/ios`, `@capacitor/android` in the root package manifest, version pin confirmed for your Xcode version.
3. `npm run build`; `npx cap add ios`; `npx cap sync ios`; `npx cap open ios`.
4. Set the Apple signing team, permissions (camera/microphone), launch storyboards and icons in Xcode. Do not reuse production bundle IDs or live Firebase configuration.
5. Verify WKWebView safe areas, barcode/camera/microphone permission flows, keyboard, sheets, offline bundle, dynamic appearance and VoiceOver on real devices.

Native project generation/build and device tests are **open** in this environment; this folder is instructions, not a falsely certified Xcode project. Native audio/camera mocks remain clearly labeled.
