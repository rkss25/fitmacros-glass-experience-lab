import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('UIKit reports dismissal only after the native FixedModal has actually closed',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(modal,/onDismiss=\{Platform.OS==='ios'\?reportDismiss:undefined\}/);
 assert.match(modal,/dismissalPending\.current/);
 assert.match(modal,/dismissalNotified\.current/);
 assert.match(modal,/else if\(Platform.OS!=='ios'\)reportDismiss\(\)/);
 assert.match(modal,/onShow=\{onShow\} onDismiss=\{onDismissComplete\}/);
});

test('camera and voice are staged separately from the FixedModal on iOS',()=>{
 const log=source('src/ui/LoggingModal.tsx');
 assert.match(log,/cameraPhase==='waiting'/);
 assert.match(log,/cameraPhase==='presented'/);
 assert.match(log,/voicePhase==='waiting'/);
 assert.match(log,/voicePhase==='presented'/);
 assert.match(log,/voicePhase==='idle'/);
 assert.match(log,/onShown=\{nativeIos\?startVoice:undefined\}/);
 assert.match(log,/onDismissComplete=\{nativeIos\?voiceDidDismiss:undefined\}/);
 assert.match(log,/onDismiss=\{cameraDidDismiss\}/);
 assert.match(source('src/ui/VoiceRecorderModal.tsx'),/onShow=\{onShown\}/);
});

test('a non-rendering iOS preview has an independent system camera and retry path',()=>{
 const camera=source('src/ui/CameraCapture.tsx');
 const full=source('src/ui/FullscreenCamera.tsx');
 assert.match(camera,/ImagePicker\.requestCameraPermissionsAsync\(\)/);
 assert.match(camera,/ImagePicker\.launchCameraAsync/);
 assert.match(camera,/onMountError=/);
 assert.match(camera,/retryPreview/);
 assert.match(camera,/AppState\.addEventListener\('change'/);
 assert.match(camera,/Platform.OS==='ios'&&<View/);
 assert.match(full,/onDismiss=\{onDismiss\}/);
 assert.match(full,/onShow=\{Platform.OS==='ios'/);
 assert.match(full,/persistent-native-camera/);
});

test('native material obeys the actual glass versus solid-accent semantic boundary',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const shell=source('src/ui/Shell.tsx');
 const chrome=source('src/ui/HeaderChrome.tsx');
 assert.match(glass,/Platform.OS==='ios'&&variant==='solidAccent'/);
 assert.match(glass,/backgroundColor:colors\.accent/);
 assert.match(glass,/export function useReduceTransparency/);
 assert.match(shell,/showNativeActionGlass=nativeActionGlass&&!reduceTransparency/);
 assert.match(shell,/transform:activeHeaderAction===action\?\[\{scale:headerGlyphScale\}\]/);
 assert.doesNotMatch(shell,/headerScaleX|headerScaleY/);
 assert.doesNotMatch(shell,/transform:showNativeActionGlass\?\[\{scaleX/);
 assert.doesNotMatch(shell,/<NativeScrubTabs|nativeBottom/);
 assert.match(chrome,/colorScheme=\{isDark\?'dark':'light'\}/);
 assert.doesNotMatch(chrome,/tintColor=\{fixedSheet\?fixedModalFill:colors.canvas\}/);
});

test('native tab bar owns iOS selection while non-iOS retains the existing glide',()=>{
 const shell=source('src/ui/Shell.tsx');
 const native=source('app/(main)/_layout.ios.tsx');
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(shell,/duration:285/);
 assert.match(native,/from 'expo-router\/native-tabs'/);
 assert.doesNotMatch(native,/Gesture\.Pan|withSpring|SlidingSelectionFill/);
});

test('compact widget and chart typography is shared across platforms',()=>{
 const tile=source('src/ui/MetricTile.tsx');
 const chart=source('src/ui/TrendChart.tsx');
 const tokens=source('src/ui/tokens.ts');
 assert.match(tile,/const height=combo\?widgetHeight.combined:widgetHeight.insights/);
 assert.match(tile,/height=\{103\}/);
 assert.match(tile,/fontSize:widgetText.title/);
 assert.match(chart,/fontSize:compact\?chartText.compactYAxis:chartText.yAxis/);
 assert.match(chart,/fontSize:chartText.xAxis/);
 assert.match(tokens,/export const widgetText=\{/);
 assert.match(tokens,/export const chartText=\{/);
 assert.doesNotMatch(tile,/Platform.OS/);
 assert.doesNotMatch(chart,/Platform.OS/);
});

test('iOS reordering no longer uses native layout animation alongside animated row fill',()=>{
 const widget=source('src/ui/WidgetManager.tsx');
 assert.doesNotMatch(widget,/LayoutAnimation\.configureNext/);
 assert.match(widget,/transform:Platform.OS==='ios'\?undefined/);
 assert.match(widget,/moveMetric\(old,metric,direction,kind\)/);
 assert.match(widget,/Animated\.sequence\(\[/);
});

test('FixedModal covers the persistent header without hiding or disabling it',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const shell=source('src/ui/Shell.tsx');
 const math=source('src/ui/headerMaterialMath.ts');
 const layout=source('app/_layout.tsx');
 assert.match(modal,/const modalTop=fixedModalTop\(insets.top,Platform.OS==='ios',headerPill\?\.top\)/);
 assert.match(modal,/sheetHeight=Math.max\(0,usable-modalTop\)/);
 assert.match(math,/headerPillTop-1/);
 assert.match(modal,/modalHeaderSideInset\(topRadius\)/);
 assert.doesNotMatch(modal,/setFixedModalHeaderHidden/);
 assert.doesNotMatch(shell,/useFixedModalHeaderHidden/);
 assert.match(layout,/animation:Platform.OS==='ios'\?'none':'fade'/);
 assert.match(source('src/ui/GlassSurface.tsx'),/ReflectiveRim/);
});
test('iOS native appearance follows System mode without changing web/Android defaults',()=>{
 const app=JSON.parse(source('app.json')).expo;
 const plist=source('ios/fitmacrosLab/Info.plist');
 const appearance=source('src/ui/appearance.tsx');
 assert.equal(app.userInterfaceStyle,'light');
 assert.equal(app.ios.userInterfaceStyle,'automatic');
 assert.ok(plist.includes('<key>UIUserInterfaceStyle</key>'));
 assert.ok(plist.includes('<string>Automatic</string>'));
 assert.ok(!plist.includes('<string>Light</string>'));
 assert.ok(appearance.includes("if(Platform.OS!=='ios'||!hydrated)return;"));
 assert.ok(appearance.includes("Appearance.setColorScheme(mode==='system'?'unspecified':mode)"));
});
