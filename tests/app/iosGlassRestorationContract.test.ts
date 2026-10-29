import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('main header restores its original glass geometry while retaining three persistent actions',()=>{
 const shell=source('src/ui/Shell.tsx');
 const geometry=source('src/ui/headerMaterialMath.ts');
 assert.match(geometry,/HEADER_ACTION_PILL_HEIGHT=52/);
 assert.match(shell,/const PILL_WIDTH=146/);
 assert.match(shell,/<GlassView glassEffectStyle="regular" isInteractive colorScheme=/);
 assert.match(shell,/style=\{\{width:'100%',height:52,borderRadius:26\}\}/);
 assert.match(shell,/flexDirection:'row',gap:2,padding:4/);
 assert.match(shell,/buttons\.map\(renderButton\)/);
 assert.doesNotMatch(shell,/compactAction|renderCompact|headerHoldLabel|SMALL_PILL_WIDTH|tintColor=\{isDark\?/);
 assert.match(shell,/onPressOut=\{release\}/);
 assert.match(shell,/consumedHeaderHold\.current===action/);
 assert.match(shell,/headerTitlePresentation\(motionState\.title\)/);
});

test('bottom navigation and native scrub restore the previous material and original measured sizing',()=>{
 const shell=source('src/ui/Shell.tsx');
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 const metric=source('app/metric.tsx');
 assert.match(shell,/<GlassSurface radius=\{35\} variant="navigation" interactive/);
 assert.match(shell,/<NativeScrubTabs mode="bottom" height=\{62\}/);
 assert.match(shell,/height:65,borderRadius:35/);
 assert.doesNotMatch(shell,/nativeNavGlass|nativeScrub=<NativeScrubTabs/);
 assert.match(metric,/<NativeScrubTabs mode="period" height=\{49\}/);
 assert.match(native,/<FlatSelectionFill radius=\{\(height-4\)\/2\}/);
 assert.match(native,/<SlidingSelectionFill moving nativeMaterial=\{material\}/);
 assert.match(native,/glassOpacity\.set\(withTiming\(1,\{duration:55\}\)\)/);
 assert.match(native,/opacity:glassOpacity\.get\(\)/);
 assert.doesNotMatch(native,/<GlassContainer|native-scrub-glass-lens|lensHeight=height/);
 assert.match(native,/onLayout=\{event=>measure\(event.nativeEvent.layout.width\)\}/);
 assert.match(native,/scheduleOnRN\(choose,index\)/);
 assert.match(native,/isReduceMotionEnabled\(\)/);
 assert.match(shell,/duration:285/);
});

test('confirmed Check improvement stays in the canonical shared control, not the Plus',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const accent=source('src/ui/LiquidAccentAction.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 assert.match(accent,/<GlassControl label=\{label\}/);
 assert.match(accent,/variant="solidAccent"/);
 assert.match(modal,/<LiquidAccentAction/);
 assert.match(glass,/variant==='solidAccent'&&\(!canNativeGlass\|\|reduced\)/);
 assert.match(glass,/nativeGrowth:!canNativeGlass\|\|reducedTransparency/);
 assert.match(glass,/canNativeGlass&&!reducedTransparency\?/);
 assert.match(glass,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone\.tint:undefined\}/);
 assert.match(plus,/<GlassView glassEffectStyle="regular" isInteractive=\{!disabled\}/);
 assert.doesNotMatch(plus,/GestureDetector|Gesture\.Pan/);
});
