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

test('bottom selector uses clear silver-native refraction, stretches in motion and rests flat',()=>{
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(native,/const pillHeight=mode==='bottom'\?42:height-4/);
 assert.match(native,/lensScaleX\.set\(withSpring\(expand\?\(mode==='bottom'\?1\.5:1\.12\):1/);
 assert.match(native,/lensScaleY\.set\(withSpring\(expand\?\(mode==='bottom'\?1\.18:1\.22\):1/);
 assert.match(native,/lensScaleX\.set\(1\.5\+between\*\.55\)/);
 assert.match(native,/const expand=engaged&&!reduceMotion/);
 assert.match(native,/\{mode==='period'&&selection\}/);
 assert.match(native,/\{mode==='bottom'&&selection\}/);
 assert.ok(native.indexOf("{mode==='bottom'&&selection}")>native.indexOf('{items.map((item,index)=>'));
 assert.match(native,/<SlidingSelectionFill moving=\{moving\|\|dragging\|\|pressing\} nativeMaterial=\{material\}/);
 assert.match(shell,/<NativeScrubTabs mode="bottom" height=\{54\} material="clear"/);
 assert.match(glass,/tintColor=\{moving&&nativeMaterial==='clear'\?neutralSilverGlassTint:undefined\}/);
 assert.match(glass,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true,animationDuration:0\.12\}\}/);
 assert.match(glass,/\{!moving&&<FlatSelectionFill radius=\{radius\}/);
 assert.doesNotMatch(native,/<GlassContainer|glassOpacity|lensHeight/);
 assert.match(native,/scheduleOnRN\(choose,index\)/);
});

test('native nav follows iPhone corners without deriving horizontal width from bottom inset',()=>{
 const shell=source('src/ui/Shell.tsx');
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 assert.match(shell,/const nativeBottom=Math.max\(insets.bottom-6,12\)/);
 assert.match(shell,/const iosGutter=Math.max\(15,Math.min\(20,Math.round\(width\*\.045\)\)\)/);
 assert.match(shell,/const navHeight=Platform.OS==='ios'\?58:65/);
 assert.match(shell,/const plusSize=Platform.OS==='ios'\?58:62/);
 assert.match(shell,/left:Platform.OS==='ios'\?iosGutter:12/);
 assert.match(shell,/right:Platform.OS==='ios'\?iosGutter:12/);
 assert.match(shell,/<NativeScrubTabs mode="bottom" height=\{54\} material="clear"/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"[\s\S]*?size=\{plusSize\}/);
 assert.doesNotMatch(shell,/nativeOuterInset/);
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
