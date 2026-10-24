import test from 'node:test';
import assert from 'node:assert/strict';
import type {LogEntry} from '../../src/domain/types';
import {metricDaily} from '../../src/ui/metricMath';
import {monthCells} from '../../src/ui/monthCalendarMath';

test('monthly destination calendar renders only required 4, 5 or 6 weeks',()=>{
 assert.equal(monthCells('2021-02').length,28);
 assert.equal(monthCells('2026-10').length,35);
 assert.equal(monthCells('2020-08').length,42);
 assert.equal(monthCells('2026-10')[0],'2026-09-28');
 assert.equal(monthCells('2026-10').at(-1),'2026-11-01');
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
