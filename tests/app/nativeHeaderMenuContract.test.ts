import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('native iOS retains system-owned menu trigger and shared action registration',()=>{
 const shell=src('src/ui/Shell.tsx'),swift=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(swift,/<Menu key=\{item.id\}/);
 assert.match(swift,/onPress=\{action.onPress\}/);
 assert.doesNotMatch(swift,/useMattePress|setTimeout/);
});
test('native action list follows header registration and retains original behavior',()=>{
 const native=src('src/ui/NativeAdaptiveHeader.ios.tsx'),shell=src('src/ui/Shell.tsx');
 const logs=src('app/(main)/today.tsx'),insights=src('app/(main)/insights.tsx');
 assert.match(native,/systemImage=\{action.systemImage\}/);
 assert.match(native,/label=\{action.label\}/);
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
 assert.equal((library.match(/systemImage:/g)||[]).length,0);
 // All three Library actions use native Image assets from the matching Lucide paths.
 assert.match(native,/action.nativeAssetName\?/);
 assert.match(native,/<Label title=\{action.label\} icon=\{menuGlyph/);
 assert.match(native,/<Image assetName=\{assetName\} size=\{20\}/);
 assert.doesNotMatch(native,/menuGlyph=\(Icon:LucideIcon|action.Icon\?/);
 const assets=src('src/ui/nativeMenuGlyphAssets.ts');
 for(const asset of ['apple','cookingPot','utensilsCrossed','calendarDays','copy','trash2'])
  assert.ok(assets.includes(asset+':\x27FMMenu'));
 assert.match(library,/nativeAssetName:nativeMenuGlyphAssets.apple/);
 assert.match(library,/nativeAssetName:nativeMenuGlyphAssets.cookingPot/);
 assert.match(library,/nativeAssetName:nativeMenuGlyphAssets.utensilsCrossed/);
 assert.match(logs,/nativeAssetName:nativeMenuGlyphAssets.calendarDays/);
 assert.match(logs,/nativeAssetName:nativeMenuGlyphAssets.copy/);
 assert.match(logs,/nativeAssetName:nativeMenuGlyphAssets.trash2/);
 assert.match(logs,/label:'Clear Day',[\s\S]+?destructive:true/);
 assert.match(insights,/actions=\{\[active==='insights'\?'edit':'configure'\]\}/);
});
