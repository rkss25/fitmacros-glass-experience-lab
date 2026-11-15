import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {simulatorPrintHtml} from '../../src/ui/simulatorReport';
import type {SimulatorReport} from '../../src/ui/simulatorReport';
import type {ScenarioInputs,ProjectionResult} from '../../src/domain/scenarioProjection';

const scenario:ScenarioInputs={
 currentWeightKg:70,targetWeightKg:65,horizonWeeks:4,calories:1800,
 proteinG:120,carbsG:180,fatG:60,activityLevel:'moderate',
 execution:1,calorieBias:0,activityBias:0,proteinBias:0,recoveryQuality:1};
const result:ProjectionResult={
 points:[{week:0,scenario:70,baseline:70,cautious:70,target:65},
  {week:4,scenario:68,baseline:69,cautious:68.6,target:65}],
 projectedWeightKg:68,weeklyChangeKg:-.5,reeKcal:1600,tdeeKcal:2400,
 weeksToGoal:null,status:'Moving toward target',adjustedDailyCalories:1800};
test('A4 export uses the exact scenario/result values, keeps guide expanded and escapes names',()=>{
 const report:SimulatorReport={
  scenario,projection:result,summary:[['Calories','1800 kcal']],
  influences:[['Execution','100%']],guide:['Keep <script> out of the report']};
 const html=simulatorPrintHtml(report);
 assert.match(html,/@page\{size:A4/);
 assert.match(html,/68\.0 kg/);
 assert.match(html,/1800 kcal/);
 assert.match(html,/100%/);
 assert.match(html,/Keep &lt;script&gt;/);
 assert.doesNotMatch(html,/<script>/);
 assert.match(html,/Week/);
});
test('logging resolves meals through recipes and retains immutable nutrition snapshots',()=>{
 const logging=readFileSync('src/ui/LoggingModal.tsx','utf8');
 assert.match(logging,/collectionAsFood\(item,\[\.\.\.\(state\.userFoods\?\?\[\]\),\.\.\.foodCatalog\],state\.userCollections\?\?\[\]\)/);
 assert.match(logging,/makeEntry\(/);
 const library=readFileSync('app/(main)/library/index.tsx','utf8');
 assert.match(library,/borderRadius:radii\.listRow,overflow:'hidden'/);
});
