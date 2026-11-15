const { withXcodeProject, IOSConfig } = require('expo/config-plugins');

// Keep native build corrections reproducible without changing app behavior or signing teams.
module.exports = function withIosBuildFixes(config) {
  return withXcodeProject(config, (mod) => {
    const project = mod.modResults;
    for (const entry of Object.values(project.pbxXCBuildConfigurationSection())) {
      if (entry.buildSettings) entry.buildSettings.ENABLE_USER_SCRIPT_SANDBOXING = 'NO';
    }
    const phases = project.hash.project.objects.PBXShellScriptBuildPhase;
    for (const phase of Object.values(phases)) {
      if (!phase.shellScript) continue;
      let script = JSON.parse(phase.shellScript);
      if (script.includes('react-native-xcode.sh') && !script.includes('REACT_NATIVE_XCODE_SCRIPT=')) {
        // SDK 57's template invokes a command substitution without quoting its result.
        script = script.replace(/^.*react-native-xcode\.sh.*$/m,
          'REACT_NATIVE_XCODE_SCRIPT="$("$NODE_BINARY" --print "require(\'path\').dirname(require.resolve(\'react-native/package.json\')) + \'/scripts/react-native-xcode.sh\'")"\n"$REACT_NATIVE_XCODE_SCRIPT"');
      }
      if (script.includes('expo-configure-project.sh')) {
        script = '/bin/bash "${PODS_ROOT}/Target Support Files/Pods-fitmacrosLab/expo-configure-project.sh"\n';
      }
      phase.shellScript = JSON.stringify(script);
    }
    for (const [id, target] of IOSConfig.Target.getNativeTargets(project)) {
      if (!IOSConfig.Target.isTargetOfType(target, IOSConfig.Target.TargetType.APPLICATION)) continue;
      const name = '[fitmacros] Sign embedded frameworks';
      let ref = target.buildPhases.find((item) => item.comment === name);
      if (!ref) {
        const added = project.addBuildPhase([], 'PBXShellScriptBuildPhase', name, id, {
          shellPath: '/bin/bash',
          shellScript: '/bin/bash "${PROJECT_DIR}/../scripts/sign-ios-frameworks.sh"',
        });
        ref = target.buildPhases.find((item) => item.value === added.uuid);
      }
      // Always run after CocoaPods embeds its prebuilt React/Hermes/Expo frameworks.
      target.buildPhases = target.buildPhases.filter((item) => item !== ref).concat(ref);
      phases[ref.value].alwaysOutOfDate = 1;
    }
    return mod;
  });
};
