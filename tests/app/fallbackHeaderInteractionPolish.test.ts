import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const shell=readFileSync('src/ui/Shell.tsx','utf8');
const tokens=readFileSync('src/ui/tokens.ts','utf8');
const matte=readFileSync('src/ui/MatteAction.tsx','utf8');

test('single fallback action animates the complete capsule while its hit target remains 44pt',()=>{
 assert.match(shell,/const headerRegionScale=scale\.interpolate\(/);
 assert.match(shell,/inputRange:\[1,1\.13\],outputRange:\[1,1\.13\]/);
 assert.match(shell,/testID="header-fallback-material"/);
 assert.match(shell,/transform:actions\.length===1&&activeHeaderAction===actions\[0\]\?\[\{scale:headerRegionScale\}\]:undefined/);
 assert.match(shell,/shine=\{actions\.length===1&&activeHeaderAction===actions\[0\]\?shine:undefined\}/);
 assert.match(shell,/halo=\{actions\.length===1\}/);
 assert.match(shell,/overflow:actions\.length===1\?'visible':'hidden'/);
 assert.match(shell,/const buttonStyle=\{width:44,height:44,/);
 assert.doesNotMatch(shell,/headerGlyphScale|headerScaleX|headerScaleY/);
});

test('multi-action fallback grows a bounded 38pt visual region within the one 44pt capsule',()=>{
 assert.match(shell,/const headerPressRegionSize=Math\.floor\(HEADER_ACTION_PILL_HEIGHT\/1\.13\)/);
 assert.match(shell,/testID=\{'header-press-region-'\+action\}/);
 assert.match(shell,/width:headerPressRegionSize,height:headerPressRegionSize/);
 assert.match(shell,/transform:actions\.length>1&&activeHeaderAction===action\?\[\{scale:headerRegionScale\}\]:undefined/);
 assert.match(shell,/width:headerPressRegionSize-2,height:headerPressRegionSize-2/);
 assert.match(shell,/backgroundColor:pressOverlayFill,opacity:shine/);
 assert.match(shell,/overflow:actions\.length===1\?'visible':'hidden'/);
 assert.doesNotMatch(shell,/transform:showNativeActionGlass\?undefined:\[\{scaleX:/);
 const size=Math.floor(44/1.13);
 assert.ok(size*1.13<=44,'pressed visual remains inside capsule vertically');
});

test('fallback press lifecycle, recovery and menu toggles stay route correct',()=>{
 assert.match(shell,/queueActions:true/);
 assert.match(shell,/minimumMs:glassActionFeedbackMs,nativeImmediate:showNativeActionGlass/);
 assert.match(shell,/runAction\(\(\)=>\{if\(latestHeaderPath\.current===pathname\)handle\(action\);\}\)/);
 assert.match(shell,/if\(action==='share'\)\{release\(\);handle\(action\);return;\}/);
 assert.match(shell,/useEffect\(\(\)=>\{if\(!showNativeActionGlass\)cancelRef\.current\(\);\},\[pathname,showNativeActionGlass\]\)/);
 assert.match(shell,/setMenuState\(current=>\(\{route:pathname,open:current\.route===pathname\?!current\.open:true\}\)\)/);
 assert.doesNotMatch(shell,/consumedHeaderHold|onLongPress=\{Platform\.OS==='ios'/);
});

test('reduced-transparency iOS belongs to fallback menu rather than hybrid native MenuView',()=>{
 assert.match(shell,/const menuOpen=!showNativeActionGlass&&/);
 assert.match(shell,/menuItems\.map\(action=><MatteAction/);
 assert.doesNotMatch(shell,/<NativeHeaderMenu|import \{NativeHeaderMenu\}/);
 assert.match(shell,/<NativeAdaptiveHeader/);
});

test('fallback header menu reuses canonical popup corners and matte pressed rows',()=>{
 assert.match(shell,/GlassSurface radius=\{radii\.floating\} variant="popup"/);
 assert.match(shell,/padding:radii\.floatingInset/);
 assert.match(shell,/borderRadius:radii\.floatingOption/);
 assert.match(tokens,/floating:23,floatingInset:6,floatingOption:17/);
 assert.match(shell,/kind="row" surface="floating" feedback="darken"/);
 assert.match(shell,/justifyContent:'flex-start',flexDirection:'row',alignItems:'center'/);
 assert.match(shell,/width:20,alignItems:'center',justifyContent:'center'/);
 assert.match(shell,/flex:1,fontSize:14\.5,fontWeight:'500'/);
 assert.match(matte,/runAction\(onPress\)/);
 assert.match(shell,/testID=\{'header-menu-'\+action\.label\.toLowerCase\(\)\.replace\(\/ \/g,'-'\)\}/);
});

test('route transitions render only current actions and close prior popup',()=>{
 assert.match(shell,/if\(menuState\.route!==pathname\)\{/);
 assert.match(shell,/setMenuState\(\{route:pathname,open:false\}\)/);
 assert.match(shell,/const buttons=allButtons\.filter\(button=>actions\.includes\(button\.action\)\)/);
 assert.match(shell,/width:pillWidth,opacity:actionOpacity/);
 assert.match(shell,/position:'absolute',right:0,top:0/);
 assert.doesNotMatch(shell,/renderedActions|setRenderedActions|previousWidth/);
});

test('native host remains stable on unrelated parent scroll updates',()=>{
 assert.match(shell,/const PersistentHeaderActions=memo\(function PersistentHeaderActions/);
 assert.match(shell,/onLayout=\{event=>publishHeaderPillBounds/);
});
