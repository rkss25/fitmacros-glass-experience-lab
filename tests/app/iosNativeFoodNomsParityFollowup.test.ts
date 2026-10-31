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

test('iOS tabs restore product geometry with real UIKit glass material',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 const native=source('src/ui/NativeGlassTabs.ios.tsx');
 assert.match(tabs,/return <Slot\/>/);
 assert.match(shell,/<NativeGlassTabs mode="bottom" height=\{62\}/);
 assert.match(shell,/height:65/);
 assert.match(shell,/size=\{62\}/);
 assert.match(shell,/gap:9/);
 assert.match(native,/<SlidingSelectionFill moving=\{moving\|\|pressing\} nativeMaterial="clear"/);
 assert.doesNotMatch(native,/lensScaleX|lensScaleY/);
});
test('metric periods use compact neutral controls with native glass',()=>{
 const metric=source('app/metric.tsx');
 const native=source('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(native,/<NativeGlassTabs testID=\{testID\} mode="period" height=\{44\}/);
 assert.match(metric,/fontWeight:selected\?'600':'500',color:colors.ink/);
});
test('native button feedback remains restrained, preserving hold action suppression',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 assert.match(glass,/outputRange:\[1,1\.03\]/);
 assert.match(plus,/outputRange:\[1,1\.04\]/);
 assert.match(plus,/if\(!consumedHold.current\)runAction\(onPress\)/);
});
