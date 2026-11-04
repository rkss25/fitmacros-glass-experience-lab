import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(p:string)=>readFileSync(p,'utf8');

test('fixed modal native glass covers the entire centered action row with a 16pt soft tail',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const chrome=source('src/ui/HeaderChrome.tsx');
 const math=source('src/ui/headerMaterialMath.ts');
 assert.match(math,/IOS_FIXED_MODAL_HEADER_HEIGHT=78/);
 assert.match(modal,/ModalHeaderBlur height=\{Platform.OS==='ios'\?headerHeight\+16:headerHeight\+28\}/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} holdPreview=\{false\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/<GlassControl variant="solidAccent"[\s\S]*?style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(chrome,/height:fixedSheet&&Platform.OS==='ios'\?height-16:'78%'/);
 assert.match(chrome,/stopOpacity=\{0\}/);
 assert.doesNotMatch(modal,/ModalHeaderBlur height=\{Platform.OS==='ios'\?headerHeight:headerHeight\+28\}/);
 assert.match(modal,/sheetHeight=Math.max\(0,usable-modalTop\)/);
 assert.match(modal,/paddingHorizontal:headerSideInset,justifyContent:'space-between'/);
});

test('iOS tabs use system geometry for all five positions',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(tabs,/<NativeTabs tintColor=\{colors\.accent\} minimizeBehavior="never" hidden=\{taskPresented\}>/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
 assert.doesNotMatch(tabs,/<NativeTabs.BottomAccessory>/);
 assert.doesNotMatch(tabs,/prominent|nativeChrome|FitmacrosBottomChrome/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.doesNotMatch(tabs,/withSpring|withTiming|SlidingSelectionFill|Gesture\.Pan/);
});
test('metric period uses system segmented movement; non-iOS surface stays neutral',()=>{
 const metric=source('app/metric.tsx');
 const native=source('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(native,/from '@expo\/ui\/community\/segmented-control'/);
 assert.match(metric,/fontWeight:selected\?'600':'500',color:colors.ink/);
});
test('native button feedback remains restrained, preserving hold action suppression',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 assert.match(glass,/outputRange:\[1,1\.03\]/);
 assert.match(plus,/<NativeLiquidButton testID=\{testID\}/);
 assert.match(plus,/if\(!consumedHold.current\)runAction\(onPress\)/);
});
