import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');
test('SDK 58 owns four UIKit tabs while Plus floats independently with true Apple glass',()=>{
 const layout=source('app/(main)/_layout.ios.tsx');
 const fab=source('src/ui/NativeDetachedLogAction.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(layout,/from 'expo-router\/native-tabs'/);
 assert.match(layout,/<NativeTabs tintColor=\{colors.accent\} minimizeBehavior="never" hidden=\{nativeChrome\}>/);
 for(const name of ['today','insights','library','simulator'])
  assert.match(layout,new RegExp('<NativeTabs\\.Trigger name="'+name+'">'));
 assert.equal((layout.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.doesNotMatch(layout,/prominent|log-food-action|BottomAccessory|plus-accent|NativeGlassTabs/);
 assert.match(fab,/BUTTON_SIZE=64/);
 assert.match(fab,/<LiquidPlusAction label="Log food" testID="today-log-food"/);
 assert.match(fab,/onPress=\{\(\)=>logging.open\(\)\}/);
 assert.match(shell,/<PersistentBottomNav\/><NativeDetachedLogAction\/>/);
 assert.ok(!existsSync('app/(main)/log-food-action.tsx'));
 assert.match(source('app/(main)/_layout.tsx'),/return <Slot\/>/);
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
 assert.match(modal,/disabled=\{confirmDisabled\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 for(const name of ['notebook-pen','bar-chart-3','book-open','file-sliders']){
  assert.match(layout,new RegExp('assets\\/nav\\/'+name+'\\.png'));
 }
});

test('standalone green Plus is an original native tinted glass control without obsolete raster art',()=>{
 const fab=source('src/ui/NativeDetachedLogAction.ios.tsx');
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 const native=source('src/ui/NativeLiquidButton.ios.tsx');
 assert.match(fab,/<Plus color="#FFFFFF" size=\{28\}/);
 assert.match(plus,/<NativeLiquidButton testID=\{testID\} label=\{label\}/);
 assert.match(native,/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(native,/tint\(colors.accent\)/);
 assert.ok(!existsSync('assets/nav/plus-accent.png'));
 assert.ok(!existsSync('assets/nav/plus-accent@2x.png'));
 assert.ok(!existsSync('assets/nav/plus-accent@3x.png'));
});
