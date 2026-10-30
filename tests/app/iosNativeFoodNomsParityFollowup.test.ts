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
 assert.ok(native.includes("lensScaleX.set(withSpring(expand?(mode==='bottom'?1.58:1.12):1"));
 assert.ok(native.includes("lensScaleY.set(withSpring(expand?(mode==='bottom'?1.88:1.22):1"));
 assert.ok(native.includes("lensScaleX.set(1.58+between*.34)"));
 assert.ok(native.includes("const actualWidth=restWidth*lensScaleX.get()"));
 assert.ok(native.includes("const actualHeight=42*lensScaleY.get()"));
 assert.ok(native.includes("borderRadius:actualHeight/2"));
 assert.ok(native.includes("radius={mode==='bottom'?999:pillHeight/2}"));
 assert.match(native,/const expand=engaged&&!reduceMotion/);
 assert.match(native,/\{mode==='period'&&selection\}/);
 assert.match(native,/\{mode==='bottom'&&selection\}/);
 assert.ok(native.indexOf("{mode==='bottom'&&selection}")>native.indexOf('{items.map((item,index)=>'));
 assert.match(native,/<SlidingSelectionFill moving=\{moving\|\|dragging\|\|pressing\} nativeMaterial=\{material\}/);
 assert.match(shell,/<NativeScrubTabs mode="bottom" height=\{62\} material="clear"/);
 assert.match(glass,/tintColor=\{moving&&nativeMaterial==='clear'\?neutralSilverGlassTint:undefined\}/);
 assert.match(glass,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true,animationDuration:0\.12\}\}/);
 assert.match(glass,/\{!moving&&<FlatSelectionFill radius=\{radius\}/);
 assert.doesNotMatch(native,/<GlassContainer|glassOpacity|lensHeight/);
 assert.match(native,/scheduleOnRN\(choose,index\)/);
});

test('original native nav dimensions return; only bottom clearance changes',()=>{
 const shell=source('src/ui/Shell.tsx');
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 assert.ok(shell.includes('const nativeBottom=Math.max(insets.bottom-10,10)'));
 assert.ok(shell.includes("left:12,right:12,alignItems:'center',zIndex:15"));
 assert.ok(shell.includes("style={{flex:1,height:65,transform:Platform.OS==='ios'?undefined"));
 assert.ok(shell.includes('<GlassSurface radius={35} variant="navigation" interactive'));
 assert.ok(shell.includes('<NativeScrubTabs mode="bottom" height={62} material="clear"'));
 assert.ok(shell.includes('onPress={()=>logging.open()} size={62}'));
 assert.ok(shell.includes("flexDirection:'row',alignItems:'center',gap:9"));
 assert.doesNotMatch(shell,/iosGutter|navHeight|plusSize|nativeOuterInset/);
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
