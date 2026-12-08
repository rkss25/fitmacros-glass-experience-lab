const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { compileModsAsync } = require('expo/config-plugins');
const { withBuildProperties } = require('expo-build-properties');
const withIosBuildFixes = require('../plugins/with-ios-build-fixes.cjs');

async function main() {
  const root = path.resolve(__dirname, '..');
  if (!fs.existsSync(path.join(root, 'ios/Podfile'))) {
    throw new Error('No native project. Generate it with npx expo prebuild --platform ios --no-install, then rerun this command.');
  }
  // The shared iOS calendar must be linked into a fresh native build.
  // Without it, the native-only DateCalendar.ios renders an explicit integration error.
  // Do not silently substitute a React Native calendar.
  if (!fs.existsSync(path.join(root, 'modules/fitmacros-calendar/package.json'))) {
    throw new Error('Local FitmacrosCalendar package manifest missing; Expo cannot discover this module.');
  }
  if (!fs.existsSync(path.join(root, 'modules/fitmacros-camera-selector/package.json'))) {
    throw new Error('Local FitmacrosCameraSelector package manifest missing; native camera tab motion cannot be linked.');
  }
  if (!fs.existsSync(path.join(root, 'modules/fitmacros-catalog/package.json'))) {
    throw new Error('Local FitmacrosCatalog package manifest missing.');
  }
  const resolved = JSON.parse(execFileSync('npx', [
    '--no-install', 'expo-modules-autolinking', 'resolve', '--platform', 'apple', '--json'
  ], { cwd: root, encoding: 'utf8' }));
  if (!resolved.modules?.some((entry) => entry.modules?.some((module) => module.class === 'FitmacrosCalendarModule'))) {
    throw new Error('FitmacrosCalendarModule was not discovered by Expo autolinking. Verify modules/fitmacros-calendar/expo-module.config.json before installing pods.');
  }
  if (!resolved.modules?.some((entry) => entry.modules?.some((module) => module.class === 'FitmacrosCameraSelectorModule'))) {
    throw new Error('FitmacrosCameraSelectorModule was not discovered by Expo autolinking. Verify modules/fitmacros-camera-selector/expo-module.config.json before installing pods.');
  }
  if (!resolved.modules?.some((entry) => entry.modules?.some((module) => module.class === 'FitmacrosCatalogModule'))) {
    throw new Error('FitmacrosCatalogModule was not discovered by Expo autolinking.');
  }
  const backup = fs.mkdtempSync(path.join(os.homedir(), '.fitmacros-native-backup-'));
  // Protect native source, signing configuration and lockfile before running any mods.
  // Pods/build are regenerable; the original full snapshot is kept separately.
  execFileSync('tar', ['-czf', path.join(backup, 'ios.tar.gz'), '--exclude=ios/Pods', '--exclude=ios/build', 'ios'], { cwd: root });
  console.log(`Native source backup: ${backup}/ios.tar.gz`);
  // CocoaPods may rewrite Xcode build phases. Apply our fixes after integration.
  execFileSync('pod', ['install', '--no-repo-update'], { cwd: path.join(root, 'ios'), stdio: 'inherit' });
  // Discovery alone is insufficient: the module must also be installed as a
  // CocoaPod. Otherwise Expo silently omits the SwiftUI calendar from Xcode.
  const podLockPath = path.join(root, 'ios/Podfile.lock');
  const podLock = fs.existsSync(podLockPath) ? fs.readFileSync(podLockPath, 'utf8') : '';
  if (!podLock.includes('  - FitmacrosCalendar (')) {
    throw new Error('CocoaPods did not link FitmacrosCalendar. Verify the local iOS podspec and generated Podfile.lock before opening Xcode.');
  }
  if (!podLock.includes('  - FitmacrosCameraSelector (')) {
    throw new Error('CocoaPods did not link FitmacrosCameraSelector. A JS-only camera tab animation is not an acceptable fallback.');
  }
  if (!podLock.includes('  - ExpoHaptics (')) {
    throw new Error('CocoaPods did not link ExpoHaptics. Install the SDK-matched dependencies before preparing iOS.');
  }
  if (!podLock.includes('  - FitmacrosCatalog (')) {
    throw new Error('CocoaPods did not link FitmacrosCatalog; protected offline catalog cannot open.');
  }
  const app = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8')).expo;
  const options = app.plugins.find((plugin) => Array.isArray(plugin) && plugin[0] === 'expo-build-properties')[1];
  // Apply only the approved build-property and Xcode mods. No template regeneration,
  // no clean prebuild, no unrelated plugins, and no replacement of the Podfile.
  let config = { ...app, _internal: { projectRoot: root } };
  config = withBuildProperties(config, options);
  config = withIosBuildFixes(config);
  await compileModsAsync(config, { projectRoot: root, platforms: ['ios'] });
  console.log('Installed pods and applied scene support and native build fixes. Ready for Xcode.');
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
