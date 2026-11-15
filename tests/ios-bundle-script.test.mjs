import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,chmodSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {normalizeBundleScript,assertSafeBundleScript}=require('../scripts/lib/ios-bundle-script.cjs');
const {extractBundleScript}=require('../scripts/verify-ios-bundle-script.cjs');
const assignment='REACT_NATIVE_XCODE_SCRIPT="$("$NODE_BINARY" --print "require(\'path\').dirname(require.resolve(\'react-native/package.json\')) + \'/scripts/react-native-xcode.sh\'")"';

test('repairs an unquoted Expo prebuild invocation and is idempotent',()=>{
 const before=['export PROJECT_ROOT="$PROJECT_DIR"/..',assignment,'$REACT_NATIVE_XCODE_SCRIPT',''].join('\n');
 const fixed=normalizeBundleScript(before);
 assert.match(fixed,/^"\$REACT_NATIVE_XCODE_SCRIPT"$/m);
 assert.doesNotMatch(fixed,/^\$REACT_NATIVE_XCODE_SCRIPT$/m);
 assert.equal(normalizeBundleScript(fixed),fixed);
 assertSafeBundleScript(fixed);
});

test('repairs legacy inline command without dropping nearby Xcode script content',()=>{
 const legacy=['export PROJECT_ROOT="$PROJECT_DIR"/..',
  '"$NODE_BINARY" --print "require(\'path\').dirname(require.resolve(\'react-native/package.json\')) + \'/scripts/react-native-xcode.sh\'" | bash',
  'echo "done"',''].join('\n');
 const patched=normalizeBundleScript(legacy);
 assert.match(patched,/REACT_NATIVE_XCODE_SCRIPT=/);
 assert.match(patched,/^"\$REACT_NATIVE_XCODE_SCRIPT"$/m);
 assert.match(patched,/echo "done"/);
 assertSafeBundleScript(patched);
});

test('rejects an unquoted Xcode phase instead of allowing another broken build',()=>{
 assert.throws(()=>assertSafeBundleScript([assignment,'$REACT_NATIVE_XCODE_SCRIPT',''].join('\n')),/not quoted/);
});

test('does not alter unrelated Xcode build phases',()=>{
 const script='echo "Copy resources"\n';
 assert.equal(normalizeBundleScript(script),script);
});

test('quoted invocation executes under a real directory containing spaces',()=>{
 const root=mkdtempSync(join(tmpdir(),'fitmacros ios bundle '));
 try {
  const script=join(root,'Micro SaaS','Repos - Main','react-native-xcode.sh');
  mkdirSync(dirname(script),{recursive:true});
  writeFileSync(script,'#!/bin/bash\necho BUILD_SCRIPT_OK\n');
  chmodSync(script,0o755);
  const before=['REACT_NATIVE_XCODE_SCRIPT="'+script+'"','$REACT_NATIVE_XCODE_SCRIPT',''].join('\n');
  assert.throws(()=>execFileSync('/bin/bash',['-c',before],{encoding:'utf8',stdio:['ignore','pipe','pipe']}));
  const after=normalizeBundleScript(before);
  assert.equal(execFileSync('/bin/bash',['-c',after],{encoding:'utf8'}).trim(),'BUILD_SCRIPT_OK');
 } finally {rmSync(root,{recursive:true,force:true});}
});

test('verifier extracts Xcode phase and catches stale unquoted generation',()=>{
 const pbx=(script)=>['\t\t0000 /* Bundle React Native code and images */ = {',
  '\t\t\tname = "Bundle React Native code and images";',
  '\t\t\tshellScript = '+JSON.stringify(script)+';',
  '\t\t};'].join('\n');
 const good=[assignment,'"$REACT_NATIVE_XCODE_SCRIPT"',''].join('\n');
 assert.equal(extractBundleScript(pbx(good)),good);
 assertSafeBundleScript(extractBundleScript(pbx(good)));
 assert.throws(()=>assertSafeBundleScript(extractBundleScript(pbx([assignment,'$REACT_NATIVE_XCODE_SCRIPT',''].join('\n')))),/not quoted/);
});
