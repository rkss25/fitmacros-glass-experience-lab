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
 const native=src('src/ui/NativeAdaptiveHeader.ios.tsx'),shell=src('src/ui/Shell.tsx');
 const logs=src('app/(main)/today.tsx'),insights=src('app/(main)/insights.tsx');
 assert.match(native,/const ActionIcon=action.Icon/);
 assert.match(native,/<ActionIcon size=\{18\}/);
 assert.match(native,/onPress=\{action.onPress\}/);
 assert.match(native,/role=\{action.destructive\?'destructive':undefined\}/);
 assert.match(shell,/headerSubscribers\.current\.forEach\(listener=>listener\(\)\)/);
 assert.match(shell,/subscribeHeader=\{subscribeHeader\}/);
 for(const item of ["Go to Date","Clear Day"])assert.ok(logs.includes("label:'"+item+"'"));
 assert.doesNotMatch(logs,/label:'Edit Widgets'/);
 const library=src('app/(main)/library.tsx');
 for(const [label,icon] of [["New Food","Foods"],["New Recipe","Recipes"],["New Meal","Meals"]]){
  assert.ok(library.includes("label:'"+label+"'"));
  assert.ok(library.includes("Icon:categoryIcon."+icon));
 }
 assert.doesNotMatch(library,/systemImage:'carrot'|systemImage:'fork.knife'|systemImage:'plus'/);
 assert.match(logs,/label:'Clear Day',[^\n]+destructive:true/);
 assert.match(insights,/actions=\{\['edit'\]\}/);
});
