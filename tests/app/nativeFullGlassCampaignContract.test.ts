import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('standalone glass actions use one complete native Expo button on supported iOS',()=>{
 const camera=source('src/ui/CameraCapture.tsx');
 const native=source('src/ui/NativeLiquidButton.ios.tsx');
 const owner=source('src/ui/SystemGlassAction.tsx');
 assert.match(owner,/const nativeSystemGlass=Platform\.OS==='ios'&&isGlassEffectAPIAvailable\(\)&&isLiquidGlassAvailable\(\)/);
 assert.match(owner,/if\(nativeSystemGlass\)return <NativeLiquidButton label=\{label\} onPress=\{onPress\}/);
 assert.match(owner,/size=\{size\} accent=\{accent\} disabled=\{disabled\} testID=\{testID\} suppressLongPress/);
 assert.match(native,/import \{Button,Host,RNHostView\} from '@expo\/ui\/swift-ui'/);
 assert.match(native,/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(native,/\.\.\.\(accent\?\[tint\(colors\.accent\)\]:\[\]\)/);
 assert.doesNotMatch(native,/Animated\.spring\(|withSpring\(|scaleEffect\(|PanResponder\.create\(/);
 for(const label of ['Choose gallery photo','Toggle barcode flash','Flip camera'])
  assert.ok(camera.includes('label="'+label+'"'),'camera action missing '+label);
 assert.match(camera,/<SystemGlassAction accent size=\{64\} label=\{image\?'Retake photo':'Capture photo'\}/);
});

test('unsupported platforms retain one geometry-compatible glass fallback and camera guards',()=>{
 const camera=source('src/ui/CameraCapture.tsx');
 const fallback=source('src/ui/NativeLiquidButton.tsx');
 const owner=source('src/ui/SystemGlassAction.tsx');
 assert.match(owner,/return <GlassControl label=\{label\} onPress=\{onPress\} disabled=\{disabled\} testID=\{testID\}/);
 assert.match(owner,/variant=\{accent\?'solidAccent':'floating'\} style=\{\{width:size,height:size,borderRadius:size\/2\}\}/);
 assert.match(fallback,/return null/);
 assert.match(camera,/capturePending\.current/);
 assert.match(camera,/galleryPending\.current/);
 assert.match(camera,/onBarcodeScanned=/);
 assert.match(camera,/setFacing\(v=>v==='back'\?'front':'back'\)/);
 assert.doesNotMatch(owner,/Animated\.spring|customGlass|ReflectiveRim|GlassContainer/);
 assert.doesNotMatch(camera,/CameraGlassAction|NativeLiquidButton|<GlassControl/);
});

test('fullscreen camera, voice popup and logging launchers reuse the native owner without modifying presentation lifecycles',()=>{
 const camera=source('src/ui/FullscreenCamera.tsx');
 const voice=source('src/ui/VoiceRecorderModal.tsx');
 const logging=source('src/ui/LoggingModal.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(camera,/<SystemGlassAction label="Close camera" onPress=\{onClose\} size=\{44\}>/);
 assert.match(camera,/onDismiss=\{onDismiss\}/);
 assert.match(camera,/persistent-native-camera/);
 assert.match(voice,/<SystemGlassAction label="Close voice recording" onPress=\{onClose\} size=\{44\}>/);
 assert.match(voice,/<SystemGlassAction label="Retry voice recording" onPress=\{onRestart\} size=\{44\}>/);
 assert.match(voice,/<GlassControl label="Continue" variant="solidAccent" disabled=\{!transcript.trim\(\)\}/);
 assert.equal((logging.match(/<SystemGlassAction size=\{44\} label=/g)||[]).length,2);
 assert.match(logging,/onDismissComplete=\{nativeIos\?voiceDidDismiss:undefined\}/);
 assert.match(logging,/cameraPhase==='waiting'/);
 assert.match(modal,/usable\*\(Platform.OS==='ios' \? 0.90 : 0.95\)/);
 assert.equal((modal.match(/<GlassControl/g)||[]).length,4);
 assert.doesNotMatch(modal,/<NativeLiquidButton|<Host|<SystemGlassAction/);
});

test('detached native Plus is not a fifth tab and uses native accent tint',()=>{
 const layout=source('app/(main)/_layout.ios.tsx');
 const fab=source('src/ui/NativeDetachedLogAction.ios.tsx');
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 assert.equal((layout.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.doesNotMatch(layout,/prominent disabled|log-food-action|plus-accent|BottomAccessory/);
 assert.match(fab,/<LiquidPlusAction label="Log food" testID="today-log-food"/);
 assert.match(fab,/onPress=\{\(\)=>logging.open\(\)\}/);
 assert.match(plus,/<NativeLiquidButton testID=\{testID\} label=\{label\}/);
 assert.match(source('src/ui/NativeLiquidButton.ios.tsx'),/tint\(colors.accent\)/);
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
