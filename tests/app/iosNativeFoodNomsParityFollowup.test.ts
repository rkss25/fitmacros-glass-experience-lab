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

test('resting bottom selector fills its nav slot without shrinking the tabs',()=>{
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(native,/const pillHeight=height-4/);
 assert.match(native,/const actualHeight=\(height-4\)\*lensScaleY\.get\(\)/);
 assert.match(native,/const restWidth=Math.max\(0,cell.get\(\)-6\)/);
 assert.match(native,/borderRadius:actualHeight\/2/);
 assert.match(shell,/<NativeScrubTabs mode="bottom" height=\{62\} material="clear"/);
 assert.doesNotMatch(native,/const pillHeight=mode==='bottom'\?42/);
});
test('quick tap keeps normal height and glides with a watery position/width spring',()=>{
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 assert.match(native,/const WATER_SLIDE=\{damping:19,stiffness:155,mass:1,overshootClamping:false\}/);
 assert.match(native,/const WATER_SPRING=\{damping:18,stiffness:150,mass:1,overshootClamping:false\}/);
 assert.match(native,/const tall=mode==='bottom'&&\(holding\|\|dragging\)&&!reduceMotion/);
 assert.match(native,/mode==='bottom'\?1\.16:1\.12/);
 assert.match(native,/tall\?\(height\+10\)\/\(height-4\):1/);
 assert.match(native,/x\.set\(withSpring\(index\*step,WATER_SLIDE/);
 assert.match(native,/if\(mode==='period'\)\{/);
 assert.match(native,/x\.set\(withTiming\(index\*step,\{duration:reduceMotion\?0:215/);
});
test('hold and scrub become a taller clear lens, commit only once on release',()=>{
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 assert.match(native,/onLongPress=\{mode==='bottom'\?\(\)=>\{/);
 assert.match(native,/delayLongPress=\{mode==='bottom'\?320:undefined\}/);
 assert.match(native,/setHolding\(true\)/);
 assert.match(native,/press\(index,true\)/);
 assert.match(native,/if\(mode==='bottom'&&heldWithoutDrag.current&&!fromHeldRelease\)return/);
 assert.match(native,/if\(mode==='bottom'&&heldWithoutDrag.current&&!didPan.get\(\)&&!panActive.get\(\)\)/);
 assert.match(native,/scheduleOnRN\(finishDrag\)/);
 assert.match(native,/\{mode==='period'&&selection\}/);
 assert.match(native,/\{mode==='bottom'&&selection\}/);
 assert.ok(native.indexOf("{mode==='bottom'&&selection}")>native.indexOf('{items.map((item,index)=>'));
 assert.match(native,/transitionDuration=\{mode==='bottom'\?0\.28:0\.12\}/);
 assert.match(glass,/animationDuration:transitionDuration/);
 assert.match(glass,/\{!moving&&<FlatSelectionFill radius=\{radius\}/);
 assert.match(native,/scheduleOnRN\(choose,index\)/);
 assert.doesNotMatch(native,/<GlassContainer|glassOpacity|lensHeight/);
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
 assert.match(native,/<SlidingSelectionFill moving=\{engaged\}/);
 assert.match(native,/mode==='bottom'\?\(tall\?\(height\+10\)\/\(height-4\):1\):\(expand\?1\.22:1\)/);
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
