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
  const backup = fs.mkdtempSync(path.join(os.homedir(), '.fitmacros-native-backup-'));
  // Protect native source, signing configuration and lockfile before running any mods.
  // Pods/build are regenerable; the original full snapshot is kept separately.
  execFileSync('tar', ['-czf', path.join(backup, 'ios.tar.gz'), '--exclude=ios/Pods', '--exclude=ios/build', 'ios'], { cwd: root });
  console.log(`Native source backup: ${backup}/ios.tar.gz`);
  // CocoaPods may rewrite Xcode build phases. Apply our fixes after integration.
  execFileSync('pod', ['install', '--no-repo-update'], { cwd: path.join(root, 'ios'), stdio: 'inherit' });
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
