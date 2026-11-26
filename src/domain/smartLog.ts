import type {Food} from './types';
import {searchFoods} from './logic';
import {defaultLogAmount,foodMeasureUnit,measuredToGrams} from './servingAmount';

export type ResolvedFood={food:Food;grams:number;source:'library';phrase:string};
const numbers:Record<string,number>={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,half:.5};
const gramsPerUnit:Record<string,number>={banana:118,bananas:118,apple:182,apples:182,
 slice:30,slices:30,cup:240,cups:240,glass:240,glasses:240};
const stop=new Set(['of','a','an','some','please','i','ate','had','and','with','the','for','my','meal','today']);
export function parseQuantity(text:string){
 const normalized=text.trim().toLowerCase();
 const g=normalized.match(/^(\d+(?:\.\d+)?)\s*(g|gram|grams|kg)\b/);
 if(g)return {query:normalized.slice(g[0].length).trim(),grams:Number(g[1])*(g[2]==='kg'?1000:1),explicit:true,count:undefined};
 const count=normalized.match(/^(\d+(?:\.\d+)?|a|an|one|two|three|four|five|six|half)\s+(.+)$/);
 if(count){
  const quantity=count[1]??'';
  const n=numbers[quantity]??Number(quantity);
  const query=(count[2]??'').trim(),unit=query.split(/\s+/)[0]??'';
  return {query,grams:n*(gramsPerUnit[unit]??100),explicit:unit in gramsPerUnit,count:n};
 }
 return {query:normalized,grams:100,explicit:false,count:undefined};
}
export function libraryInterpret(description:string,foods:Food[],indexedSearch?:(query:string,limit:number)=>Food[]):{
 status:'matched'|'ambiguous'|'complex'|'empty';items:ResolvedFood[];alternatives:Food[];
}{
 const input=description.trim().toLowerCase();
 if(!input)return {status:'empty',items:[],alternatives:[]};
 if(input.length>110||/\b(because|prepared|mixed|cooked with|recipe|ingredients|homemade)\b/.test(input)){
  return {status:'complex',items:[],alternatives:[]};
 }
 const search=(query:string,limit:number)=>{
  const seen=new Set<string>();return [...searchFoods(foods,query,limit),...(indexedSearch?.(query,limit)??[])].filter(f=>!seen.has(f.id)&&!!seen.add(f.id)).slice(0,limit);
 };
 // Exact assembled meal/recipe names containing 'and' are a single catalog item.
 const whole=indexedSearch?.(input,8).find(f=>f.name.toLowerCase()===input);
 if(whole){const grams=measuredToGrams(defaultLogAmount(whole),foodMeasureUnit(whole),whole.gramsPerMl);if(Number.isFinite(grams)&&grams>0)return {status:'matched',items:[{food:whole,grams,source:'library',phrase:input}],alternatives:[]};}
 const parts=input.split(/\s+(?:and|plus)\s+|,\s*/).map(p=>p.trim()).filter(Boolean);
 if(parts.length>4)return {status:'complex',items:[],alternatives:[]};
 const items:ResolvedFood[]=[];
 let ambiguous:Food[]=[];
 for(const part of parts){
  const parsed=parseQuantity(part);
  const query=parsed.query.replace(/^(?:of|a|an|some)\s+/,'').replace(/\s+(?:please|today)$/,'').trim();
  const matches=search(query,15);
  if(!matches.length)return {status:'complex',items:[],alternatives:[]};
  const words=query.split(/\s+/).filter(w=>!stop.has(w));
  const exact=matches.find(f=>f.name.toLowerCase()===query||f.name.toLowerCase()===query.replace(/s$/,''));
  const specificity=words.length>0&&words.every(w=>matches[0]!.name.toLowerCase().includes(w));
  if(!exact&&!specificity){ambiguous=[...ambiguous,...matches.slice(0,6)];continue;}
  const food=exact??matches[0]!;
  // Curated portion/count metadata, when present, overrides generic parser guesses.
  const grams=parsed.count!==undefined&&food.quantityGrams?
   parsed.count*food.quantityGrams:parsed.explicit?parsed.grams:
   measuredToGrams(defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl);
  if(!Number.isFinite(grams)||grams<=0)return {status:'complex',items:[],alternatives:[]};
  items.push({food,grams,source:'library',phrase:part});
 }
 if(ambiguous.length||!items.length)return {status:'ambiguous',items:[],alternatives:ambiguous.length?ambiguous:search(input,8)};
 return {status:'matched',items,alternatives:[]};
}
export function suggestedFoods(foods:Food[],recent:string[],meal:string,indexedSearch?:(query:string,limit:number)=>Food[]):Food[]{
 const mealTerms:Record<string,string[]>={
  Breakfast:['egg','banana','oat','coffee','bread','milk'],
  Lunch:['chicken','rice','salad','apple','pasta','water'],
  Dinner:['salmon','rice','potato','chicken','broccoli','water'],
  Snack:['banana','apple','yogurt','almond','water','coffee'],
 };
 const names=[...recent,...(mealTerms[meal]??mealTerms.Breakfast??[])];
 const result:Food[]=[];
 for(const term of names){
  const match=foods.find(f=>f.id===term)??searchFoods(foods,term,6)[0]??indexedSearch?.(term,6)[0];
  if(match&&!result.some(f=>f.id===match.id))result.push(match);
  if(result.length===6)break;
 }
 return result;
}
