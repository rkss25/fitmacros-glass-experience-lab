import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const shell=readFileSync('src/ui/Shell.tsx','utf8');
const tokens=readFileSync('src/ui/tokens.ts','utf8');
const matte=readFileSync('src/ui/MatteAction.tsx','utf8');

test('fallback header animates its full action region and bloom within one stable capsule',()=>{
 assert.match(shell,/const headerRegionScale=scale\.interpolate\(/);
 assert.match(shell,/outputRange:\[1,1\.13\]/);
 assert.match(shell,/queueActions:true/);
 assert.match(shell,/minimumMs:glassActionFeedbackMs,nativeImmediate:showNativeActionGlass/);
 assert.match(shell,/actions\.length>1&&activeHeaderAction===action/);
 assert.match(shell,/runAction\(\(\)=>\{if\(latestHeaderPath\.current===pathname\)handle\(action\);\}\)/);
 assert.match(shell,/if\(action==='share'\)\{release\(\);handle\(action\);return;\}/);
 assert.match(shell,/shine=\{actions\.length===1\?shine:undefined\}/);
 assert.match(shell,/testID=\{'header-press-region-'\+action\}/);
 assert.match(shell,/transform:activeHeaderAction===action\?\[\{scale:headerRegionScale\}\]/);
 assert.match(shell,/backgroundColor:pressOverlayFill,opacity:shine/);
 assert.doesNotMatch(shell,/headerGlyphScale|headerScaleX|headerScaleY/);
 assert.doesNotMatch(shell,/transform:showNativeActionGlass\?undefined:\[\{scaleX:/);
});
test('fallback header menu reuses canonical popup corner and inset tokens',()=>{
 assert.match(shell,/GlassSurface radius=\{radii\.floating\} variant="popup"/);
 assert.match(shell,/padding:radii\.floatingInset/);
 assert.match(shell,/borderRadius:radii\.floatingOption/);
 assert.match(tokens,/floating:23,floatingInset:6,floatingOption:17/);
});
test('fallback popup rows share canonical matte dwell and fixed icon/label alignment',()=>{
 assert.match(shell,/menuItems\.map\(action=><MatteAction/);
 assert.match(shell,/kind="row" surface="floating" feedback="darken"/);
 assert.match(shell,/justifyContent:'flex-start',flexDirection:'row',alignItems:'center'/);
 assert.match(shell,/width:20,alignItems:'center',justifyContent:'center'/);
 assert.match(shell,/flex:1,fontSize:14\.5,fontWeight:'500'/);
 assert.match(matte,/runAction\(onPress\)/);
});
test('route transitions close fallback menu without restoring stale popup on return',()=>{
 assert.match(shell,/if\(menuState\.route!==pathname\)\{/);
 assert.match(shell,/setMenuState\(\{route:pathname,open:false\}\)/);
 assert.doesNotMatch(shell,/useEffect\(\(\)=>\{\s*setMenuState\(/);
});
test('fallback menu keeps original actions and test IDs while native header stays unchanged',()=>{
 assert.match(shell,/testID=\{'header-menu-'\+action\.label\.toLowerCase\(\)\.replace\(\/ \/g,'-'\)\}/);
 assert.match(shell,/onPress=\{\(\)=>\{setMenuState\(\{route:pathname,open:false\}\);action\.onPress\(\);\}\}/);
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(shell,/<NativeHeaderMenu key=\{action\}/);
});


test('fallback capsule always renders current-route actions, including interrupted springs',()=>{
 assert.match(shell,/const buttons=allButtons.filter\(button=>actions.includes\(button.action\)\)/);
 assert.match(shell,/width:pillWidth,opacity:actionOpacity/);
 assert.match(shell,/position:'absolute',right:0,top:0/);
 assert.doesNotMatch(shell,/renderedActions|setRenderedActions|previousWidth/);
});

test('native header host stays stable during parent scroll redraws',()=>{
 assert.match(shell,/const PersistentHeaderActions=memo\(function PersistentHeaderActions/);
 assert.match(shell,/onLayout=\{event=>publishHeaderPillBounds/);
});
