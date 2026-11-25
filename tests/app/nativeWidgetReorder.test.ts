import test from 'node:test';
import assert from 'node:assert/strict';
import type {WidgetMetric} from '../../src/domain/types';
import {moveMetric,normalizeGoalMetrics,normalizeInsightMetrics,reorderMovableWidgets} from '../../src/ui/widgetPresets';

const goals:WidgetMetric[]=['calories','protein','carbohydrates','total_fat','water'];
const insights:WidgetMetric[]=['streak','calories','combined_macros','protein','water','weight'];

test('native downward drag uses SwiftUI pre-removal destination including the end',()=>{
 assert.deepEqual(reorderMovableWidgets(goals,goals.slice(1),[0],4,'goals'),
  ['calories','carbohydrates','total_fat','water','protein']);
 assert.deepEqual(reorderMovableWidgets(goals,goals.slice(1),[0],2,'goals'),
  ['calories','carbohydrates','protein','total_fat','water']);
});
test('native upward drag cannot displace pinned Calories',()=>{
 assert.deepEqual(reorderMovableWidgets(goals,goals.slice(1),[3],0,'goals'),
  ['calories','water','protein','carbohydrates','total_fat']);
});
test('native Insights drag preserves both locked rows and every metric',()=>{
 assert.deepEqual(reorderMovableWidgets(insights,insights.slice(2),[3],0,'insights'),
  ['streak','calories','weight','combined_macros','protein','water']);
});
test('multiple native indices preserve their relative order and do not duplicate metrics',()=>{
 assert.deepEqual(reorderMovableWidgets(goals,goals.slice(1),[2,0],4,'goals'),
  ['calories','carbohydrates','water','protein','total_fat']);
});
test('stale native events after an add, remove or reorder leave the new draft intact',()=>{
 const added=normalizeGoalMetrics([...goals,'fiber']);
 const removed=goals.filter(metric=>metric!=='protein');
 const moved=moveMetric(goals,'water',-1,'goals');
 for(const draft of [added,removed,moved]){
  assert.equal(reorderMovableWidgets(draft,goals.slice(1),[0],3,'goals'),draft);
 }
});
test('invalid, repeated or out-of-range native indices and destination are rejected',()=>{
 for(const [indices,destination] of [[[],1],[[0,0],2],[[-1],1],[[4],1],[[0.5],1],[[0],5],[[0],-1],[[0],0.5],[[0],NaN]] as [number[],number][]){
  assert.equal(reorderMovableWidgets(goals,goals.slice(1),indices,destination,'goals'),goals);
 }
});
test('no-op native drag preserves identity; reordering does not mutate the original draft',()=>{
 const snapshot=[...goals];
 assert.equal(reorderMovableWidgets(goals,goals.slice(1),[0],1,'goals'),goals);
 reorderMovableWidgets(goals,goals.slice(1),[0],4,'goals');
 assert.deepEqual(goals,snapshot);
});
test('native reordered draft survives existing save normalization and accessibility moves stay bounded',()=>{
 const next=reorderMovableWidgets(insights,insights.slice(2),[3],0,'insights');
 assert.deepEqual(normalizeInsightMetrics(next),next);
 assert.deepEqual(moveMetric(next,'weight',-1,'insights'),next);
 assert.deepEqual(moveMetric(next,'calories',1,'insights'),next);
 const nextGoals=reorderMovableWidgets(goals,goals.slice(1),[3],0,'goals');
 assert.deepEqual(normalizeGoalMetrics(nextGoals),nextGoals);
 assert.deepEqual(moveMetric(nextGoals,'water',-1,'goals'),nextGoals);
});
