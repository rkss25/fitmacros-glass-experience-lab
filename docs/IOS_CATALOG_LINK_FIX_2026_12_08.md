# Catalog iPhone link fix — 8 December 2026

Base: 5437db104ba19f97e262dd7e44bc7e706db8682c. User requested repair of installer failures while preserving UI/motion and Filipino catalog changes.

## Cause and decision

Both installer logs (fitmacros-install.S2jSbd and fitmacros-install.V2qlXV) fail at final linking: `ld: framework 'Compression' not found`. The canonical FitmacrosCatalog podspec incorrectly declares Compression as a framework. The installed iPhoneOS27.2 SDK supplies usr/lib/libcompression.tbd; its Compression modulemap explicitly links compression. Retain the Swift import and CryptoKit framework; declare `s.libraries = 'compression'`. CocoaPods propagates this to the app; no consumer migration or new dependency.

## Executed evidence

- npm run ios:prepare: exit 0. Regenerated app Release xcconfig links compression as a library without the invalid framework.
- pod ipc spec: corrected framework/library declarations evaluate successfully.
- Same signed device Release command as the installer (existing scheme/destination, deployment target 26.0, iPhoneOS27.2 SDK): exit 0, BUILD SUCCEEDED. Log: /tmp/fitmacros-link-fix-build.log.
- codesign --verify --deep --strict on the built app: exit 0.
- Built app includes main.jsbundle and FitmacrosCatalogResources.bundle/catalog.bin; catalog SHA-256 matches catalog/protected-runtime-lock.json.
- Protected catalog tests: 4/4 pass.
- uxMotionContinuity, uxMotionWiring, libraryVoiceDockGeometry, libraryInlineVoiceSearch and toastMasterContract tests: 19/19 pass.
- git diff --check: pass.

## Handoff and limits

Only the podspec and this evidence record are published. Existing local generated Podfile.lock/project changes are excluded. No runtime Swift, UI/motion, catalog payload, keys, nutrition, package-version or installer changes. Run `bash ~/install-fitmacros.sh`; it fetches main and regenerates Pods.

Device installation, offline launch and native visual/motion acceptance remain open. Full unrelated app tests/typecheck/lint were not run for this linking-only correction. The base SHA preserves the pre-fix source; do not roll back the protected catalog to work around linking.
