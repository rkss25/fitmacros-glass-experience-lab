import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('header capsule is compact, vertically offset with the shared title, and keeps three actions',()=>{
 const shell=source('src/ui/Shell.tsx');
 const math=source('src/ui/headerMaterialMath.ts');
 assert.match(math,/HEADER_ACTION_PILL_HEIGHT=44/);
 assert.match(shell,/const PILL_WIDTH=158/);
 assert.match(shell,/gap:7,paddingHorizontal:6/);
 assert.match(shell,/width:44,height:44,borderRadius:22/);
 assert.match(shell,/tintColor=\{isDark\?'rgba\(255,255,255,\.06\)':'rgba\(255,255,255,\.18\)'\}/);
 assert.match(shell,/centeredHeaderOffset\(MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT\)-\(Platform.OS==='ios'\?6:0\)/);
 assert.match(shell,/transform:Platform.OS==='ios'\?\[\{translateY:-6\}\]:undefined/);
 assert.match(shell,/buttons\.map\(renderButton\)/);
 assert.doesNotMatch(shell,/compactAction|renderCompact|headerHoldLabel|SMALL_PILL_WIDTH/);
 assert.match(shell,/headerTitlePresentation\(motionState.title\)/);
 assert.match(shell,/consumedHeaderHold\.current===action/);
});

test('iOS bottom nav restores original capsule and Plus geometry with lower positioning',()=>{
 const shell=source('src/ui/Shell.tsx');
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 assert.ok(shell.includes('const nativeBottom=Math.max(insets.bottom-10,10)'));
 assert.ok(shell.includes("left:12,right:12,alignItems:'center',zIndex:15"));
 assert.ok(shell.includes('<GlassSurface radius={35} variant="navigation" interactive'));
 assert.ok(shell.includes('<NativeScrubTabs mode="bottom" height={62} material="clear"'));
 assert.ok(shell.includes('onPress={()=>logging.open()} size={62}'));
 assert.match(native,/Gesture\.Pan\(\)/);
 assert.match(native,/scheduleOnRN\(choose,index\)/);
 assert.match(native,/onPressOut=\{\(\)=>\{/);
 assert.match(native,/onLongPress=\{mode==='bottom'\?\(\)=>\{/);
 assert.doesNotMatch(native,/<GlassContainer|glassOpacity/);
 assert.match(shell,/duration:285/);
});

test('shared selector stays flat at rest and uses the supported native GlassView style transition only when active',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const native=source('src/ui/NativeScrubTabs.ios.tsx');
 const metric=source('app/metric.tsx');
 assert.match(glass,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true,/);
 assert.match(glass,/animationDuration:transitionDuration/);
 assert.match(glass,/transitionDuration=0\.12/);
 assert.match(glass,/<FlatSelectionFill radius=\{radius\}/);
 assert.doesNotMatch(native,/glassOpacity|opacity:glassOpacity|scaleX:stretch/);
 assert.match(native,/backgroundColor:contrastBackdrop\?'transparent':mode==='period'\?cardFill:'transparent'/);
 assert.match(metric,/<NativeScrubTabs mode="period" height=\{44\}/);
 assert.match(native,/minHeight:44/);
 assert.match(native,/isReduceMotionEnabled\(\)/);
 assert.match(glass,/const reduced=useReduceTransparency\(\)/);
});

test('date selection reuses existing native accent material and iOS surfaces have continuous corners',()=>{
 const day=source('src/ui/DayCarousel.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const tokens=source('src/ui/tokens.ts');
 assert.match(day,/<GlassSurface testID="date-selection-fill" variant="solidAccent"/);
 assert.match(glass,/variant==='solidAccent'&&\(!canNativeGlass\|\|reduced\)/);
 assert.match(glass,/borderCurve:'continuous'/);
 assert.match(day,/borderCurve:'continuous'/);
 assert.match(modal,/borderCurve:'continuous'/);
 assert.match(tokens,/Platform.OS==='ios'\?\{borderCurve:'continuous' as const\}/);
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

test('Check keeps accepted native green interactive glass, Plus remains separate',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const accent=source('src/ui/LiquidAccentAction.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 assert.match(accent,/<GlassControl label=\{label\}/);
 assert.match(accent,/variant="solidAccent"/);
 assert.match(modal,/<LiquidAccentAction/);
 assert.match(glass,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone\.tint:undefined\}/);
 assert.match(glass,/isInteractive=\{interactive\}/);
 assert.match(plus,/<GlassView glassEffectStyle="regular" isInteractive=\{!disabled\}/);
 assert.doesNotMatch(plus,/GestureDetector|Gesture\.Pan/);
});
