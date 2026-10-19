/** One canonical per-serving nutrient model. `null` means unknown; zero is a known measurement. */
export const NUTRIENTS={
 calories:{label:'Calories',unit:'kcal',group:'macro'},protein:{label:'Protein',unit:'g',group:'macro'},carbs:{label:'Carbohydrates',unit:'g',group:'macro'},fat:{label:'Fat',unit:'g',group:'macro'},
 fiber:{label:'Dietary fiber',unit:'g',group:'carbohydrates'},sugars:{label:'Total sugars',unit:'g',group:'carbohydrates'},addedSugars:{label:'Added sugars',unit:'g',group:'carbohydrates'},netCarbs:{label:'Net carbs',unit:'g',group:'carbohydrates'},
 saturatedFat:{label:'Saturated fat',unit:'g',group:'fats'},transFat:{label:'Trans fat',unit:'g',group:'fats'},cholesterol:{label:'Cholesterol',unit:'mg',group:'fats'},
 sodium:{label:'Sodium',unit:'mg',group:'minerals'},potassium:{label:'Potassium',unit:'mg',group:'minerals'},calcium:{label:'Calcium',unit:'mg',group:'minerals'},iron:{label:'Iron',unit:'mg',group:'minerals'},magnesium:{label:'Magnesium',unit:'mg',group:'minerals'},zinc:{label:'Zinc',unit:'mg',group:'minerals'},phosphorus:{label:'Phosphorus',unit:'mg',group:'minerals'},selenium:{label:'Selenium',unit:'µg',group:'minerals'},
 vitaminA:{label:'Vitamin A',unit:'µg',group:'vitamins'},vitaminC:{label:'Vitamin C',unit:'mg',group:'vitamins'},vitaminD:{label:'Vitamin D',unit:'µg',group:'vitamins'},vitaminE:{label:'Vitamin E',unit:'mg',group:'vitamins'},vitaminK:{label:'Vitamin K',unit:'µg',group:'vitamins'},vitaminB6:{label:'Vitamin B6',unit:'mg',group:'vitamins'},vitaminB12:{label:'Vitamin B12',unit:'µg',group:'vitamins'},folate:{label:'Folate',unit:'µg',group:'vitamins'},thiamin:{label:'Thiamin',unit:'mg',group:'vitamins'},riboflavin:{label:'Riboflavin',unit:'mg',group:'vitamins'},niacin:{label:'Niacin',unit:'mg',group:'vitamins'},
 water:{label:'Water',unit:'ml',group:'other'},caffeine:{label:'Caffeine',unit:'mg',group:'other'},alcohol:{label:'Alcohol',unit:'g',group:'other'}
};
export const GROUPS=[['macro','Energy & macros'],['carbohydrates','Carbohydrates'],['fats','Fats'],['minerals','Minerals'],['vitamins','Vitamins'],['other','Other']];
export const NUTRIENT_KEYS=Object.keys(NUTRIENTS);
export const r=(n,precision=2)=>Math.round((n+Number.EPSILON)*10**precision)/10**precision;
export function sourceValue(food,key){const value=food?.nutrients?.[key];if(value===null||value===undefined||value==='')return null;const number=Number(value);return Number.isFinite(number)&&number>=0?number:null;}
export function normalizeBase(food){const q=Number(food.baseQuantity??food.servingGrams??1);return Number.isFinite(q)&&q>0?q:1;}
export function toBaseServings(food,amount,unit){
 const q=Number(amount);if(!Number.isFinite(q)||q<=0)throw new RangeError('Amount must be positive');
 const baseUnit=food.baseUnit||'serving';
 if(unit===baseUnit)return q/normalizeBase(food);
 const conversions=food.conversions||{};
 if(Object.hasOwn(conversions,unit)){
  const equivalent=Number(conversions[unit]);if(!Number.isFinite(equivalent)||equivalent<=0)throw new RangeError('Invalid conversion');return q*equivalent;
 }
 const mass={g:1,kg:1000,oz:28.349523125,lb:453.59237};const volume={ml:1,l:1000,'fl oz':29.5735295625};
 if(Object.hasOwn(mass,unit)&&Object.hasOwn(mass,baseUnit))return q*mass[unit]/(normalizeBase(food)*mass[baseUnit]);
 if(Object.hasOwn(volume,unit)&&Object.hasOwn(volume,baseUnit))return q*volume[unit]/(normalizeBase(food)*volume[baseUnit]);
 if(Object.hasOwn(mass,unit)&&Object.hasOwn(volume,baseUnit)||Object.hasOwn(volume,unit)&&Object.hasOwn(mass,baseUnit)){
  const density=Number(food.densityGramsPerMl);if(!(density>0))throw new RangeError('Food density is required to convert mass and volume');
  const grams=Object.hasOwn(mass,unit)?q*mass[unit]:q*volume[unit]*density;
  const baseGrams=Object.hasOwn(mass,baseUnit)?normalizeBase(food)*mass[baseUnit]:normalizeBase(food)*volume[baseUnit]*density;
  return grams/baseGrams;
 }
 if(unit==='serving'&&baseUnit!=='serving')return q;
 throw new RangeError(`No verified conversion from ${unit} to ${baseUnit}`);
}
export function scale(food,amount=1,unit=food.baseUnit||'serving'){
 const multiplier=toBaseServings(food,amount,unit);const result={};for(const k of NUTRIENT_KEYS){const v=sourceValue(food,k);result[k]=v===null?null:r(v*multiplier,3);}return result;
}
export function aggregate(entries,source='snapshot'){
 const result={};for(const k of NUTRIENT_KEYS){let sum=0,known=0;for(const row of entries){const n=row[source]?.[k];if(n!==null&&n!==undefined&&Number.isFinite(Number(n))){sum+=Number(n);known++;}}result[k]={value:known?r(sum,2):null,known,total:entries.length,complete:known===entries.length};}return result;
}
export function journalTotals(entries){return aggregate(entries,'nutrients');}
export function recipeNutrients(ingredients,catalog){const mapped=ingredients.map(part=>{const food=catalog.find(f=>f.id===part.foodId);if(!food)throw new Error('Missing ingredient food');return {nutrients:scale(food,part.amount,part.unit)};});return Object.fromEntries(Object.entries(aggregate(mapped,'nutrients')).map(([key,item])=>[key,item.complete?item.value:null]));}
export function logFromFood(food,{id,date,meal,amount=1,unit=food.baseUnit||'serving',time='12:00'}){
 return {id,foodId:food.id,name:food.name,date,meal,time,amount,unit,base:{...food,nutrients:{...food.nutrients}},nutrients:scale(food,amount,unit),source:food.source||'database',createdAt:new Date().toISOString()};
}
export function editableSnapshot(log,{amount,unit,meal,date,time}={}){
 const q=amount??log.amount,u=unit??log.unit;return {...log,amount:q,unit:u,meal:meal??log.meal,date:date??log.date,time:time??log.time,nutrients:scale(log.base,q,u)};
}
export function daily(date,logs){return logs.filter(e=>e.date===date);}
export function isoDay(date){const d=date instanceof Date?date:new Date(`${date}T12:00:00`);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
export function shiftDay(date,days){const d=new Date(`${date}T12:00:00`);d.setDate(d.getDate()+days);return isoDay(d);}
export function mondayOf(date){const d=new Date(`${date}T12:00:00`);d.setDate(d.getDate()-((d.getDay()+6)%7));return isoDay(d);}
export function recentDays(date,n=7){return Array.from({length:n},(_,i)=>shiftDay(date,i-n+1));}
export function dateLabel(date){return new Date(`${date}T12:00:00`).toLocaleDateString('en-US',{month:'short',day:'numeric'});}
export function dayLabel(date){return new Date(`${date}T12:00:00`).toLocaleDateString('en-US',{weekday:'short'});}
export function numberDisplay(value,precision=1){return value===null||value===undefined?'—':Number(value).toLocaleString('en-US',{maximumFractionDigits:precision});}
export function scheduleDue(schedule,date){if(!schedule.enabled)return false;if(schedule.start&&date<schedule.start||schedule.end&&date>schedule.end)return false;if(schedule.exceptions?.includes(date))return false;const day=new Date(`${date}T12:00:00`).getDay();return (schedule.days||[]).includes(day);}
export function generateScheduled(schedule,food,date){if(!scheduleDue(schedule,date))return null;return logFromFood(food,{id:`auto:${schedule.id}:${date}`,date,meal:schedule.meal,amount:schedule.amount,unit:schedule.unit,time:schedule.time});}
export function addScheduled(logs,schedules,catalog,date){const ids=new Set(logs.map(x=>x.id));const upcoming=[];for(const s of schedules){const food=catalog.find(f=>f.id===s.foodId);if(!food)continue;const entry=generateScheduled(s,food,date);if(entry&&!ids.has(entry.id)){upcoming.push(entry);ids.add(entry.id)}}return [...logs,...upcoming];}
export function percentOfGoal(actual,target){if(actual===null||!Number.isFinite(Number(target))||target<=0)return null;return Math.round(100*actual/target);}

export function effectiveCalories(logs,adjustments,date){
 const base=aggregate(daily(date,logs),'nutrients').calories.value;const adj=adjustments.find(x=>x.date===date);
 if(!adj)return {value:base,mode:'logged',logged:base};
 if(adj.mode==='override')return {value:adj.value,mode:'override',logged:base};
 return {value:base===null?null:r(base+adj.value,2),mode:'delta',logged:base};
}
