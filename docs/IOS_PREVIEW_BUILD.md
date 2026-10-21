# fitmacros Lab — signed iOS preview installation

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
4. First-run QA: modal animations, native Liquid Glass and fallback, camera and image picker permissions, weekly swipe and diary totals, delete confirmation, both detailed stacked charts and period pill, navigation highlighter, safe areas, status bar, font scaling, orientation and background/foreground behavior.
5. Run actual simulator/parser/native/runtime testing and store evidence before describing **iOS verified**. An EAS build marked successful still requires iPhone QA.

## Known gates

- App source, web build and rendered Chromium tests: independently tracked by GitHub Actions.
- EAS project initialization: **NOT VERIFIED** until logged in and linked.
- Apple Developer provisioning and iPhone UDID: **NOT VERIFIED**.
- Signed .ipa and installation URL: **NOT CREATED** in this GitHub-only environment.
- Native iOS Liquid Glass/UI functionality: **NOT TESTED**.
- User approval: **PENDING**.

Official reference: https://docs.expo.dev/build/internal-distribution/
