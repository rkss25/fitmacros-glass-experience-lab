import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('matte card recovery belongs to one shared controller, not individual tile effects',()=>{
 const hook=source('src/ui/useMattePress.ts');
 const tiles=source('src/ui/MetricTile.tsx');
 const action=source('src/ui/MatteAction.tsx');
 assert.match(hook,/const cancel=useCallback/);
 assert.match(hook,/orphanTimer\.current=setTimeout/);
 assert.match(hook,/AppState\.addEventListener\('change'/);
 assert.match(hook,/document\.addEventListener\('visibilitychange'/);
 assert.match(hook,/release\(\); \/\/ Recover even when native Pressable omitted/);
 assert.match(hook,/if\(actionTimers\.current\.size>0\)return/);
 assert.match(hook,/selected\?pressedColor:mode==='selection'\?restColor:/);
 assert.equal((tiles.match(/onTouchCancel=\{cancel\}/g)||[]).length,2);
 assert.match(action,/onTouchCancel=\{tap\?cancel:undefined\}/);
 assert.doesNotMatch(tiles,/AppState|orphanTimer|setTimeout\(/);
 assert.doesNotMatch(action,/AppState|orphanTimer/);
});
test('glass actions retain native material, bounded growth and interruption recovery',()=>{
 const press=source('src/ui/usePressPop.ts');
 const glass=source('src/ui/GlassSurface.tsx');
 const plus=source('src/ui/LiquidPlusAction.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(press,/AppState\.addEventListener\('change'/);
 assert.match(press,/release\(\); \/\/ Restore after an action even if Pressable omitted/);
 assert.match(glass,/nativeGrowth:!canNativeGlass\|\|reducedTransparency,onRest:/);
 assert.match(glass,/onTouchCancel=\{\(\)=>\{cancel\(\);grow\(false\);/);
 assert.match(glass,/outputRange:\[1,1\.03\]/);
 assert.match(plus,/<NativeLiquidButton testID=\{testID\}/);
 assert.match(plus,/onTouchCancel=\{\(\)=>\{cancel\(\);consumedHold\.current=false;/);
 assert.match(source('src/ui/NativeLiquidButton.ios.tsx'),/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(shell,/transform:showNativeActionGlass\?undefined:/);
 assert.doesNotMatch(plus,/smallNativeGrowth/);
 assert.match(shell,/onTouchCancel=\{\(\)=>\{consumedHeaderHold\.current=null;cancel\(\);\}\}/);
 assert.doesNotMatch(shell,/opacity:showNativeActionGlass\?0/);
});
test('Batch 1 leaves navigation, period design and native dependency boundaries intact',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 const period=source('src/ui/NativePeriodTabs.ios.tsx');
 assert.doesNotMatch(tabs,/<NativeTabs.BottomAccessory>/);
 assert.match(tabs,/<NativeTabs.Trigger name="log-food-action" prominent disabled/);
 assert.match(tabs,/name="today"/);
 assert.match(period,/ExpoSegmentedControl/);
 assert.match(tabs,/assets\/nav\/notebook-pen\.png/);
 assert.match(source('package.json'),/"expo": "~58\.0\.21"/);
});
