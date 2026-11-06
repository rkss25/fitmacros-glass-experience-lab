import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('header capsule is compact, vertically offset with the shared title, and keeps the approved four Logs actions',()=>{
 const shell=source('src/ui/Shell.tsx');
 const math=source('src/ui/headerMaterialMath.ts');
 assert.match(math,/HEADER_ACTION_PILL_HEIGHT=44/);
 assert.match(shell,/const PILL_WIDTH=158/);
 assert.match(shell,/gap:actions.length===1\?0:7/);
 assert.match(shell,/paddingHorizontal:actions.length===1\?0:6/);
 assert.match(shell,/width:44,height:44,borderRadius:22/);
 assert.match(shell,/showNativeActionGlass=nativeActionGlass&&!reduceTransparency/);
 assert.match(source('src/ui/NativeAdaptiveHeader.ios.tsx'),/glassEffect\(\{shape:'capsule'/);
 assert.match(shell,/centeredHeaderOffset\(MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT\)-\(Platform.OS==='ios'\?6:0\)/);
 assert.match(shell,/transform:Platform.OS==='ios'\?\[\{translateY:-6\}\]:undefined/);
 assert.match(shell,/buttons\.map\(renderButton\)/);
 assert.doesNotMatch(shell,/compactAction|renderCompact|headerHoldLabel|SMALL_PILL_WIDTH/);
 assert.match(shell,/headerTitlePresentation\(motionState.title\)/);
 assert.doesNotMatch(shell,/consumedHeaderHold|onLongPress=\{Platform\.OS==='ios'/);
  assert.match(shell,/const menuOpen=!showNativeActionGlass&&/);
});

test('native bottom tabs own iOS navigation and preserve system-owned Plus action',()=>{
 const layout=source('app/(main)/_layout.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.doesNotMatch(layout,/<NativeTabs.BottomAccessory>/);
 assert.doesNotMatch(layout,/log-food-action|prominent disabled|plus-accent/);
 assert.match(readFileSync('app/(main)/log.tsx','utf8'),/logging.openAfterTabReturn\(\)/);
 assert.match(layout,/<NativeTabs.Trigger name="today">/);
 assert.match(layout,/<NativeTabs.Trigger name="outlook">/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(shell,/duration:285/);
});

test('native iOS metric periods are controlled by system segments',()=>{
 const metric=source('app/metric.tsx');
 const native=source('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(native,/selectedIndex=\{selectedIndex\}/);
 assert.match(native,/onChange=\{event=>\{/);
 assert.doesNotMatch(native,/Gesture\.Pan|SlidingSelectionFill|withSpring/);
});

test('only native iOS modal shells use continuous corners; ordinary cards and controls stay circular',()=>{
 const day=source('src/ui/DayCarousel.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const tokens=source('src/ui/tokens.ts');
 const shell=source('src/ui/Shell.tsx');
 assert.match(day,/<GlassSurface testID="date-selection-fill" variant="solidAccent"/);
 assert.match(glass,/borderCurve:modalShell\?'continuous' as const:'circular' as const/);
 assert.match(modal,/const modalCurve=Platform.OS==='ios'\?\{borderCurve:'continuous' as const\}:\{\}/);
 assert.match(modal,/modalShell/);
 assert.doesNotMatch(day,/borderCurve:'continuous'/);
 assert.doesNotMatch(tokens,/borderCurve:'continuous'/);
 assert.doesNotMatch(shell,/borderCurve:'continuous'/);
});
test('scrolling glass header avoids opacity-zero native material and keeps fixed-modal row aligned',()=>{
 const chrome=source('src/ui/HeaderChrome.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(chrome,/glassEffectStyle=\{\{style:amount>\.2\?'regular':'none',animate:true,animationDuration:0\.16\}\}/);
 assert.doesNotMatch(chrome,/height:'78%',opacity:\.60\*amount/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/headerHeight=Platform.OS==='ios'\?IOS_FIXED_MODAL_HEADER_HEIGHT:FIXED_MODAL_HEADER_HEIGHT/);
 assert.match(modal,/onPress=\{onConfirm\}/);
});

test('Check keeps native accent-blue interactive glass, native Plus remains the system tab action',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const accent=source('src/ui/LiquidAccentAction.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 assert.match(accent,/<GlassControl label=\{label\}/);
 assert.match(accent,/variant="solidAccent"/);
 assert.match(modal,/<GlassControl variant="solidAccent"/);
 assert.match(glass,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone\.tint:undefined\}/);
 assert.match(glass,/isInteractive=\{interactive\}/);
 assert.match(plus,/<NativeLiquidButton testID=\{testID\}/);
 assert.doesNotMatch(plus,/GestureDetector|Gesture\.Pan/);
});
