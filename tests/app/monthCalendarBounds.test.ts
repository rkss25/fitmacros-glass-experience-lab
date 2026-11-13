import test from 'node:test';
import assert from 'node:assert/strict';
import {CALENDAR_MIN_DAY,CALENDAR_MAX_DAY,calendarBounds,clampCalendarMonth,monthCells,shiftMonth,wheelIndexAt,isRealCalendarDay} from '../../src/ui/monthCalendarMath';

test('shared date calendars use one 1900–2100 browsing envelope',()=>{
 const all=calendarBounds();
 assert.deepEqual(all,{minDay:CALENDAR_MIN_DAY,maxDay:CALENDAR_MAX_DAY,minMonth:'1900-01',maxMonth:'2100-12'});
 assert.deepEqual(calendarBounds('2026-11-10','2027-01-18'),{
  minDay:'2026-11-10',maxDay:'2027-01-18',minMonth:'2026-11',maxMonth:'2027-01'
 });
 assert.equal(clampCalendarMonth('1800-03',all.minMonth,all.maxMonth),'1900-01');
 assert.equal(clampCalendarMonth('2101-01',all.minMonth,all.maxMonth),'2100-12');
});
test('month calendar has 42 true date-only cells through year and leap boundaries',()=>{
 for(const month of ['1900-02','2000-02','2026-11','2100-12']){
  const days=monthCells(month);
  assert.equal(days.length,42);
  assert.equal(new Set(days).size,42);
  assert.ok(/^\d{4}-\d{2}$/.test(shiftMonth(month,1)));
 }
 assert.ok(monthCells('2000-02').includes('2000-02-29'));
 assert.ok(!monthCells('1900-02').includes('1900-02-29'));
});
test('DOB and other date-only fields cannot accept impossible Gregorian dates',()=>{
 assert.equal(isRealCalendarDay('2026-02-29'),false);
 assert.equal(isRealCalendarDay('2000-02-29'),true);
 assert.equal(isRealCalendarDay('1900-02-29'),false);
 assert.equal(isRealCalendarDay('2026-11-13'),true);
 assert.equal(isRealCalendarDay('2026-04-31'),false);
 assert.equal(isRealCalendarDay('2026-11-3'),false);
});
test('month/year wheel reaches last valid entry and never emits out-of-range indexes',()=>{
 assert.equal(wheelIndexAt(0,44,201),0);
 assert.equal(wheelIndexAt(200*44,44,201),200);
 assert.equal(wheelIndexAt(999999,44,201),200);
 assert.equal(wheelIndexAt(-1,44,12),0);
 assert.equal(wheelIndexAt(11*44,44,12),11);
 assert.equal(wheelIndexAt(40,44,0),0);
});
