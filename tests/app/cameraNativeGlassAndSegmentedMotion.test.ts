import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(p:string)=>readFileSync(p,'utf8');

test('camera shutter and close share canonical native glass press with unchanged geometry',()=>{
 const c=read('src/ui/CameraChrome.tsx'),g=read('src/ui/GlassSurface.tsx');
 assert.match(c,/import \{GlassControl,GlassSurface\} from '\.\/GlassSurface'/);
 assert.match(c,/<GlassControl label="Close camera" onPress=\{onClose\} colorSchemeOverride="light"/);
 assert.match(c,/style=\{\{width:46,height:46,borderRadius:23\}\}/);
 assert.match(c,/<GlassControl testID="camera-meal-shutter" colorSchemeOverride="light"/);
 assert.match(c,/onPress=\{onCapture\} onLongPress=\{onSystemCamera\}/);
 assert.match(c,/style=\{\{width:80,height:80,borderRadius:40\}\}/);
 assert.match(c,/<View style=\{\{width:66,height:66,borderRadius:33,backgroundColor:'#FFFFFF'\}\}\/>/);
 assert.match(g,/export function GlassControl\(\{label,onPress,onLongPress,accessibilityHint,colorSchemeOverride,/);
 assert.match(g,/onLongPress\?:\(\)=>void;accessibilityHint\?:string;colorSchemeOverride\?:'light'\|'dark'/);
 assert.match(g,/colorSchemeOverride=\{colorSchemeOverride\}/);
 assert.match(g,/onLongPress=\{onLongPress\}/);
 assert.match(g,/onPressIn=\{native\?undefined:trigger\} onPressOut=\{native\?undefined:release\}/);
 assert.match(g,/onPress=\{\(\)=>native\?onPress\(\):runAction\(onPress\)\}/);
 assert.doesNotMatch(c,/borderWidth:3|backgroundColor:'rgba\(220,219,214,\.35\)'/);
});
test('camera mode tabs keep the original graphics while UIKit moves the single white fill',()=>{
 const c=read('src/ui/CameraChrome.tsx'),
  ios=read('src/ui/CameraModeSelector.ios.tsx'),
  fallback=read('src/ui/CameraModeSelector.tsx'),
  native=read('modules/fitmacros-camera-selector/ios/FitmacrosCameraSelectorModule.swift'),
  module=JSON.parse(read('modules/fitmacros-camera-selector/expo-module.config.json')),
  prep=read('scripts/prepare-ios.cjs');
 assert.match(c,/<GlassSurface colorSchemeOverride="dark" variant="floating" radius=\{30\}/);
 assert.match(c,/testID="camera-mode-selector" style=\{\{position:'absolute',bottom:30,alignSelf:'center',/);
 assert.match(c,/width:'70%',minWidth:250,maxWidth:360,height:50,borderRadius:30,padding:3,/);
 assert.match(c,/<CameraModeSelector mode=\{mode\} onModeChange=\{onModeChange\}/);
 assert.match(c,/onManualBarcode=\{onManualBarcode\}\/>/);
 assert.match(ios,/import \{Camera,ScanBarcode\} from 'lucide-react-native'/);
 assert.match(ios,/import \{requireNativeViewManager,requireOptionalNativeModule\} from 'expo-modules-core'/);
 assert.match(ios,/requireOptionalNativeModule\('FitmacrosCameraSelector'\)/);
 assert.match(ios,/requireNativeViewManager<NativeSelectionFillProps>\('FitmacrosCameraSelector'\)/);
 assert.match(ios,/testID="camera-mode-original-selector"/);
 assert.match(ios,/testID="camera-mode-native-fill-holder" pointerEvents="none"/);
 assert.match(ios,/<NativeSelectionFill selectedIndex=\{mode==='photo'\?1:0\}/);
 assert.match(ios,/style=\{\{position:'absolute',left:0,right:0,top:0,bottom:0\}\}/);
 assert.match(ios,/borderRadius:27,flexDirection:'row',alignItems:'center'/);
 assert.match(ios,/justifyContent:'center',gap:7,backgroundColor:!NativeSelectionFill&&active\?'#FFFFFF':'transparent'/);
 assert.match(ios,/<Camera size=\{17\} color=\{active\?'#151515':'#FFFFFF'\}/);
 assert.match(ios,/<ScanBarcode size=\{18\} color=\{active\?'#151515':'#FFFFFF'\}/);
 assert.match(ios,/fontSize:15,fontWeight:active\?'600':'500'/);
 assert.match(ios,/color:active\?'#151515':'#FFFFFF'/);
 assert.match(ios,/\{value==='photo'\?'Meal Scan':'Barcode'\}/);
 assert.match(ios,/onPress=\{\(\)=>\{if\(value!==mode\)onModeChange\(value\);\}\}/);
 assert.match(ios,/onLongPress=\{value==='barcode'\?onManualBarcode:undefined\}/);
 assert.match(ios,/accessibilityState=\{\{selected:active\}\}/);
 assert.match(fallback,/backgroundColor:active\?'#FFFFFF':'transparent'/);
 assert.deepEqual(module.platforms,['ios']);
 assert.ok(module.apple.modules.includes('FitmacrosCameraSelectorModule'));
 assert.match(native,/Name\("FitmacrosCameraSelector"\)/);
 assert.match(native,/View\(FitmacrosCameraSelectionFillView\.self\)/);
 assert.match(native,/Prop\("selectedIndex"\)/);
 assert.match(native,/private let fill = UIView\(frame: \.zero\)/);
 assert.match(native,/fill\.backgroundColor = \.white/);
 assert.doesNotMatch(native,/fill\.layer\.cornerRadius = 27/);
 assert.match(native,/self\.fill\.layer\.cornerRadius = self\.fill\.bounds\.height \/ 2/);
 assert.match(native,/fill\.layer\.cornerCurve = \.continuous/);
 assert.match(native,/fill\.layer\.masksToBounds = true/);
 assert.match(native,/isUserInteractionEnabled = false/);
 assert.match(native,/UIViewPropertyAnimator\(/);
 assert.match(native,/UISpringTimingParameters\(/);
 assert.match(native,/duration: 0\.36/);
 assert.match(native,/dampingRatio: 0\.92/);
 assert.match(native,/UIAccessibility\.isReduceMotionEnabled/);
 assert.match(native,/fill\.layer\.presentation\(\)\?\.frame/);
 assert.match(native,/previousSize != bounds\.size/);
 assert.match(native,/visibleFrame\.minX \/ \(previousSize\.width \/ 2\)/);
 assert.match(native,/progress \* half/);
 assert.match(native,/private func animateToSelected\(\)/);
 assert.equal((native.match(/private let fill = UIView/g)||[]).length,1);
 assert.match(native,/targetFrame\(\)/);
 assert.match(prep,/FitmacrosCameraSelectorModule was not discovered by Expo autolinking/);
 assert.match(prep,/CocoaPods did not link FitmacrosCameraSelector/);
 assert.doesNotMatch(ios,/@expo\/ui|<Host|<Picker|SwiftUI|Animated\.|Easing\.|withSpring|withTiming|setTimeout|LayoutAnimation|useSharedValue/);
});

test('camera controls do not introduce competing native press animation or alter preview behavior',()=>{
 const c=read('src/ui/CameraChrome.tsx'),
  preview=read('src/ui/CameraCapture.tsx'),
  modal=read('src/ui/ModalPresentation.tsx'),
  nav=read('src/ui/NativePeriodTabs.ios.tsx'),
  logging=read('src/ui/LoggingModal.tsx');
 assert.match(c,/style=\{\{position:'absolute',top:12,left:14,right:14,/);
 assert.match(c,/style=\{\{position:'absolute',bottom:122,alignSelf:'center'\}\}/);
 assert.match(c,/bottom:30,alignSelf:'center'/);
 assert.match(c,/<GlassSurface colorSchemeOverride="light" variant="floating" interactive/);
 assert.match(c,/onPress=\{onTorch\}/);
 assert.match(c,/onPress=\{onGallery\}/);
 assert.match(c,/onLongPress=\{onFlip\}/);
 assert.doesNotMatch(c,/Animated|PanResponder|setTimeout|withSpring|withTiming|useSharedValue|transform:\[/);
 assert.match(nav,/import ExpoSegmentedControl from '@expo\/ui\/community\/segmented-control'/);
 assert.match(preview,/<CameraChrome mode=\{mode\} torch=\{torch\} captured=\{!!image\}/);
 assert.match(preview,/onBarcodeScanned=\{mode==='barcode'&&!scanned\?/);
 assert.match(preview,/takePictureAsync\(\{quality:\.82\}\)/);
 assert.match(preview,/testID="camera-manual-barcode"/);
 assert.match(modal,/immersive\?:boolean/);
 assert.match(logging,/taskDockEmptySearchClearance/);
 assert.match(logging,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"/);
 assert.match(read('src/ui/QuickSearch.tsx'),/<GlassInteractionGroup spacing=\{searchGlassMergeDistance\} testID="quick-search-glass-group"/);
});
