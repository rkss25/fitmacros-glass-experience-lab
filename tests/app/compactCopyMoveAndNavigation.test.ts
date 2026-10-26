import test from 'node:test';
import assert from 'node:assert/strict';
import type {LogEntry} from '../../src/domain/types';
import {metricDaily} from '../../src/ui/metricMath';
import {monthCells} from '../../src/ui/monthCalendarMath';

test('monthly destination calendar always renders six Mon–Sun rows with real adjacent-month dates',()=>{
 for(const month of ['2021-02','2026-10','2020-08','2026-11','2026-12']){
  const dates=monthCells(month);
  assert.equal(dates.length,42,month);
  assert.equal(new Date(dates[0]+'T12:00:00Z').getUTCDay(),1,month+' starts on Monday');
  for(let i=1;i<dates.length;i++){
   assert.equal(Date.parse(dates[i]+'T12:00:00Z')-Date.parse(dates[i-1]+'T12:00:00Z'),
    86400000,month+' date sequence');
  }
 }
 assert.equal(monthCells('2026-10')[0],'2026-09-28');
 assert.equal(monthCells('2026-10').at(-1),'2026-11-08');
 assert.equal(monthCells('2026-11')[0],'2026-10-26');
 assert.equal(monthCells('2026-11').at(-1),'2026-12-06');
 assert.equal(monthCells('2026-12')[0],'2026-11-30');
});

test('indexed streak preserves daily values and resets at logging gaps',()=>{
 const entries=['2026-01-04','2026-01-05','2026-01-06','2026-01-09']
  .map((date,i)=>({date,id:String(i)})) as LogEntry[];
 const score=(date:string)=>metricDaily(entries,'streak',date,72).value;
 assert.equal(score('2026-01-04'),1);
 assert.equal(score('2026-01-05'),2);
 assert.equal(score('2026-01-06'),3);
 assert.equal(score('2026-01-07'),0);
 assert.equal(score('2026-01-09'),1);
 const appended=[...entries,{date:'2026-01-10',id:'new'} as LogEntry];
 assert.equal(metricDaily(appended,'streak','2026-01-10',72).value,2);
 assert.equal(score('2026-01-09'),1);
});
