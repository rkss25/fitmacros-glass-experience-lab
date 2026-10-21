import test from 'node:test';
import assert from 'node:assert/strict';
import {defaultGoalMetrics,defaultInsightMetrics,normalizeGoalMetrics,normalizeInsightMetrics,moveMetric} from '../../src/ui/widgetPresets';
import {headerTransition} from '../../src/ui/headerTransition';

test('Food Logs goals stay nutrition-only, including migration of the bad combined preset',()=>{
 assert.deepEqual(normalizeGoalMetrics(['streak','calories','combined_macros','protein','carbohydrates','total_fat','water']),defaultGoalMetrics);
 assert.ok(!normalizeGoalMetrics().includes('streak' as never));
 assert.equal(defaultInsightMetrics[0],'streak');
 assert.equal(defaultInsightMetrics[1],'calories');
});
test('Insights lock Streak and Calories, but allow every other widget to move',()=>{
 const items=normalizeInsightMetrics(['protein','water','calories','streak','combined_macros']);
 assert.deepEqual(items.slice(0,2),['streak','calories']);
 assert.deepEqual(moveMetric(items,'streak',2,'insights'),items);
 assert.equal(moveMetric(items,'water',-1,'insights')[2],'water');
 assert.deepEqual(normalizeInsightMetrics(['calories','protein','weight','entries']),defaultInsightMetrics);
});
test('compact header date never overlaps visible weekly navigation and returns on scroll up',()=>{
 for(const y of [0,35,65,95,120,130,145,160,200]){
  const t=headerTransition(y);
  assert.ok(!(t.weeklyOpacity>0&&t.dateOpacity>0),'overlap at '+y);
 }
 assert.equal(headerTransition(0).dateOpacity,0);
 assert.equal(headerTransition(0).weeklyOpacity,1);
 assert.equal(headerTransition(180).weeklyOpacity,0);
 assert.equal(headerTransition(180).dateOpacity,1);
});
