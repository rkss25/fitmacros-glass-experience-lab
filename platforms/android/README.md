# Android native shell gate — not verified

The separate lab uses Capacitor with web assets in `dist/`. On a machine with Android Studio and a configured Android SDK:

1. Add the Capacitor dependencies described in `native-package.json` to the root package manifest, after verifying versions.
2. `npm run build`; `npx cap add android`; `npx cap sync android`; `npx cap open android`.
3. Use distinct lab application ID, review CAMERA/RECORD_AUDIO permissions with runtime rationale, offline bundle path, hardware back and insets.
4. Run emulator and physical-device interaction smoke; verify scanner keyboard behavior, microphone state and Android accessibility.

Android build, installation and runtime evidence remain **pending**. Do not mistake a web build for native completion.
