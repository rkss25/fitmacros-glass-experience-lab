import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('supported native iOS owns the SwiftUI ellipsis inside exactly one glass capsule',()=>{
 const shell=src('src/ui/Shell.tsx');
 const swift=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(swift,/<Menu key=\{item\.id\} label=\{glyph\}/);
 assert.match(swift,/menuStyle\('button'\),menuIndicator\('hidden'\)/);
 assert.match(swift,/glassEffect\(\{shape:'capsule'/);
 assert.equal((swift.match(/glassEffect\(/g)||[]).length,1);
 assert.doesNotMatch(swift,/GlassEffectContainer|buttonStyle\('glass'\)/);
 assert.doesNotMatch(shell,/<NativeHeaderMenu key=\{action\}/);
});
test('native action list follows header registration and retains original behavior',()=>{
 const native=src('src/ui/NativeHeaderMenu.tsx'),shell=src('src/ui/Shell.tsx');
 const logs=src('app/(main)/today.tsx'),insights=src('app/(main)/insights.tsx');
 assert.match(native,/id:String\(index\),title:item\.label/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/item\.destructive\?\{attributes:\{destructive:true\}\}/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/event\.nativeEvent\.event/);
 assert.match(native,/onPress:item\.onPress/);
 assert.match(shell,/headerSubscribers\.current\.forEach\(listener=>listener\(\)\)/);
 assert.match(shell,/subscribeHeader=\{subscribeHeader\}/);
 for(const item of ["Go to Date","Clear Day"])assert.ok(logs.includes("label:'"+item+"'"));
 assert.doesNotMatch(logs,/label:'Edit Widgets'/);
 const library=src('app/(main)/library.tsx');
 for(const item of ["New Food","New Recipe","New Meal"])assert.ok(library.includes("label:'"+item+"'"));
 assert.match(logs,/label:'Clear Day',[^\n]+destructive:true/);
 assert.match(insights,/actions=\{\['edit'\]\}/);
});
test('all fallback platforms including reduced-transparency iOS use the same React Native popup',()=>{
 const shell=src('src/ui/Shell.tsx');
 assert.match(shell,/const menuOpen=!showNativeActionGlass&&/);
 assert.match(shell,/testID="header-context-menu"/);
 assert.match(shell,/<GlassSurface radius=\{radii.floating\} variant="popup"/);
 assert.match(shell,/menuItems\.map\(action=><MatteAction/);
 assert.match(shell,/kind="row" surface="floating" feedback="darken"/);
 assert.match(shell,/setMenuState\(\{route:pathname,open:false\}\);action\.onPress\(\)/);
 assert.match(shell,/setMenuState\(current=>\(\{route:pathname,open:current\.route===pathname\?!current\.open:true\}\)\)/);
});
