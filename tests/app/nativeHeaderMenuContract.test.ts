import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('native ellipsis is a SwiftUI-backed Menu with a bounded trigger inside existing glass',()=>{
 const native=src('src/ui/NativeHeaderMenu.tsx'),shell=src('src/ui/Shell.tsx');
 assert.match(native,/import \{NativeActionMenu\} from '.\/NativeActionMenu'/);
 assert.match(native,/<NativeActionMenu/);
 assert.match(native,/testID="native-header-context-menu-trigger"/);
 assert.match(native,/style=\{\{width:44,height:44,/);
 assert.doesNotMatch(native,/<GlassSurface|<Modal|<Animated.View|glassEffect/);
 assert.match(shell,/\(action==='more'\|\|action==='create'\)&&Platform.OS==='ios'\?/);
 assert.match(shell,/<NativeHeaderMenu key=\{action\} items=\{menuItems\} trigger=\{action==='create'\?'create':'more'\}\/>/);
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(src('src/ui/NativeAdaptiveHeader.ios.tsx'),/glassEffect\(\{shape:'capsule'/);
 assert.doesNotMatch(src('src/ui/NativeAdaptiveHeader.ios.tsx'),/GlassEffectContainer/);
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
 assert.match(logs,/label:'Clear Day',onPress:[^\n]+destructive:true/);
 assert.match(insights,/actions=\{\['edit'\]\}/);
});
test('non-iOS keeps the existing React Native contextual popup',()=>{
 const shell=src('src/ui/Shell.tsx');
 assert.match(shell,/const menuOpen=Platform.OS!=='ios'&&/);
 assert.match(shell,/testID="header-context-menu"/);
 assert.match(shell,/<GlassSurface radius=\{radii.floating\} variant="popup"/);
 assert.match(shell,/menuItems\.map\(action=><MatteAction/);
 assert.match(shell,/kind="row" surface="floating" feedback="darken"/);
 assert.match(shell,/setMenuState\(\{route:pathname,open:false\}\);action\.onPress\(\)/);
});
