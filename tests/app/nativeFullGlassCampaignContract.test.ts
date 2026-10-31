import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('standalone iOS camera glass controls use a complete native Expo button, not a simulated lens',()=>{
 const camera=source('src/ui/CameraCapture.tsx');
 const native=source('src/ui/NativeLiquidButton.ios.tsx');
 assert.match(camera,/const nativeCameraGlass=Platform\.OS==='ios'&&isGlassEffectAPIAvailable\(\)&&isLiquidGlassAvailable\(\)/);
 assert.match(camera,/if\(nativeCameraGlass\)return <NativeLiquidButton label=\{label\} onPress=\{onPress\}/);
 assert.match(camera,/size=\{size\} accent=\{accent\} suppressLongPress/);
 assert.match(native,/import \{Button,Host,RNHostView\} from '@expo\/ui\/swift-ui'/);
 assert.match(native,/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(native,/\.\.\.\(accent\?\[tint\(colors\.accent\)\]:\[\]\)/);
 assert.doesNotMatch(native,/Animated\.spring\(|withSpring\(|scaleEffect\(|PanResponder\.create\(/);
 for(const label of ['Choose gallery photo','Toggle barcode flash','Flip camera'])
  assert.ok(camera.includes('label="'+label+'"'),'camera action missing '+label);
 assert.match(camera,/<CameraGlassAction accent size=\{64\} label=\{image\?'Retake photo':'Capture photo'\}/);
});

test('the supported native button is an isolated camera opt-in; unsupported platforms retain approved glass control',()=>{
 const camera=source('src/ui/CameraCapture.tsx');
 const fallback=source('src/ui/NativeLiquidButton.tsx');
 assert.match(camera,/return <GlassControl label=\{label\} onPress=\{onPress\}/);
 assert.match(camera,/variant=\{accent\?'solidAccent':'floating'\} style=\{\{width:size,height:size,borderRadius:size\/2\}\}/);
 assert.match(fallback,/return null/);
 assert.match(camera,/capturePending\.current/);
 assert.match(camera,/galleryPending\.current/);
 assert.match(camera,/onBarcodeScanned=/);
 assert.match(camera,/setFacing\(v=>v==='back'\?'front':'back'\)/);
 assert.doesNotMatch(camera,/Animated\.spring|customGlass|ReflectiveRim|GlassContainer/);
});

test('prominent Plus stays one-row UIKit and is not falsely declared native green glass tint',()=>{
 const layout=source('app/(main)/_layout.ios.tsx');
 assert.match(layout,/<NativeTabs.Trigger name="log-food-action" prominent disabled/);
 assert.match(layout,/if\(event\.data\.isPrevented\)logging\.open\(\)/);
 assert.match(layout,/assets\/nav\/plus-accent\.png/);
 assert.match(layout,/renderingMode="original"/);
 assert.doesNotMatch(layout,/<NativeTabs\.BottomAccessory|<NativeLiquidButton|position:'absolute'/);
 assert.equal((layout.match(/<NativeTabs\.Trigger name=/g)||[]).length,5);
});

test('date selection retains native tinted material and React Native navigation by explicit user choice',()=>{
 const day=source('src/ui/DayCarousel.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 assert.match(day,/<GlassSurface testID="date-selection-fill" variant="solidAccent"/);
 assert.match(day,/PanResponder\.create/);
 assert.match(day,/Animated\.spring\(highlight/);
 assert.match(glass,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone\.tint:undefined\}/);
 assert.match(glass,/isInteractive=\{interactive\}/);
});

test('native sheet/header migration blockers remain protected until physical-device evidence',()=>{
 const shell=source('src/ui/Shell.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const root=source('app/_layout.tsx');
 assert.match(root,/<Stack screenOptions=\{\{headerShown:false/);
 assert.match(shell,/<GlassView glassEffectStyle="regular" isInteractive/);
 assert.match(shell,/const PILL_WIDTH=158/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/usable\*\(Platform\.OS==='ios' \? 0\.90 : 0\.95\)/);
 assert.match(modal,/onDismiss=\{Platform\.OS==='ios'\?reportDismiss:undefined\}/);
 assert.doesNotMatch(modal,/BottomSheet|formSheet|<Host/);
});
