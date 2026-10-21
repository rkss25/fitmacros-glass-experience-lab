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
test('compact date appears only when the naturally scrolling calendar is under the header',()=>{
 for(const y of [0,35,65,84,95,115,118]){
  assert.equal(headerTransition(y).dateOpacity,0,'too early at '+y);
  assert.equal(headerTransition(y).showCompactDate,false);
 }
 for(const y of [120,130,145,160,200]){
  assert.ok(headerTransition(y).dateOpacity>0,'hidden at '+y);
  assert.equal(headerTransition(y).showCompactDate,true);
 }
 assert.equal(headerTransition(0).dateOpacity,0);
 assert.equal(headerTransition(180).dateOpacity,1);
});

test('Food Logs always pins Calories first, including migrated layouts missing Calories',()=>{
 assert.deepEqual(normalizeGoalMetrics(['protein','water']),['calories','protein','water']);
 assert.deepEqual(normalizeGoalMetrics(['water','calories','protein']),['calories','water','protein']);
 assert.deepEqual(normalizeGoalMetrics([]),['calories']);
 assert.deepEqual(moveMetric(['calories','protein','water'],'calories',2,'goals'),['calories','protein','water']);
 assert.deepEqual(moveMetric(['calories','protein','water'],'protein',-1,'goals'),['calories','protein','water']);
 assert.deepEqual(moveMetric(['calories','protein','water'],'water',-1,'goals'),['calories','water','protein']);
});
