import {createFoodDefinition,createFoodLog,dailyTotals,logsForDate,nutritionTrend} from '@fitmacros/domain/nutrition';

export const SCHEMA_VERSION=1;
export const DEMO_PERSONAS=Object.freeze([
  {id:'active',label:'Active week'},
  {id:'new',label:'New account'},
  {id:'busy',label:'Busy schedule'},
]);
const oneDay=24*60*60*1000;
export function shiftDay(day,delta){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day))throw new TypeError('ISO day required');
 const d=new Date(day+'T12:00:00Z');if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==day)throw new TypeError('Valid ISO day required');
 d.setUTCDate(d.getUTCDate()+delta);return d.toISOString().slice(0,10);
}
export function todayLocal(now=new Date()){
 const y=now.getFullYear(),m=String(now.getMonth()+1).padStart(2,'0'),d=String(now.getDate()).padStart(2,'0');
 return y+'-'+m+'-'+d;
}
const libraryRows=[
 ['oats','Overnight oats','Creamy oats, blueberries & chia','1 jar',385,18,54,12,'🥣','#EEE0FA'],
 ['eggs','Scrambled eggs','Soft scrambled eggs with sourdough','1 plate',310,21,27,13,'🍳','#FBE7BD'],
 ['chicken','Chicken power bowl','Grilled chicken, brown rice & greens','1 bowl',520,42,56,14,'🥗','#D6F1E6'],
 ['salmon','Teriyaki salmon','Salmon, rice, edamame and sesame','1 plate',610,43,63,19,'🍣','#FBE2DC'],
 ['yogurt','Berry yogurt','Greek yogurt with berries & honey','1 bowl',185,19,22,3,'🫐','#E6E4FD'],
 ['smoothie','Protein smoothie','Banana, whey and oat milk','1 glass',290,32,34,5,'🥤','#E4EFCD'],
 ['avocado','Avocado toast','Wholegrain toast with avocado','1 toast',340,11,36,17,'🥑','#DBEDD5']
];
export const foodArt=Object.freeze(Object.fromEntries(libraryRows.map(r=>[r[0],{emoji:r[8],background:r[9]}])));
const foods=Object.freeze(libraryRows.map(r=>createFoodDefinition({
 id:r[0],name:r[1],description:r[2],details:'Demo nutrition estimate · review ingredients and quantities',
 servingLabel:r[3],photoUri:null,calories:r[4],proteinG:r[5],carbsG:r[6],fatG:r[7]
})));
export function seedLedger(anchor=todayLocal(),persona='active'){
 const selected=DEMO_PERSONAS.some(p=>p.id===persona)?persona:'active';
 const base={schemaVersion:SCHEMA_VERSION,anchor,persona:selected,foods:[...foods],logs:[],weightLogs:[],
   targets:{calories:2100,proteinG:135,carbsG:225,fatG:70,weightKg:68.5,goalWeightKg:65},
   preferences:{theme:'system',accent:'mint'},nextId:1};
 if(selected==='new')return base;
 const patterns=[
 [['oats',0.95,'Breakfast','08:10'],['chicken',1,'Lunch','12:40'],['salmon',0.8,'Dinner','19:15'],['yogurt',1,'Snack','16:20']],
 [['eggs',1,'Breakfast','07:50'],['chicken',1.1,'Lunch','13:10'],['avocado',1,'Snack','16:10'],['salmon',0.9,'Dinner','19:40']],
 [['oats',1,'Breakfast','08:30'],['salmon',1,'Lunch','12:15'],['smoothie',1,'Snack','15:10'],['chicken',1,'Dinner','20:05']]
 ];
 const days=selected==='busy'?4:10;
 for(let diff=days-1;diff>=0;diff--){
  const date=shiftDay(anchor,-diff);
  const pattern=patterns[diff%patterns.length];
  for(const [foodId,servings,category,time] of pattern){
   if(selected==='busy' && diff%3===0 && category==='Snack')continue;
   const f=foods.find(x=>x.id===foodId);
   const log=createFoodLog({id:'sample-'+base.nextId++,food:f,date,time,category,servings});
   base.logs.push(log);
  }
  if(diff%2===0)base.weightLogs.push({id:'weight-'+diff,date,weightKg:68.5+diff*.09});
 }
 return base;
}
export function isLedgerShape(data){
 return !!data && data.schemaVersion===SCHEMA_VERSION &&
 typeof data.anchor==='string' && Array.isArray(data.foods) && Array.isArray(data.logs) &&
 Array.isArray(data.weightLogs) && data.targets && data.preferences &&
 typeof data.nextId==='number' && Number.isInteger(data.nextId) && data.nextId>=1;
}
export function transitionLedger(state,action){
 switch(action.type){
  case 'RESTORE':{
   if(!isLedgerShape(action.ledger))return state;
   return action.ledger;
  }
  case 'RESET':return seedLedger(action.anchor||state.anchor,action.persona||state.persona);
  case 'SET_THEME':{
   if(!['system','light','dark'].includes(action.theme))return state;
   return {...state,preferences:{...state.preferences,theme:action.theme}};
  }
  case 'LOG_FOOD':{
   const food=state.foods.find(f=>f.id===action.foodId);
   if(!food)throw new TypeError('Food does not exist');
   const entry=createFoodLog({id:'local-'+state.nextId,food,date:action.date,
     time:action.time||'12:30',category:action.category,servings:action.servings});
   return {...state,nextId:state.nextId+1,logs:[...state.logs,entry]};
  }
  case 'DELETE_LOG':return {...state,logs:state.logs.filter(l=>l.id!==action.id)};
  case 'ADD_WEIGHT':{
   if(typeof action.weightKg!=='number'||!Number.isFinite(action.weightKg)||action.weightKg<10||action.weightKg>700)throw new TypeError('Invalid weight');
   shiftDay(action.date,0);
   return {...state,nextId:state.nextId+1,weightLogs:[...state.weightLogs,{id:'local-weight-'+state.nextId,date:action.date,weightKg:action.weightKg}]};
  }
  case 'CREATE_FOOD':{
   const food=createFoodDefinition({...action.food,id:'custom-'+state.nextId});
   return {...state,nextId:state.nextId+1,foods:[...state.foods,food]};
  }
  default:return state;
 }
}
export function selectToday(state,day){
 const logs=logsForDate(state.logs,day);
 return {date:day,logs,totals:dailyTotals(state.logs,day),mealGroups:Object.fromEntries(['Breakfast','Lunch','Dinner','Snack'].map(k=>[k,logs.filter(l=>l.category===k)])),weights:state.weightLogs.filter(w=>w.date===day)};
}
export function selectInsights(state,anchor,days=7){
 const dates=Array.from({length:days},(_,i)=>shiftDay(anchor,i-(days-1)));
 return {trend:nutritionTrend(state.logs,dates),weightLogs:state.weightLogs.filter(w=>dates.includes(w.date)),targets:state.targets};
}
