import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('header action capsule keeps all three commands at a fixed, accessible size',()=>{
 const shell=source('src/ui/Shell.tsx');
 const geometry=source('src/ui/headerMaterialMath.ts');
 assert.match(geometry,/HEADER_ACTION_PILL_HEIGHT=48/);
 assert.match(shell,/const PILL_WIDTH=158/);
 assert.match(shell,/gap:7,paddingHorizontal:6/);
 assert.match(shell,/width:44,height:44,borderRadius:22/);
 assert.match(shell,/buttons\.map\(renderButton\)/);
 assert.match(shell,/tintColor=\{isDark\?'rgba\(151,159,170,\.18\)':'rgba\(112,125,141,\.16\)'\}/);
 assert.doesNotMatch(shell,/compactAction|renderCompact|headerHoldLabel|SMALL_PILL_WIDTH|scrollProgress>=/);
 assert.match(shell,/headerTitlePresentation\(motionState.title\)/);
 assert.match(shell,/consumedHeaderHold\.current===action/);
});

test('shared iOS tabs use a distinct persistent native glass lens, merging container and correct overflow',()=>{
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 const metric=source('app/metric.tsx');
 assert.match(native,/<GlassContainer testID=/);
 assert.equal((native.match(/onLayout=\{event=>measure\(event.nativeEvent.layout.width\)\}/g)||[]).length,2);
 assert.match(native,/spacing=\{8\}/);
 assert.match(native,/lensHeight=height\+\(mode==='bottom'\?10:6\)/);
 assert.match(native,/top:\(height-lensHeight\)\/2/);
 assert.match(native,/<GlassView testID="native-scrub-glass-lens"/);
 assert.match(native,/tintColor=\{isDark\?'rgba\(164,174,187,\.23\)':'rgba\(136,151,169,\.19\)'\}/);
 assert.match(native,/overflow:'visible'/);
 assert.doesNotMatch(native,/glassOpacity|native-scrub-glass-layer|<SlidingSelectionFill/);
 assert.match(native,/Icon size=\{24\}/); // Icons are not magnified.
 assert.match(native,/isReduceMotionEnabled\(\)/);
 assert.match(native,/!reduceTransparency/);
 assert.match(native,/scheduleOnRN\(choose,index\)/);
 assert.match(shell,/nativeNavGlass\?/);
 assert.match(metric,/NativeScrubTabs mode="period" height=\{44\}/);
});

test('Check uses shared native interactive tinted GlassView and existing safe fallback',()=>{
 const surface=source('src/ui/GlassSurface.tsx');
 const accent=source('src/ui/LiquidAccentAction.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(accent,/variant="solidAccent"/);
 assert.match(modal,/<LiquidAccentAction/);
 assert.match(surface,/variant==='solidAccent'&&\(!canNativeGlass\|\|reduced\)/);
 assert.match(surface,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone\.tint:undefined\}/);
 assert.match(surface,/isInteractive=\{interactive\}/);
 assert.match(surface,/nativeGrowth:!canNativeGlass\|\|reducedTransparency/);
 assert.match(surface,/canNativeGlass&&!reducedTransparency\?/);
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 assert.doesNotMatch(plus,/GestureDetector|Gesture\.Pan/);
 const shell=source('src/ui/Shell.tsx');
 assert.match(shell,/duration:285/);
});
