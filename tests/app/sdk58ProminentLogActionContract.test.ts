import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const source=(path:string)=>readFileSync(path,'utf8');
test('SDK 58 owns true UIKit prominent Plus, no separate accessory and no extra glass row',()=>{
 const layout=source('app/(main)/_layout.ios.tsx');
 assert.match(layout,/from 'expo-router\/native-tabs'/);
 assert.match(layout,/<NativeTabs tintColor=\{colors.accent\} minimizeBehavior="never">/);
 for(const name of ['today','insights','library','simulator']){
  assert.match(layout,new RegExp('<NativeTabs\\.Trigger name="'+name+'">'));
 }
 assert.equal((layout.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
 assert.match(layout,/<NativeTabs.Trigger name="log-food-action" prominent disabled/);
 assert.match(layout,/testID="today-log-food" accessibilityLabel="Log food"/);
 assert.doesNotMatch(layout,/iconColor=\{\{default:/);
 assert.match(layout,/listeners=\{\{tabPress:event=>\{/);
 assert.match(layout,/if\(event.data.isPrevented\)logging.open\(\)/);
 assert.match(layout,/<NativeTabs.Trigger.Icon src=\{require\("\.\.\/\.\.\/assets\/nav\/plus-accent\.png"\)\} renderingMode="original"\/>/);
 assert.doesNotMatch(layout,/sf="plus.circle.fill"/);
 assert.match(layout,/<NativeTabs.Trigger.Label hidden>Log food<\/NativeTabs.Trigger.Label>/);
 assert.doesNotMatch(layout,/NativeTabs.BottomAccessory|LogFoodAccessory|usePlacement\(/);
 assert.doesNotMatch(layout,/SlidingSelectionFill|Gesture\.Pan|NativeGlassTabs|withSpring/);
});
test('prominent Plus is a safe nonselectable action, not a fifth content destination',()=>{
 const guard=source('app/(main)/log-food-action.tsx');
 assert.match(guard,/return <Redirect href="\/today"\/>/);
 assert.match(source('app/(main)/_layout.tsx'),/return <Slot\/>/);
 assert.match(source('src/ui/Shell.tsx'),/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(source('src/ui/LoggingModal.tsx'),/export function useLogging\(/);
});
test('SDK 58 versions match the official bundled module map',()=>{
 const {dependencies:d,devDependencies:dev}=JSON.parse(source('package.json'));
 const expected:Record<string,string>={
  expo:'~58.0.21','expo-router':'~58.0.28','@expo/ui':'~58.0.25',
  'expo-build-properties':'~58.0.11','expo-glass-effect':'~58.0.5',
  'expo-camera':'~58.0.14','expo-constants':'~58.0.14',
  'expo-image-picker':'~58.0.10','expo-linking':'~58.0.15',
  'expo-print':'~58.0.8','expo-sharing':'~58.0.21',
  'expo-status-bar':'~58.0.4','expo-speech-recognition':'58.0.1',
  react:'19.3.0','react-dom':'19.3.0','react-native':'0.88.1',
  'react-native-gesture-handler':'~3.3.0','react-native-reanimated':'4.7.1',
  'react-native-worklets':'0.13.0','react-native-screens':'~4.30.1',
  'react-native-safe-area-context':'~5.10.1','react-native-svg':'15.16.0',
  'react-native-web':'~0.21.4'
 };
 for(const [name,value] of Object.entries(expected))assert.equal(d[name],value,name);
 assert.equal(dev['eslint-config-expo'],'~58.0.4');
 assert.equal(dev['@types/react'],'~19.3.0');
 assert.match(source('tsconfig.json'),/react-native-legacy-deep-imports/);
});
test('tracked iOS native target supports iOS 27 scene lifecycle',()=>{
 const manifest=source('ios/fitmacrosLab/Info.plist');
 const scene=source('ios/fitmacrosLab/SceneDelegate.swift');
 const project=source('ios/fitmacrosLab.xcodeproj/project.pbxproj');
 const app=source('ios/fitmacrosLab/AppDelegate.swift');
 assert.match(manifest,/<string>\$\(PRODUCT_MODULE_NAME\)\.SceneDelegate<\/string>/);
 assert.match(scene,/class SceneDelegate: ExpoAppSceneDelegate/);
 assert.match(project,/SceneDelegate.swift in Sources/);
 assert.match(project,/SceneDelegate.swift \*\/ = \{isa = PBXFileReference/);
 assert.match(app,/ExpoReactNativeFactoryProvider/);
 assert.doesNotMatch(source('app.json'),/enableSceneSupport/);
});
test('native metric periods, modal header geometry, and four Lucide glyphs are preserved',()=>{
 const period=source('src/ui/NativePeriodTabs.ios.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const layout=source('app/(main)/_layout.ios.tsx');
 assert.match(period,/from '@expo\/ui\/community\/segmented-control'/);
 assert.match(modal,/disabled=\{confirmDisabled\} size=\{44\}/);
 for(const name of ['notebook-pen','bar-chart-3','book-open','file-sliders']){
  assert.match(layout,new RegExp('assets\\/nav\\/'+name+'\\.png'));
 }
});

test('native prominent Plus has a green fill and a plain white plus at 1x/2x/3x',()=>{
 const expected={
  '':{size:60,sha:'4ac6c732df353908f962a4eb7a2667447272c3c9'},
  '@2x':{size:120,sha:'9ddd686b08d5f4869d8e4c012856c548d5676115'},
  '@3x':{size:180,sha:'d2287e95d06becf7695d22642af681b73ad908db'},
 };
 for(const [suffix,{size,sha}] of Object.entries(expected)){
  const asset=readFileSync('assets/nav/plus-accent'+suffix+'.png');
  assert.equal(asset.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(asset.readUInt32BE(16),size);
  assert.equal(asset.readUInt32BE(20),size);
  assert.equal(createHash('sha1').update('blob '+asset.length+'\0').update(asset).digest('hex'),sha);
 }
});
