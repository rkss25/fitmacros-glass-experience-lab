import { defaultLogAmount,resolveServingGrams } from './servingAmount';
import {catalogSnapshot} from './catalogReference';
import {calculateDish,dishAtWeight} from './dishRecipe';
import {scaleComposition} from './personalLibrary';
import {nutrientDisplayLabel} from './nutrientLabels';
import { nutrientKeys, type Activity, type Food, type LogEntry, type Meal, type Nutrients, type Profile, type Targets, type WidgetMetric } from './types';

export function dateKey(date: Date = new Date()): string {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0,10);
}
export function makeNutrients(food: Food, grams: number): Nutrients {
  if(food.dish)return calculateDish(dishAtWeight(food.dish,grams)).totals;
  const result = {} as Nutrients;
  for(const key of nutrientKeys) {
    const value = food.per100[key];
    // Preserve precise quantities; rounding tiny reported micronutrients into zero loses provenance.
    result[key] = value == null ? null : value * grams / 100;
  }
  return result;
}
export function makeEntry(food: Food, grams: number, meal: Meal, day: string, id: string, createdAt: number): LogEntry {
  if (!Number.isFinite(grams) || grams <= 0 || grams > 5000) throw new Error('Serving must be between 1 and 5000 g');
  const dish=food.dish?dishAtWeight(food.dish,grams):undefined;
  return {id,foodId:food.id,foodName:food.name,date:day,meal,grams,nutrients:makeNutrients(food,grams),createdAt,
    servingGrams:resolveServingGrams(food.quantityGrams??food.servingGrams),
    quantityGrams:food.quantityGrams,measureUnit:food.measureUnit??'g',
    gramsPerMl:food.gramsPerMl,referenceAmount:defaultLogAmount(food),...catalogSnapshot(food),
    ...(dish?{dish,composition:dish.ingredients.map(line=>({id:line.ingredientId,name:line.name,grams:line.grams}))}:
     food.composition?.length?{composition:scaleComposition(food.composition,1)}:{})};
}
export function normalizeBarcode(value: string): string {
  return value.replace(/\D/g,'').replace(/^0(?=\d{12}$)/,'');
}
export function findByBarcode(catalog: Food[], barcode: string): Food | undefined {
  const candidate=normalizeBarcode(barcode);
  if(!candidate || candidate.length<8) return undefined;
  return catalog.find(f=>f.barcode!==null && normalizeBarcode(f.barcode)===candidate);
}
export function searchFoods(catalog: Food[], term: string, limit=80): Food[] {
  const q=term.trim().toLowerCase();
  const max=Math.max(1,Math.min(500,Math.floor(limit)||80));
  if(!q)return [...catalog.filter(f=>f.curated&&f.preparation==='raw'),
   ...catalog.filter(f=>!f.curated||f.preparation!=='raw')].slice(0,Math.min(max,24));
  const matchingTerms=q.length>=4&&q.endsWith('s')&&!q.endsWith('ss')?[q,q.slice(0,-1)]:[q];
  return catalog.filter(f=>matchingTerms.some(term=>(f.name+' '+f.subtitle).toLowerCase().includes(term))).sort((a,b)=>{
      // Raw fitmacros-curated ingredients take priority for broad searches; direct-name and
    // prefix matches follow. Nutritional source rank never overrides the curated identity.
    const rank=(f:Food)=>{
      const name=f.name.toLowerCase();
      return (f.curated?-100:0)+(f.preparation==='raw'?-15:0)+
        (matchingTerms.some(term=>name===term)?-25:0)+
        (matchingTerms.some(term=>name.startsWith(term))?-12:0)+(f.barcode?-2:0);
    };
    return rank(a)-rank(b)||a.name.length-b.name.length||a.name.localeCompare(b.name);
  }).slice(0,max);
}
export function sumNutrient(entries: readonly Pick<LogEntry,'nutrients'>[], metric: keyof Nutrients) {
  const known=entries.filter(e=>e.nutrients[metric]!==null);
  return {value: Math.round(known.reduce((sum,e)=>sum+(e.nutrients[metric]??0),0)*10)/10,
    complete:known.length===entries.length && entries.length>0,
    missing:entries.length-known.length, count:entries.length};
}
export function ageYears(birthday: string, today: string): number {
  const [y,m,d]=birthday.split('-').map(Number), [cy,cm,cd]=today.split('-').map(Number);
  if(!y||!m||!d||!cy||!cm||!cd || new Date(Date.UTC(y,m-1,d)).toISOString().slice(0,10)!==birthday) throw new Error('Enter a valid birthday');
  return cy-y-(cm<m || (cm===m && cd<d) ? 1:0);
}
export function validateProfile(p: Profile, today: string): string | null {
  if(!/^\S+@\S+\.\S+$/.test(p.email)||!p.verifiedInDemo) return 'Demo email verification is missing';
  let age=0; try {age=ageYears(p.birthday,today)} catch {return 'Enter a valid birthday'}
  if(age<19 || age>100) return 'Automatic targets are currently for ages 19–100';
  if(!['male','female'].includes(p.bmrCalculationSex))return 'Select the BMR calculation basis';
  if(!Number.isFinite(p.heightCm)||p.heightCm<100||p.heightCm>240) return 'Height must be between 100 and 240 cm';
  if(!Number.isFinite(p.weightKg)||p.weightKg<30||p.weightKg>350) return 'Weight must be between 30 and 350 kg';
  if(!['sedentary','light','moderate','very'].includes(p.activity))return 'Select an activity level';
  if(!['lose','maintain','gain'].includes(p.goal))return 'Select a goal';
  if(!Number.isFinite(p.targetWeightKg)||p.targetWeightKg<30||p.targetWeightKg>350)return 'Enter a valid target weight';
  if(p.goal==='lose' && p.targetWeightKg>=p.weightKg)return 'For weight loss, target must be below current weight';
  if(p.goal==='gain' && p.targetWeightKg<=p.weightKg)return 'For weight gain, target must be above current weight';
  if(p.goal==='lose' && p.targetWeightKg / ((p.heightCm/100)**2)<18.5)return 'Automatic loss targets are unavailable below BMI 18.5';
  const permitted=p.goal==='lose'?[.0025,.005,.0075]:p.goal==='gain'?[.00125,.0025,.005]:[0];
  if(!permitted.includes(p.weeklyPaceFraction))return 'Select a weekly goal pace';
  return null;
}
export const pal: Record<Activity,number>={sedentary:1.45,light:1.60,moderate:1.80,very:2.10};
export function estimateTargets(p:Profile, day:string):Targets {
  const error=validateProfile(p,day);if(error)throw new Error(error);
  const age=ageYears(p.birthday,day);
  const ree=10*p.weightKg+6.25*p.heightCm-5*age+(p.bmrCalculationSex==='male'?5:-161);
  const tdee=ree*pal[p.activity];
  // Exact documented v1 starting heuristic. The 7700 kcal/kg coefficient is ONLY an initial short-horizon approximation.
  const weeklyKg=p.weightKg*p.weeklyPaceFraction;
  const raw=Math.abs(weeklyKg)*7700/7;
  const adjustment=p.goal==='lose'?-Math.min(raw,500,tdee*.20):p.goal==='gain'?Math.min(raw,350,tdee*.15):0;
  const unrounded=tdee+adjustment;
  if(p.goal==='lose' && unrounded < (p.bmrCalculationSex==='male'?1500:1200))
    throw new Error('The chosen pace would put the estimate below the safety floor. Choose a gentler weekly goal.');
  const calories=Math.round(unrounded/10)*10;
  const gramsPerKg=p.goal==='lose'?1.4:p.goal==='gain'?1.6:1;
  const proteinPct=Math.max(.10,Math.min(.35,(gramsPerKg*p.weightKg*4)/calories));
  const fatPct=Math.min(.30,.55-proteinPct);
  const carbPct=1-proteinPct-fatPct;
  return {effectiveDate:day,calories,protein:Math.round(calories*proteinPct/4),
    carbohydrates:Math.round(calories*carbPct/4),total_fat:Math.round(calories*fatPct/9)};
}
export function targetsForDay(targets:Targets[],day:string):Targets {
 const active=[...targets].filter(t=>t.effectiveDate<=day).sort((a,b)=>b.effectiveDate.localeCompare(a.effectiveDate))[0];
 return active || targets[0] || {effectiveDate:day,calories:0,protein:0,carbohydrates:0,total_fat:0};
}
export function widgetLabel(metric:WidgetMetric):string {
 return nutrientDisplayLabel(metric,'compact');
}
