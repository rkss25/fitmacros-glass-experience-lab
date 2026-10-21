import assert from 'node:assert/strict';
import {test} from 'node:test';
import {moveDate,moveWeekKeepingWeekday,startOfWeek,weekdayIndex,weekDates} from '../../src/ui/weekCalendar';
test('weekly pager retains weekday over year and month boundaries',()=>{
 assert.equal(startOfWeek('2026-10-20'),'2026-10-19');
 assert.deepEqual(weekDates('2026-10-20'),['2026-10-19','2026-10-20','2026-10-21','2026-10-22','2026-10-23','2026-10-24','2026-10-25']);
 assert.equal(moveWeekKeepingWeekday('2026-10-22',-1),'2026-10-15');
 assert.equal(moveWeekKeepingWeekday('2026-01-01',-1),'2025-12-25');
 assert.equal(weekdayIndex(moveWeekKeepingWeekday('2026-01-01',-1)),weekdayIndex('2026-01-01'));
 assert.equal(moveDate('2024-03-01',-1),'2024-02-29');
});
