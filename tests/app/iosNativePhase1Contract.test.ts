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
 assert.match(copy,/<FixedModal scrollToEndSignal=\{scrollRequest\} visible=\{visible\}/);
 assert.doesNotMatch(copy,/<FloatingModal/);
});
test('Settings shortcut routes to the shared former More destinations without an overlapping native modal',()=>{
 const settings=src('app/settings-hub.tsx');
 const shell=src('src/ui/Shell.tsx');
 const tabs=src('app/(main)/_layout.ios.tsx');
 assert.match(settings,/MoreSheetContent onNavigate/);
 assert.match(shell,/router\.push\('\/settings-hub'\)/);
 assert.match(tabs,/<NativeTabs.Trigger name="outlook">/);
 assert.doesNotMatch(shell,/destinationAfterDismiss|setMoreOpen|onMoreDismiss/);
});
test('iOS never starts invisible legacy tab glide while non-iOS retains it',()=>{
 const shell=src('src/ui/Shell.tsx'),metric=src('app/metric.tsx');
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.doesNotMatch(shell,/NativeScrubTabs|position\.stopAnimation\(\)/);
 assert.match(shell,/duration:285/);
 assert.match(metric,/if\(Platform.OS==='ios'\)return;/);
 assert.match(metric,/Animated\.spring\(slide/);
});
