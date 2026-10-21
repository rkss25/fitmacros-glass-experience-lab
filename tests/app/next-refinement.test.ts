import test from 'node:test';
import assert from 'node:assert/strict';
import {moveWeekKeepingWeekday,weekdayIndex,weekDates} from '../../src/ui/weekCalendar';
import {macroDistribution,entriesInRange,chartIntervals} from '../../src/ui/widgetMath';
import {nutrientKeys,type Nutrients,type LogEntry} from '../../src/domain/types';
import {normalizeGoalMetrics,normalizeInsightMetrics,moveMetric} from '../../src/ui/widgetPresets';

test('weekly navigation changes the authoritative selected date, not only weekday highlight',()=>{
 const prior='2026-10-21';
 const next=moveWeekKeepingWeekday(prior,-1);
 assert.equal(next,'2026-10-14');assert.equal(weekdayIndex(next),weekdayIndex(prior));
 assert.equal(weekDates(next)[weekdayIndex(next)],next);
});
test('the two managers retain different locked metric positions and arrow boundaries',()=>{
 assert.deepEqual(normalizeGoalMetrics(['water','protein']),['calories','water','protein']);
 assert.deepEqual(moveMetric(['calories','water','protein'],'water',-1,'goals'),['calories','water','protein']);
 assert.deepEqual(normalizeInsightMetrics(['water','protein']).slice(0,2),['streak','calories']);
 assert.deepEqual(moveMetric(['streak','calories','water'],'water',-1,'insights'),['streak','calories','water']);
});
const entry=(day:string,p:number|null,c:number|null,f:number|null):LogEntry=>{
 const nutrients=Object.fromEntries(nutrientKeys.map(k=>[k,null])) as Nutrients;
 nutrients.protein=p;nutrients.carbohydrates=c;nutrients.total_fat=f;
 return {id:day,foodId:'test',foodName:'Test food',date:day,meal:'Breakfast',grams:100,nutrients,createdAt:0};
};
test('seven daily macro stacks retain calendar order and kcal contributions',()=>{
 const days=weekDates('2026-10-21');
 const rows=[entry(days[0]!,10,20,5),entry(days[2]!,5,10,2),entry(days[2]!,5,0,3)];
 const stacks=days.map(day=>macroDistribution(entriesInRange(rows,day,day)));
 assert.equal(stacks.length,7);
 assert.deepEqual(stacks[0]?.kcal,[40,80,45]);
 assert.deepEqual(stacks[2]?.kcal,[40,40,45]);
 assert.equal(stacks[1]?.total,0);
});
test('chart intervals keep weekly Monday-first and stable monthly bounds',()=>{
 const w=chartIntervals('2026-10-21','Weekly');assert.equal(w[0]?.start,'2026-10-19');
 const m=chartIntervals('2026-10-21','Monthly');assert.equal(m.length,31);
});
