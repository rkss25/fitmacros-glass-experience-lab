# fitmacros Glass Experience Lab

**Active target: native iOS only, with Apple's standard controls and system behavior** — React Native / Expo SDK 58 with real SwiftUI/UIKit Liquid Glass controls. Web/PWA/Android fallback and Vercel preview development are paused/disabled. Prior browser URLs are historical builds and are not evidence of the current app.

## Native iOS development

Use the existing iOS project, signing and native iOS build fixes. Do not run `expo prebuild --clean` or overwrite the existing native folder.

```sh
npm install
npm test
npm run typecheck
npm run lint
npm run ios:bundle
npm run ios:prepare
npm run ios:bundle-script:verify
```

## Mac iPhone-install blocker: native bundle phase and Apple signing

An earlier real-device build log showed **two separate failures**: Xcode rejected the
Apple account or could not find a development provisioning profile for
`app.fitmacros.lab`; after another attempt progressed through compiling/linking,
the React Native bundle phase failed at an unquoted executable path inside
`Micro SaaS`. The source plugin now normalizes both older inline commands
and newer prebuild scripts with an unsafe `$REACT_NATIVE_XCODE_SCRIPT`
invocation. `ios:prepare` runs a verification check after applying native
mods. `npm test` includes a regression reproducing the failure under a
directory containing spaces. This protects *source generation*, not signing.

Do **not** run `expo prebuild --clean`: `ios/` is a tracked project containing
native module and signing/build changes. If Expo says “Created native directory,”
verify that you are working in the current Git checkout and that the native
files are present before proceeding. There is no tracked npm lockfile: use
`npm install`, not `npm ci`, until a real reproducible lock is created and
verified.

If Xcode reports an Apple account login or provisioning error, open
`ios/fitmacrosLab.xcworkspace` in Xcode. Under **Xcode → Settings → Accounts**,
sign into your Apple ID again. Select the `fitmacrosLab` application target,
open **Signing & Capabilities**, choose your valid development **Team**, and
enable **Automatically manage signing** for bundle identifier
`app.fitmacros.lab`. Connect the unlocked/trusted iPhone with Developer Mode
enabled. Signing certificates and Apple login sessions belong in your local
Xcode keychain/Apple account, never in this repository. These account steps
cannot be completed by a GitHub source commit.

After the account/team is valid and the tracked native project is present,
run the preparation and preflight checks above, then use
`npx expo run:ios --device` on the Mac. A green bundle-script check
does **not** certify iOS compilation, valid signing or installation; record
the complete new Xcode error output if a different failure remains.

Open the existing Xcode workspace and build/run on the intended iOS 27 device with Xcode 27. The iOS JS bundle is not a native Swift/Xcode compile or physical-device acceptance result. `npm run ios:prepare` requires a locally present `ios/` folder and CocoaPods.

The bottom bar is **Logs | Insights | Library** with a genuinely separate native system-prominent Plus. Inside Insights, **Insights | Simulator** uses the existing Apple system segmented component also used by metric detail. The Plus opens a full page. Existing Simulator and 37 nutrient/logging capabilities remain preserved.

The latest user direction retires custom date glass, selected-day styling, manual native spring physics and hardcoded iOS push timings. See [current Apple-default policy and open architecture gates](docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md). Native Shell and complex modal/form owners still require migration and actual Xcode/iPhone verification.

[Current cleanup inventory and issue register](docs/REPOSITORY_CLEANUP_2026-11-14.md) · [Current handoff](docs/HANDOFF.md). Historical cleanup notes are archived and are not active UI requirements.

## AI-assisted engineering

Start with [AGENTS.md](AGENTS.md) and the [development workflow](docs/DEVELOPMENT_WORKFLOWS.md). GitHub is the code source of truth; Superpowers supports planning and verification; Context7 can supply version-matched Expo/React Native documentation; Figma is used only for an accessible, user-approved reference and never to imitate Apple's system Liquid Glass. Actual tool availability and usage must be reported. The eight repository agents and twenty skills remain the canonical local instructions.

## Design and engineering sources

- [Active iOS-only execution contract](docs/IOS_ONLY_NATIVE_LIQUID_GLASS_2026-11-14.md)
- [AGENTS instructions](AGENTS.md)
- [Engineering contract](docs/ACTIVE_ENGINEERING_CONTRACT.md)
- [Shared UI contract](docs/SHARED_UI_EXPERIENCE_CONTRACT.md)
- [Implementation preservation register](docs/IMPLEMENTATION_PRESERVATION_REGISTER.md)
- [Historical native-first shared-experience audit](docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md)
- [Quality gates](docs/QUALITY_GATES.md)
- [Workflow rules](.agents/skills/github-direct-main-delivery/SKILL.md)

**Delivery governance:** **Workflow A is the default** direct-GitHub delivery path; **Workflow B requires explicit user selection** and follows [the connected-local delivery skill](.agents/skills/github-connected-local-delivery/SKILL.md). Neither workflow changes the iOS-only product scope.

**Validation note:** actual Xcode/Swift compile, device interaction, accessibility and visual acceptance must be performed on a real native iOS build. This repository is an isolated Lab, not the production fitmacros application.
