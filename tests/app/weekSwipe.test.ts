import assert from 'node:assert/strict';
import test from 'node:test';
import {swipeWeekDecision} from '../../src/ui/weekSwipe';
test('a left gesture commits the following week on the same weekday',()=>{
 assert.deepEqual(swipeWeekDecision('2026-10-21',-170,-.3,340),
  {delta:1,selected:'2026-10-28'});
 assert.deepEqual(swipeWeekDecision('2026-10-19',170,.2,340),
  {delta:-1,selected:'2026-10-12'});
});
test('a cancelled or vertical gesture preserves the actual selected date',()=>{
 assert.deepEqual(swipeWeekDecision('2026-10-21',12,.1,340),
  {delta:0,selected:'2026-10-21'});
 assert.deepEqual(swipeWeekDecision('2026-10-21',0,1,340),
  {delta:0,selected:'2026-10-21'});
});
test('a short decisive flick navigates across year boundaries',()=>{
 assert.deepEqual(swipeWeekDecision('2026-01-01',15,.7,340),
  {delta:-1,selected:'2025-12-25'});
});
