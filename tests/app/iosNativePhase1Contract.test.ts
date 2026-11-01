import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('native fixed sheet consumers retain content through UIKit dismissal',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(modal,/export function useFixedModalRetention<T>/);
 assert.match(modal,/Platform.OS==='ios'\?retained:current/);
 assert.match(modal,/if\(Platform.OS==='ios'&&current===null\)setRetained\(null\)/);
 assert.match(modal,/onDismiss=\{Platform.OS==='ios'\?reportDismiss:undefined\}/);
 for(const file of ['src/ui/WidgetManager.tsx','src/ui/GoalWeekSheet.tsx','src/ui/FoodDetailsSheet.tsx']){
  const consumer=src(file);
  assert.match(consumer,/useFixedModalRetention/);
  assert.match(consumer,/onDismissComplete=/);
 }
 const today=src('app/(main)/today.tsx'),copy=src('src/ui/MealDestinationSheet.tsx');
 assert.match(today,/useFixedModalRetention\(copyMealChoice\)/);
 assert.match(today,/useFixedModalRetention\(moveChoice\)/);
 assert.match(copy,/<FloatingModal variant="bottom-task" visible=\{visible\} onDismissComplete=\{onDismissComplete\}/);
});
test('native More presentation and destination routing do not overlap',()=>{
 const shell=src('src/ui/Shell.tsx');
 assert.match(shell,/destinationAfterDismiss\.current=route/);
 assert.match(shell,/if\(destination\)router\.push\(destination\)/);
 assert.match(shell,/onDismissComplete=\{onMoreDismiss\}/);
 assert.match(shell,/returnAfterPop\.current=true/);
 assert.match(shell,/\},230\)/);
 assert.match(shell,/else\{setMoreOpen\(false\);router\.push\(route\);\}/);
});
test('iOS never starts invisible legacy tab glide while non-iOS retains it',()=>{
 const shell=src('src/ui/Shell.tsx'),metric=src('app/metric.tsx');
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.doesNotMatch(shell,/NativeScrubTabs|position\.stopAnimation\(\)/);
 assert.match(shell,/duration:285/);
 assert.match(metric,/if\(Platform.OS==='ios'\)return;/);
 assert.match(metric,/Animated\.spring\(slide/);
});
