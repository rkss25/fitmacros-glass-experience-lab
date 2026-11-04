import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('fallback glass grows and shines instead of moving vertically',()=>{
 const hook=src('src/ui/usePressPop.ts');
 const motion=src('src/ui/interactionMotion.ts');
 assert.match(motion,/export const glassActionFeedbackMs=190/);
 const glass=src('src/ui/GlassSurface.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(hook,/scale/);
 assert.match(hook,/shine/);
 assert.doesNotMatch(hook,/translateY|\blift\b/);
 assert.match(glass,/shine=\{shine\}/);
 assert.match(glass,/minimumMs:glassActionFeedbackMs,nativeImmediate:canNativeGlass&&!reducedTransparency/);
 assert.match(glass,/transform:canNativeGlass&&!reducedTransparency\?undefined:/);
 assert.match(hook,/nativeImmediate=Platform\.OS==='ios'/);
 assert.match(hook,/reduced\.current\|\|nativeImmediate\?0:/);
 assert.match(glass,/transform:canNativeGlass&&!reducedTransparency\?undefined:/);
 assert.match(glass,/scale:wide\?subtleScale:scale/);
 assert.doesNotMatch(shell,/translateY:plusLift|translateY:lift/);
});
test('matte content and period navigator share the same bright card surface',()=>{
 const tokens=src('src/ui/tokens.ts');
 const metric=src('app/metric.tsx');
 const pill=src('src/ui/PeriodNavPill.tsx');
 assert.match(tokens,/cardFill='#FFFFFF'/);
 assert.match(tokens,/flatTrackFill=cardFill/);
 assert.match(metric,/backgroundColor:flatTrackFill/);
 assert.match(pill,/flatCardSurface/);
});
test('the food log goal detail is a real fixed modal and not a floating overlay',()=>{
 const goal=src('src/ui/GoalWeekSheet.tsx');
 assert.match(goal,/<FixedModal visible/);
 assert.match(goal,/testID="week-detail-fixed-modal"/);
 assert.doesNotMatch(goal,/<FloatingModal|week-detail-floating/);
});
test('matte widgets and meal entries dim on contact and meal rows expose long press',()=>{
 const tile=src('src/ui/MetricTile.tsx');
 const section=src('src/ui/MealSection.tsx');
 assert.match(tile,/useMattePress/);
 assert.match(section,/holdTimer|onPressIn=/);
 assert.match(section,/colors\.cardPressed/);
});
test('anchored floating menus spring in place with a brief scale bloom',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(modal,/appearScale/);
 assert.match(modal,/scale:appearScale/);
});
