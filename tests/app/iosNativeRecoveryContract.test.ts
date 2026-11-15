import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=(path:string)=>readFileSync(path,'utf8');

test('native tab navigation is immediate while all other platforms retain their transitions',()=>{
 const layout=s('app/_layout.tsx');
 assert.match(layout,/animation:Platform.OS==='ios'\?'none':'fade'/);
 assert.match(layout,/options=\{transitions\.detailPage\}/);
 const presets=s('src/ui/interactionMotion.ts');
 assert.match(presets,/detailPage:Platform.OS==='ios'\?/);
 assert.match(presets,/animation:'simple_push' as const,animationDuration:290/);
 assert.match(s('src/ui/Shell.tsx'),/duration:285/);
});
test('four Logs actions share exactly one native glass capsule',()=>{
 const shell=s('src/ui/Shell.tsx');
 const native=s('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(native,/glassEffect\(\{shape:'capsule'/);
 assert.equal((native.match(/glassEffect\(/g)||[]).length,1);
 assert.doesNotMatch(native,/GlassEffectContainer|glassEffectId|buttonStyle\('glass'\)/);
});
test('neutral native iOS glass uses system material without opaque white tint',()=>{
 const glass=s('src/ui/GlassSurface.tsx');
 assert.match(glass,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone.tint:undefined\}/);
 assert.match(glass,/canNativeGlass&&!reduced/);
});
test('all FixedModal platforms cover the header without a concealment flag',()=>{
 const modal=s('src/ui/ModalPresentation.tsx');
 const header=s('src/ui/Shell.tsx');
 assert.match(modal,/maximumSheetHeight=Math.max\(0,usable-modalTop\)/);
 assert.match(modal,/fixedModalTop\(insets.top,Platform.OS==='ios',headerPill\?\.top\)/);
 assert.doesNotMatch(modal,/setFixedModalHeaderHidden/);
 assert.doesNotMatch(header,/fixedModalHeaderHidden/);
});
test('iOS Widget Manager avoids mixed-driver animated row relocation',()=>{
 const manager=s('src/ui/WidgetManager.tsx');
 assert.match(manager,/if\(Platform.OS==='ios'\)return;/);
 assert.doesNotMatch(manager,/LayoutAnimation\.configureNext/);
 assert.match(manager,/transform:Platform.OS==='ios'\?undefined/);
 assert.match(manager,/moveMetric\(old,metric,direction,kind\)/);
});
test('native speech uses the dedicated iOS adapter and correct permission declarations',()=>{
 const log=s('src/ui/LoggingModal.tsx');
 assert.match(log,/if\(nativeIos\)\{/);
 assert.match(log,/void startNativeSpeech\(/);
 const native=s('src/ui/NativeSpeech.ios.ts');
 assert.match(native,/ExpoSpeechRecognitionModule\.requestPermissionsAsync/);
 assert.match(native,/ExpoSpeechRecognitionModule\.addListener\('result'/);
 assert.match(s('ios/fitmacrosLab/Info.plist'),/NSSpeechRecognitionUsageDescription/);
 assert.equal(JSON.parse(s('package.json')).dependencies['expo-speech-recognition'],'58.0.1');
});
test('camera waits for the sheet to detach before presenting iOS fullscreen preview',()=>{
 const log=s('src/ui/LoggingModal.tsx');
 assert.match(log,/cameraPhase==='waiting'/);
 assert.match(log,/onDismissComplete=/);
 assert.match(log,/cameraPhase==='presented'/);
 assert.match(log,/onDismiss=\{cameraDidDismiss\}/);
 const camera=s('src/ui/FullscreenCamera.tsx');
 assert.match(camera,/animationType=\{Platform.OS==='ios'\?'none':'slide'\}/);
 assert.match(camera,/persistent-native-camera/);
 assert.match(s('src/ui/CameraCapture.tsx'),/onMountError=/);
});
