#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {assertSafeBundleScript} = require('./lib/ios-bundle-script.cjs');

function extractBundleScript(project) {
  const identifier = '/* Bundle React Native code and images */ = {';
  const start = project.indexOf(identifier);
  if (start < 0) throw new Error('Xcode project is missing React Native bundle build phase');
  const end = project.indexOf('\n\t\t};', start);
  if (end < 0) throw new Error('Xcode React Native bundle build phase is malformed');
  const section = project.slice(start, end);
  const match = section.match(/\bshellScript = ("(?:\\.|[^"\\])*");/);
  if (!match) throw new Error('Xcode React Native bundle phase is missing its shell script');
  return JSON.parse(match[1]);
}

function verifyProject(file) {
  const script = extractBundleScript(fs.readFileSync(file, 'utf8'));
  assertSafeBundleScript(script);
  return script;
}

if (require.main === module) {
  try {
    const file = path.resolve(__dirname, '..', 'ios/fitmacrosLab.xcodeproj/project.pbxproj');
    verifyProject(file);
    console.log('PASS: React Native Xcode bundle-script invocation is quoted (spaces safe)');
    console.log('NOTE: Apple signing, Xcode compilation and physical iPhone installation are separate checks');
  } catch (error) {
    console.error('FAIL: Unsafe or unavailable Xcode bundle script: ' + error.message);
    console.error('Use the tracked ios/ project and run npm run ios:prepare before building.');
    process.exitCode = 1;
  }
}
module.exports = {extractBundleScript, verifyProject};
