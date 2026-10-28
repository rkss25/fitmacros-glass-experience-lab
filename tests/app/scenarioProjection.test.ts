import test from 'node:test';
import assert from 'node:assert/strict';
import {scenarioFromProfile,projectScenario,sanitizeScenario} from '../../src/domain/scenarioProjection';
import type {Profile,Targets} from '../../src/domain/types';

const profile:Profile={email:'demo@example.com',verifiedInDemo:true,
 birthday:'1992-04-08',bmrCalculationSex:'female',heightCm:165,weightKg:75,
 activity:'moderate',goal:'maintain',targetWeightKg:75,weeklyPaceFraction:0};
const targets:Targets={effectiveDate:'2026-10-28',calories:2000,
 protein:110,carbohydrates:250,total_fat:65};

test('the scenario copies current profile and targets without mutating source',()=>{
 const result=scenarioFromProfile(profile,targets);
 assert.equal(result.currentWeightKg,profile.weightKg);
 assert.equal(result.calories,targets.calories);
 assert.equal(profile.weightKg,75);
});
test('scenario alternatives leave the reference projection unchanged',()=>{
 const original=scenarioFromProfile(profile,targets);
 const first=projectScenario(profile,original,targets.calories);
 const changed=projectScenario(profile,{...original,calories:1800},targets.calories);
 assert.ok(changed.projectedWeightKg<first.projectedWeightKg);
 assert.equal(changed.points.at(-1)?.baseline,first.points.at(-1)?.baseline);
});
test('scenario bounds and stable replay are deterministic',()=>{
 const inputs=scenarioFromProfile(profile,targets);
 const limited=sanitizeScenario({...inputs,execution:12,horizonWeeks:300});
 assert.equal(limited.execution,1);
 assert.equal(limited.horizonWeeks,104);
 assert.deepEqual(projectScenario(profile,inputs,targets.calories),
  projectScenario(profile,inputs,targets.calories));
});
