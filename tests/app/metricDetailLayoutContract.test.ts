import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(file:string)=>readFileSync(file,'utf8');

test('Food Logs metric detail chart measures the card rather than clipping to a 255px chart',()=>{
 const s=src('src/ui/GoalWeekSheet.tsx');
 assert.match(s,/const \[chartCardHeight,setChartCardHeight\]=useState\(0\)/);
 assert.match(s,/const chartHeight=chartCardHeight>0\?Math\.max\(145,chartCardHeight-18\):minimumChartHeight/);
 assert.match(s,/const measured=Math\.round\(event\.nativeEvent\.layout\.height\)/);
 assert.match(s,/setChartCardHeight\(previous=>previous===measured\?previous:measured\)/);
 assert.match(s,/padding:9,flex:1,minHeight:minimumChartHeight\+18/);
 assert.match(s,/height=\{chartHeight\}/);
 assert.doesNotMatch(s,/minHeight:chartHeight\+18|padding:9,flex:1,minHeight:chartHeight/);
 assert.match(s,/<View testID="week-consumed-goal"/);
 assert.match(s,/<View testID="week-meal-legend"/);
 assert.match(s,/<View testID="week-chart-card"/);
 assert.match(s,/<PeriodNavPill testID="week-navigation-pill"/);
});
test('nutrient math, seven-day bar selection, existing chart owner and modal header remain intact',()=>{
 const s=src('src/ui/GoalWeekSheet.tsx');
 assert.match(s,/const goal=dailyGoal\(state\.targets,metric,selected\)/);
 assert.match(s,/const weekDays=Array\.from\(\{length:7\}/);
 assert.match(s,/active\.known&&!active\.partial&&active\.total>0/);
 assert.match(s,/stacks=\{data\.map\(item=>item\.parts\.map\(part=>part\.value\)\)\}/);
 assert.match(s,/onSelect=\{i=>\{if\(data\[i\]\?\.known&&!data\[i\]\?\.future\)setSelected\(data\[i\]!\.date\);\}\}/);
 assert.match(s,/rightAction="none" dismissLabel="Close" scrollContent=\{false\}/);
 const chart=src('src/ui/TrendChart.tsx');
 assert.match(chart,/export function TrendChart/);
 assert.match(chart,/testID="chart-goal-line"/);
 assert.match(chart,/testID="chart-x-axis-baseline"/);
});
test('Copy/Move helper stays in the destination selector group, not a separate layout section',()=>{
 const s=src('src/ui/MealDestinationSheet.tsx');
 assert.match(s,/<View testID="destination-meal-group" style=\{\{gap:spacing\.xs\}\}>/);
 assert.match(s,/<Text testID="destination-count" numberOfLines=\{2\}/);
 assert.match(s,/minHeight:18,marginTop:spacing\.xs/);
 const group=s.slice(s.indexOf('testID="destination-meal-group"'),
  s.indexOf('</FixedModal>'));
 assert.ok(group.indexOf('testID="destination-meal-picker"')<group.indexOf('testID="destination-count"'));
 assert.match(s,/const dates=monthCells\(month\)/);
 assert.match(s,/onConfirm=\{confirm\} confirmDisabled=\{!valid\}/);
 assert.match(s,/placement="anchored" anchorRef=\{anchorRef\}/);
 assert.match(s,/selectedMeals\.join\(', '\)/);
});
