import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(p:string)=>readFileSync(p,'utf8');

test('fixed modal native glass covers the entire centered action row with a 16pt soft tail',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const chrome=source('src/ui/HeaderChrome.tsx');
 const math=source('src/ui/headerMaterialMath.ts');
 assert.match(math,/IOS_FIXED_MODAL_HEADER_HEIGHT=72/);
 assert.match(modal,/ModalHeaderBlur height=\{Platform.OS==='ios'\?headerHeight\+16:headerHeight\+28\}/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} style=\{\{width:44,height:44\}\}/);
 assert.match(modal,/<LiquidAccentAction[\s\S]*?size=\{44\}/);
 assert.match(chrome,/height:fixedSheet&&Platform.OS==='ios'\?height-16:'78%'/);
 assert.match(chrome,/stopOpacity=\{0\}/);
 assert.doesNotMatch(modal,/ModalHeaderBlur height=\{Platform.OS==='ios'\?headerHeight:headerHeight\+28\}/);
 assert.match(modal,/usable\*\(Platform.OS==='ios' \? 0.90 : 0.95\)/);
});

test('native glass selector grows only during interaction and returns to its flat resting geometry',()=>{
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 const surface=source('src/ui/GlassSurface.tsx');
 assert.match(native,/const engaged=moving\|\|dragging\|\|pressing/);
 assert.match(native,/lensScaleX\.set\(withSpring\(engaged\?1\.12:1/);
 assert.match(native,/lensScaleY\.set\(withSpring\(engaged\?1\.22:1/);
 assert.match(native,/\{translateX:x\.get\(\)\},\{scaleX:lensScaleX\.get\(\)\},\{scaleY:lensScaleY\.get\(\)\}/);
 assert.match(native,/overshootClamping:true/);
 assert.match(native,/<SlidingSelectionFill moving=\{moving\|\|dragging\|\|pressing\}/);
 assert.match(surface,/isInteractive=\{moving\}/);
 assert.match(surface,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true,animationDuration:0\.12\}\}/);
 assert.match(surface,/\{!moving&&<FlatSelectionFill radius=\{radius\}/);
 assert.doesNotMatch(native,/<GlassContainer|lensHeight|glassOpacity/);
 assert.doesNotMatch(native,/onPress=\{\(\)=>setPressing/);
 assert.match(native,/scheduleOnRN\(choose,index\)/);
});

test('native bottom nav restores full width while moving lower without shrinking content',()=>{
 const shell=source('src/ui/Shell.tsx');
 assert.match(shell,/const nativeBottom=Math.max\(insets.bottom-6,12\)/);
 assert.match(shell,/bottom:Platform.OS==='ios'\?nativeBottom:Math.max\(insets.bottom,8\)\+8/);
 assert.match(shell,/left:12,right:12,alignItems:'center',zIndex:15/);
 assert.doesNotMatch(shell,/left:Platform.OS==='ios'\?nativeOuterInset:12/);
 assert.match(shell,/style=\{\{flex:1,height:65,transform:Platform.OS==='ios'\?undefined/);
 assert.match(shell,/<NativeScrubTabs mode="bottom" height=\{62\}/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"[\s\S]*?size=\{62\}/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 assert.match(native,/minHeight:44/);
});

test('compact period tabs share the same native selector while preserving card-color track',()=>{
 const metric=source('app/metric.tsx');
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 assert.match(metric,/<NativeScrubTabs mode="period" height=\{44\}/);
 assert.match(native,/mode==='period'\?cardFill:'transparent'/);
 assert.match(native,/<SlidingSelectionFill moving=\{moving\|\|dragging\|\|pressing\}/);
});

test('Copy and Move retain the same nested native floating picker and selection behaviors',()=>{
 const meal=source('src/ui/MealDestinationSheet.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(meal,/const picker=<FloatingModal embedded=\{Platform.OS==='ios'\} visible=\{visible&&mealPickerOpen\}/);
 assert.match(meal,/floatingOverlay=\{Platform.OS==='ios'\?picker:undefined\}/);
 assert.match(meal,/placement="anchored" anchorRef=\{anchorRef\}/);
 assert.match(meal,/pressMode=\{copy\?'selection':'tap'\}/);
 assert.match(meal,/onPress=\{\(\)=>setMealPickerOpen\(true\)\}/);
 assert.match(meal,/testID="destination-meal-floating-picker"/);
 assert.match(modal,/if\(embedded\)return visible\?<View/);
});
