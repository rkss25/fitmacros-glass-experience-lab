'use strict';

// Keep the Expo/RN bundle phase safe when the project checkout path contains spaces.
// In particular, never execute a command-substitution result as unquoted shell words.
const ASSIGNMENT = 'REACT_NATIVE_XCODE_SCRIPT="$("$NODE_BINARY" --print "require(\'path\').dirname(require.resolve(\'react-native/package.json\')) + \'/scripts/react-native-xcode.sh\'")"';
const INVOCATION = '"$REACT_NATIVE_XCODE_SCRIPT"';

function normalizeBundleScript(script) {
  if (typeof script !== 'string') throw new TypeError('Xcode build script must be text');
  if (!script.includes('react-native-xcode.sh')) return script;
  const lines = script.split('\n');
  const hasAssignment = lines.some(line => /^\s*REACT_NATIVE_XCODE_SCRIPT=/.test(line));
  if (!hasAssignment) {
    const index = lines.findIndex(line => !/^\s*#/.test(line) && line.includes('react-native-xcode.sh'));
    if (index < 0) throw new Error('Unable to locate React Native Xcode bundle command');
    lines.splice(index, 1, ASSIGNMENT, INVOCATION);
  } else {
    for (let index = 0; index < lines.length; index++) {
      const line = lines[index].trim();
      if (/^(?:bash\s+)?(?:\$REACT_NATIVE_XCODE_SCRIPT|\$\{REACT_NATIVE_XCODE_SCRIPT\})$/.test(line)) {
        lines[index] = INVOCATION;
      }
    }
  }
  const result = lines.join('\n');
  assertSafeBundleScript(result);
  return result;
}

function assertSafeBundleScript(script) {
  const lines = script.split('\n');
  if (!lines.some(line => /^\s*REACT_NATIVE_XCODE_SCRIPT=/.test(line))) {
    throw new Error('React Native bundle script path assignment is missing');
  }
  const calls = lines.filter(line => line.includes('REACT_NATIVE_XCODE_SCRIPT') &&
    !/^\s*REACT_NATIVE_XCODE_SCRIPT=/.test(line) && !/^\s*#/.test(line));
  if (calls.length !== 1 || calls[0].trim() !== INVOCATION) {
    throw new Error('React Native bundle script invocation is not quoted exactly once');
  }
}

module.exports = {normalizeBundleScript, assertSafeBundleScript};
