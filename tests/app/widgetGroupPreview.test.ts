import test from 'node:test';
import assert from 'node:assert/strict';
import {widgetGroupPreview} from '../../src/ui/widgetGroupPreview';

test('collapsed group reports active count and first three metric names with ellipsis',()=>{
 const preview=widgetGroupPreview(['protein','carbohydrates','total_fat','water'],['protein','water']);
 assert.equal(preview.activeCount,2);
 assert.equal(preview.totalCount,4);
 assert.deepEqual(preview.names,['protein','water','carbohydrates']);
 assert.equal(preview.overflow,true);
});
test('short or empty group is informative without extra punctuation',()=>{
 assert.deepEqual(widgetGroupPreview(['calories'],['calories']),{
  activeCount:1,totalCount:1,names:['calories'],overflow:false
 });
 assert.deepEqual(widgetGroupPreview([],[]),{
  activeCount:0,totalCount:0,names:[],overflow:false
 });
});
