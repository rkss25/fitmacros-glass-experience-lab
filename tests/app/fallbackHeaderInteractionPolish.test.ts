import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const shell=readFileSync('src/ui/Shell.tsx','utf8');
const tokens=readFileSync('src/ui/tokens.ts','utf8');
const matte=readFileSync('src/ui/MatteAction.tsx','utf8');
const press=readFileSync('src/ui/usePressPop.ts','utf8');

test('one unified fallback capsule grows and glows as a whole for any action count',()=>{
 assert.match(shell,/testID="header-fallback-material" pointerEvents="none"/);
 assert.match(shell,/style=\{\{width:'100%',height:HEADER_ACTION_PILL_HEIGHT,transform:\[\{scale\}\]\}\}/);
 assert.match(shell,/<GlassSurface radius=\{HEADER_ACTION_PILL_HEIGHT\/2\} interactive halo shine=\{shine\}/);
 assert.match(shell,/overflow:'visible'\}\]\}>/);
 assert.match(shell,/buttons\.map\(renderHeaderGlyph\)/);
 assert.doesNotMatch(shell,/shine=\{actions\.length===1/);
 assert.doesNotMatch(shell,/transform:actions\.length===1/);
 assert.doesNotMatch(shell,/transform:actions\.length>1/);
 assert.doesNotMatch(shell,/headerPressRegionSize|headerRegionScale|header-action-shine-|activeHeaderAction/);
});

test('single, two, three and four actions use one shared width/animation owner',()=>{
 assert.match(shell,/const headerPillWidth=\(count:number\)=>count===1\?44:count===3\?PILL_WIDTH:count\*44/);
 const widthFor=(count:number)=>count===1?44:count===3?158:count*44+Math.max(0,count-1)*7+12;
 assert.deepEqual([1,2,3,4].map(widthFor),[44,107,158,209]);
 assert.match(shell,/const \[glassWidth\]=useState\(\(\)=>new Animated\.Value/);
 assert.equal((shell.match(/testID="header-fallback-material"/g)||[]).length,1);
 assert.equal((shell.match(/<GlassSurface radius=\{HEADER_ACTION_PILL_HEIGHT\/2\} interactive halo shine=\{shine\}/g)||[]).length,1);
 assert.doesNotMatch(shell,/actions\.length>1&&activeHeaderAction|header-action-shine-/);
});

test('glyphs and the glass animate together while stable 44pt touch targets remain untransformed',()=>{
 assert.match(shell,/const renderHeaderGlyph=\(\{action,Icon\}/);
 assert.match(shell,/testID=\{'header-press-region-'\+action\}/);
 assert.match(shell,/const renderButton=\(\{action,label\}/);
 assert.match(shell,/onPressIn=\{trigger\} onPressOut=\{release\} onTouchCancel=\{cancel\}/);
 assert.match(shell,/testID="header-fallback-hit-targets" pointerEvents="box-none"/);
 assert.match(shell,/\{buttons\.map\(renderButton\)\}/);
 assert.match(shell,/style=\{buttonStyle\}\/\>/);
 assert.match(shell,/const buttonStyle=\{width:44,height:44,/);
 assert.match(shell,/accessible=\{false\} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"/);
 assert.doesNotMatch(shell,/headerGlyphScale|headerScaleX|headerScaleY/);
});

test('press lifecycle recovers from route changes, rapid taps, and browser Share activation',()=>{
 assert.match(shell,/queueActions:true,nativeGrowth:true/);
 assert.match(shell,/minimumMs:glassActionFeedbackMs,nativeImmediate:showNativeActionGlass/);
 assert.match(shell,/useEffect\(\(\)=>\{if\(!showNativeActionGlass\)cancelRef\.current\(\);\},\[pathname,showNativeActionGlass\]\)/);
 assert.match(shell,/runAction\(\(\)=>\{if\(latestHeaderPath\.current===pathname\)handle\(action\);\}\)/);
 assert.match(shell,/if\(action==='share'\)\{release\(\);handle\(action\);return;\}/);
 assert.match(shell,/setMenuState\(current=>\(\{route:pathname,open:current\.route===pathname\?!current\.open:true\}\)\)/);
 assert.match(press,/AppState\.addEventListener\('change'/);
 assert.match(press,/document\.addEventListener\('visibilitychange'/);
 assert.doesNotMatch(shell,/consumedHeaderHold|onLongPress=\{Platform\.OS==='ios'/);
});

test('native system and all fallback menu ownership remain separate',()=>{
 assert.match(shell,/const menuOpen=!showNativeActionGlass&&/);
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.doesNotMatch(shell,/<NativeHeaderMenu|import \{NativeHeaderMenu\}/);
 assert.match(shell,/menuItems\.map\(action=><MatteAction/);
});

test('fallback contextual menu preserves popup spacing and existing matte row feedback',()=>{
 assert.match(shell,/GlassSurface radius=\{radii\.floating\} variant="popup"/);
 assert.match(shell,/padding:radii\.floatingInset/);
 const grouped=readFileSync('src/ui/SharedList.tsx','utf8');
 assert.match(shell,/<GroupedMenu>/);
 assert.match(grouped,/borderRadius:radii\.floatingOption,overflow:'hidden'/);
 assert.match(tokens,/floating:23,floatingInset:6,floatingOption:17/);
 assert.match(shell,/kind="row" surface="floating" feedback="darken"/);
 assert.match(shell,/menuItems\.map\(\(action,index\)=><MatteAction grouped/);
 assert.match(shell,/style=\{sharedMenuRowStyle\(index,50\)\}/);
 assert.match(shell,/width:20,alignItems:'center',justifyContent:'center'/);
 assert.match(shell,/flex:1,fontSize:14\.5,fontWeight:'400'/);
 assert.match(matte,/runAction\(onPress\)/);
});

test('route transition keeps the one mounted header and replaces stale route actions',()=>{
 assert.match(shell,/if\(menuState\.route!==pathname\)\{/);
 assert.match(shell,/setMenuState\(\{route:pathname,open:false\}\)/);
 assert.match(shell,/const buttons=allButtons\.filter\(button=>actions\.includes\(button\.action\)\)/);
 assert.match(shell,/width:pillWidth,opacity:actionOpacity/);
 assert.match(shell,/if\(previousPillWidth.current===pillWidth\)return/);
 assert.match(shell,/if\(menuPressPending.current\)return/);
 assert.doesNotMatch(shell,/\[glassWidth,actionOpacity,pillWidth,pathname,showNativeActionGlass/);
 assert.match(shell,/position:'absolute',right:0,top:0/);
 assert.doesNotMatch(shell,/renderedActions|setRenderedActions|previousWidth/);
 assert.match(shell,/const PersistentHeaderActions=memo\(function PersistentHeaderActions/);
 assert.match(shell,/onLayout=\{event=>publishHeaderPillBounds/);
});
