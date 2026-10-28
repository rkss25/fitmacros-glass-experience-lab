import type {Profile,Targets,Activity} from './types';
import {ageYears,dateKey,pal} from './logic';

export type ScenarioInputs={currentWeightKg:number;targetWeightKg:number;horizonWeeks:number;
 calories:number;proteinG:number;carbsG:number;fatG:number;activityLevel:Activity;
 execution:number;calorieBias:number;activityBias:number;proteinBias:number;recoveryQuality:number};
export type ProjectionPoint={week:number;scenario:number;baseline:number;cautious:number;target:number};
export type ProjectionResult={points:ProjectionPoint[];projectedWeightKg:number;weeklyChangeKg:number;
 tdeeKcal:number;reeKcal:number;weeksToGoal:number|null;status:string;adjustedDailyCalories:number};
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export function scenarioFromProfile(p:Profile,t:Targets):ScenarioInputs{
 return {currentWeightKg:p.weightKg,targetWeightKg:p.targetWeightKg,horizonWeeks:12,
 calories:t.calories,proteinG:t.protein,carbsG:t.carbohydrates,fatG:t.total_fat,
 activityLevel:p.activity,execution:1,calorieBias:0,activityBias:0,proteinBias:0,recoveryQuality:1};
}
export function sanitizeScenario(s:ScenarioInputs):ScenarioInputs{
 const number=(v:number,fallback:number)=>Number.isFinite(v)?v:fallback;
 return {...s,currentWeightKg:clamp(number(s.currentWeightKg,70),30,350),
 targetWeightKg:clamp(number(s.targetWeightKg,70),30,350),
 horizonWeeks:Math.round(clamp(number(s.horizonWeeks,12),1,104)),
 calories:Math.round(clamp(number(s.calories,2000),1200,10000)),
 proteinG:clamp(number(s.proteinG,100),0,1000),
 carbsG:clamp(number(s.carbsG,200),0,1500),fatG:clamp(number(s.fatG,60),0,1000),
 activityLevel:s.activityLevel in pal?s.activityLevel:'moderate',
 execution:clamp(number(s.execution,1),0,1),
 calorieBias:clamp(number(s.calorieBias,0),-300,300),
 activityBias:clamp(number(s.activityBias,0),-30,30),
 proteinBias:clamp(number(s.proteinBias,0),-100,100),
 recoveryQuality:clamp(number(s.recoveryQuality,1),0,1)};
}
export function projectScenario(p:Profile,raw:ScenarioInputs,referenceCalories:number):ProjectionResult{
 const s=sanitizeScenario(raw);
 const activity=pal[s.activityLevel]*(1+s.activityBias/100);
 const age=ageYears(p.birthday,dateKey());
 const ree=10*s.currentWeightKg+6.25*p.heightCm-5*age+
  (p.bmrCalculationSex==='male'?5:-161);
 const tdee=ree*activity;
 const intake=s.calories+s.calorieBias;
 const output:{scenario:number;baseline:number;cautious:number}[]=[{
  scenario:s.currentWeightKg,baseline:s.currentWeightKg,cautious:s.currentWeightKg
 }];
 const advance=(previous:number,calories:number,level:number,execution:number)=>{
  const adjustedRee=ree+10*(previous-s.currentWeightKg);
  const delta=(calories-adjustedRee*level)*7/7700*execution;
  return clamp(previous+clamp(delta,-1.25,1.25),30,350);
 };
 for(let week=1;week<=s.horizonWeeks;week++){
  const previous=output[week-1]!;
  const factor=s.execution*(.75+.25*s.recoveryQuality);
  output.push({scenario:advance(previous.scenario,intake,activity,factor),
   baseline:advance(previous.baseline,referenceCalories,pal[p.activity],1),
   cautious:advance(previous.cautious,intake,activity,factor*.7)});
 }
 const stride=Math.max(1,Math.ceil(s.horizonWeeks/7));
 const points=output.flatMap((value,week)=>
  week===0||week===s.horizonWeeks||week%stride===0?[{...value,week,target:s.targetWeightKg}]:[]);
 const projectedWeightKg=output[s.horizonWeeks]!.scenario;
 const gap=s.currentWeightKg-s.targetWeightKg;
 const reached=gap===0?0:output.findIndex(value=>gap>0?
  value.scenario<=s.targetWeightKg:value.scenario>=s.targetWeightKg);
 const status=reached>=0?'Goal reached in scenario':
  Math.abs(projectedWeightKg-s.targetWeightKg)<Math.abs(gap)?'Moving toward target':'Not approaching target';
 return {points,projectedWeightKg,weeklyChangeKg:(projectedWeightKg-s.currentWeightKg)/s.horizonWeeks,
  tdeeKcal:tdee,reeKcal:ree,weeksToGoal:reached>=0?reached:null,status,
  adjustedDailyCalories:intake};
}
