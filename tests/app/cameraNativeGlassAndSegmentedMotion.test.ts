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
test('camera mode tabs restore exact original icons/color labels, animating ONLY the white fill',()=>{
 const c=read('src/ui/CameraChrome.tsx'),
  ios=read('src/ui/CameraModeSelector.ios.tsx'),
  fallback=read('src/ui/CameraModeSelector.tsx'),
  shared=read('src/ui/interactionMotion.ts');
 assert.match(c,/<GlassSurface colorSchemeOverride="dark" variant="floating" radius=\{30\}/);
 assert.match(c,/testID="camera-mode-selector" style=\{\{position:'absolute',bottom:30,alignSelf:'center',/);
 assert.match(c,/width:'70%',minWidth:250,maxWidth:360,height:50,borderRadius:30,padding:3,/);
 assert.match(c,/<CameraModeSelector mode=\{mode\} onModeChange=\{onModeChange\}/);
 assert.match(c,/onManualBarcode=\{onManualBarcode\}\/>/);
 assert.match(ios,/import \{Camera,ScanBarcode\} from 'lucide-react-native'/);
 assert.match(ios,/testID="camera-mode-original-selector"/);
 assert.match(ios,/testID="camera-mode-sliding-white-fill"/);
 assert.match(ios,/width:segmentWidth,borderRadius:27,backgroundColor:'#FFFFFF'/);
 assert.match(ios,/pointerEvents="none"/);
 assert.match(ios,/style=\{\{flex:1,borderRadius:27,flexDirection:'row',alignItems:'center',/);
 assert.match(ios,/justifyContent:'center',gap:7,backgroundColor:segmentWidth===0&&active\?'#FFFFFF':'transparent'/);
 assert.match(ios,/<Camera size=\{17\} color=\{active\?'#151515':'#FFFFFF'\}/);
 assert.match(ios,/<ScanBarcode size=\{18\} color=\{active\?'#151515':'#FFFFFF'\}/);
 assert.match(ios,/fontSize:15,fontWeight:active\?'600':'500'/);
 assert.match(ios,/color:active\?'#151515':'#FFFFFF'/);
 assert.match(ios,/\{value==='photo'\?'Meal Scan':'Barcode'\}/);
 assert.match(ios,/onPress=\{\(\)=>onModeChange\(value\)\}/);
 assert.match(ios,/onLongPress=\{value==='barcode'\?onManualBarcode:undefined\}/);
 assert.match(ios,/accessibilityState=\{\{selected:active\}\}/);
 assert.match(fallback,/backgroundColor:active\?'#FFFFFF':'transparent'/);
 assert.match(shared,/selection:190/);
 assert.match(ios,/duration:motion\.selection/);
 assert.match(ios,/easing:Easing\.inOut\(Easing\.cubic\),useNativeDriver:true/);
 assert.match(ios,/const reducedMotion=useReducedMotion\(\)/);
 assert.match(ios,/if\(reducedMotion\)\{\s*slide\.stopAnimation\(\);\s*slide\.setValue\(selected\)/);
 assert.match(ios,/useState\(\(\)=>new Animated\.Value\(mode==='photo'\?1:0\)\)/);
 assert.match(ios,/outputRange:\[0,segmentWidth\],extrapolate:'clamp'/);
 assert.doesNotMatch(ios,/@expo\/ui|<Host|<Picker|SwiftUI|Animated\.spring|withSpring|setTimeout/);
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
 assert.match(logging,/<GlassInteractionGroup spacing=\{spacing\.md\} testID="quick-add-dock"/);
});
