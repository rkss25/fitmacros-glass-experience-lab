import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const src=(file:string)=>readFileSync(file,'utf8');

test('native iOS owns five native positions without custom tab lens',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(layout,/from 'expo-router\/native-tabs'/);
 assert.match(layout,/<NativeTabs tintColor=\{colors\.accent\} minimizeBehavior="never" hidden=\{taskPresented\}>/);
 assert.doesNotMatch(layout,/<NativeTabs.BottomAccessory>/);
 assert.equal((layout.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
 assert.match(period,/from '@expo\/ui\/community\/segmented-control'/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.doesNotMatch(layout,/Gesture\.Pan|NativeGlassTabs|withSpring|SlidingSelectionFill/);
});
test('four original Lucide-style template glyphs are mounted as native icons',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 for(const name of ['notebook-pen','bar-chart-3','sliders-horizontal','book-open'])
  assert.match(layout,new RegExp('assets\\/nav\\/'+name+'\\.png'));
 assert.match(layout,/renderingMode="template"/);
 assert.doesNotMatch(layout,/prominent|FitmacrosBottomChrome/);
});
test('native glass buttons own fluid deformation; no hand-spring on native path',()=>{
 const plus=src('src/ui/LiquidPlusAction.ios.tsx');
 const action=src('src/ui/NativeLiquidButton.ios.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(plus,/<NativeLiquidButton testID=\{testID\}/);
 assert.match(plus,/suppressLongPress onPress=\{onPress\}/);
 assert.match(action,/import \{Button,Host,RNHostView\} from '@expo\/ui\/swift-ui'/);
 assert.match(action,/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(action,/onLongPressGesture\(nativeHoldOnly,0\.32\)/);
 assert.match(action,/accessibilityLabel\(label\)/);
 assert.doesNotMatch(action,/Animated|withSpring|scaleEffect|setTimeout/);
 assert.match(glass,/<Pressable testID={testID} accessibilityRole="button"/);
 assert.match(glass,/nativeGrowth:!canNativeGlass\|\|reducedTransparency/);
 assert.doesNotMatch(glass,/<NativeLiquidButton/);
 assert.match(glass,/transform:canNativeGlass&&!reducedTransparency\?undefined:/);
 assert.match(shell,/testID="header-fallback-material" pointerEvents="none"/);
  assert.match(shell,/height:HEADER_ACTION_PILL_HEIGHT,transform:\[\{scale\}\]/);
  assert.match(shell,/interactive halo shine=\{shine\} testID="header-capsule-surface"/);
  assert.match(shell,/testID="header-fallback-hit-targets" pointerEvents="box-none"/);
  assert.doesNotMatch(shell,/activeHeaderAction|header-action-shine-|headerPressRegionSize/);
 assert.doesNotMatch(shell,/headerScaleX|headerScaleY/);
});
test('modal header Check stays within the same React Native 44pt geometry as X',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const accent=src('src/ui/LiquidAccentAction.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/<GlassControl label={dismissLabel} onPress={dismiss} holdPreview={false} style={{width:headerActionSize,height:headerActionSize}}>/);
 assert.match(modal,/testID="fixed-modal-confirm" label={confirmLabel} onPress={onConfirm}/);
 assert.match(modal,/disabled={confirmDisabled} style={{width:headerActionSize,height:headerActionSize}}/);
 assert.match(accent,/style={{width:size,height:size,borderRadius:size\/2}}/);
 assert.match(glass,/<Pressable testID={testID} accessibilityRole="button"/);
 assert.match(glass,/style=\[\{minWidth:44,minHeight:44/);
 assert.match(glass,/<GlassSurface variant={variant} radius={controlRadius} interactive={!disabled}/);
 assert.doesNotMatch(glass,/<NativeLiquidButton|<Host|RNHostView/);
});
test('web and Android use the shared four-position bar and preserve metric periods',()=>{
 const fallback=src('app/(main)/_layout.tsx');
 const shell=src('src/ui/Shell.tsx');
 const metric=src('app/metric.tsx');
 assert.match(fallback,/return <Slot\/>/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(shell,/Icon:SlidersHorizontal/);
 assert.match(shell,/if\(isAction\)\{logging.open\(\);return;\}/);
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(metric,/style=\{\{height:44,borderRadius:22,paddingHorizontal:4/);
});
test('native SwiftUI modifier owns hold gestures without JS timers or React refs',()=>{
 const native=src('src/ui/NativeLiquidButton.ios.tsx');
 assert.match(native,/const nativeHoldOnly=\(\)=>\{\};/);
 assert.match(native,/onLongPressGesture\(nativeHoldOnly,0\.32\)/);
 assert.doesNotMatch(native,/useRef|useCallback|Date\.now|setTimeout|Animated\.spring/);
});

test('iOS template PNGs use 24pt logical geometry at all device scales',()=>{
 const approved={
  'notebook-pen':['ba05b22e23754310d7b335d4ac4c43e82f7c585a','43efa9772aee1198ad2e2e308f516541d37cd995','a6cbb986730e59e67275634de86039662b09cb18'],
  'bar-chart-3':['d877940fe448d8eef7c1a7eade07d90bbb53290c','3acde21d6a89bb8ba77789feb633afaa3a8c0247','6a28afa18def02453c169110cd021a0983f5a06d'],
  'book-open':['78b82ad3d3dc06cda8e61ec4af0f67da795a7892','8a6e04f70a0b607f84aaec83526b32f1a19e3ed1','e928a5aa976f2da1b22e722778460022ec453943'],
  'file-sliders':['ba4ec8dfff8add638ba8bceeb265fbce97ac4015','95125d435b588f46f8d27dd8a7f871fd047ba9ea','b187cb54355c028991e005c1a099c31448375236']
 } as const;
 for(const name of ['notebook-pen','bar-chart-3','book-open','file-sliders']){
  for(const [index,[suffix,px]] of ([['',24],['@2x',48],['@3x',72]] as const).entries()){
   const img=readFileSync('assets/nav/'+name+suffix+'.png');
   assert.equal(img.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
   assert.equal(img.readUInt32BE(16),px,name+suffix+' width');
   assert.equal(img.readUInt32BE(20),px,name+suffix+' height');
   const gitBlobSha=createHash('sha1').update('blob '+img.length+'\0').update(img).digest('hex');
   assert.equal(gitBlobSha,approved[name as keyof typeof approved][index],name+suffix+' exact approved glyph bytes');
  }
 }
});
