import {logFromFood,shiftDay,addScheduled} from './nutrition.js';
const food=(id,name,baseQuantity,baseUnit,nutrients,conversions={},source='database')=>({id,name,baseQuantity,baseUnit,nutrients,conversions,source,favorite:false,enabled:true});
export const FOOD_CATALOG=[
 food('yogurt','Greek Yogurt Bowl',1,'bowl',{calories:296,protein:24,carbs:32,fat:8,fiber:4,sugars:18,calcium:240,sodium:75,potassium:370},{g:1/245}),
 food('banana','Banana',1,'medium',{calories:105,protein:1.3,carbs:27,fat:.4,fiber:3.1,sugars:14.4,potassium:422,vitaminC:10},{g:1/118}),
 food('adobo','Chicken Adobo',1,'serving',{calories:324,protein:28,carbs:17,fat:16,sodium:680,potassium:520,iron:1.6,vitaminB6:.5},{g:1/156},'ai-estimate'),
 food('rice','Jasmine Rice',1,'cup',{calories:196,protein:4,carbs:45,fat:0,fiber:.6,sodium:0},{g:1/158}),
 food('salmon','Baked Salmon',1,'fillet',{calories:320,protein:35,carbs:0,fat:20,vitaminD:13,vitaminB12:4.2,potassium:600},{g:1/170}),
 food('broccoli','Steamed Broccoli',1,'cup',{calories:36,protein:3,carbs:6,fat:0,fiber:2.4,vitaminC:80,vitaminK:90},{g:1/91}),
 food('shake','Whey Protein Shake',1,'scoop',{calories:130,protein:24,carbs:4,fat:2,calcium:120,sodium:95},{g:1/32}),
 food('almonds','Almonds',1,'handful',{calories:174,protein:6,carbs:6,fat:14,fiber:3.5,vitaminE:7.3,magnesium:76},{g:1/30}),
 food('chicken','Chicken Breast',100,'g',{calories:165,protein:31,carbs:0,fat:3.6,iron:1,sodium:74},{oz:28.349523125/100}),
 food('water','Water',250,'ml',{calories:0,protein:0,carbs:0,fat:0,water:250},{cup:240/250,l:1000/250}),
 food('coffee','Black Coffee',1,'cup',{calories:2,protein:0,carbs:0,fat:0,caffeine:95,water:235},{ml:1/240}),
 food('eggs','Scrambled Eggs',2,'eggs',{calories:182,protein:13,carbs:2,fat:14,cholesterol:370,vitaminB12:1.2},{egg:0.5}),
 food('oats','Overnight Oats',1,'bowl',{calories:340,protein:16,carbs:48,fat:9,fiber:7,calcium:180},{g:1/280}),
 food('salad','Mixed Salad',1,'bowl',{calories:54,protein:2,carbs:8,fat:2,fiber:3,vitaminC:25},{g:1/130}),
 food('apple','Apple',1,'medium',{calories:95,protein:.5,carbs:25,fat:.3,fiber:4.4,vitaminC:8},{g:1/180})
];
export function seedState(today){
 const logs=[];let seq=0;const samples=[['yogurt','Breakfast',1],['banana','Breakfast',1],['adobo','Lunch',1],['rice','Lunch',1],['salmon','Dinner',1],['broccoli','Dinner',1],['shake','Snack',1],['almonds','Snack',1]];
 for(let delta=-13;delta<=0;delta++){
  const date=shiftDay(today,delta);let dayItems=delta===0?samples:samples.filter((_,i)=>(i+Math.abs(delta))%5!==0);
  for(const [foodId,meal,amount] of dayItems){const found=FOOD_CATALOG.find(f=>f.id===foodId);logs.push(logFromFood(found,{id:`demo-${++seq}`,date,meal,amount:amount*(delta===0?1:delta%3===0?1.25:1),unit:found.baseUnit,time:meal==='Breakfast'?'08:15':meal==='Lunch'?'12:30':meal==='Dinner'?'19:00':'16:10'}));}
 }
 const weights=Array.from({length:10},(_,i)=>({id:`weight-${i}`,date:shiftDay(today,-(9-i)),value:75.1-i*.09,source:'manual'}));
 const schedules=[{id:'sched1',foodId:'shake',meal:'Breakfast',amount:1,unit:'scoop',time:'07:30',days:[1,2,3,4,5],start:today,enabled:false,exceptions:[]}, {id:'sched2',foodId:'coffee',meal:'Breakfast',amount:1,unit:'cup',time:'08:00',days:[0,1,2,3,4,5,6],start:today,enabled:false,exceptions:[]}];
 return {version:3,profile:{name:'Alex',age:30,unit:'kg',weight:74.3,height:174,goal:'Maintain',activity:'Moderate',gender:'Not specified',onboardingComplete:true},targets:{calories:2100,protein:150,carbs:250,fat:70},foods:structuredClone(FOOD_CATALOG),logs,weights,schedules,recipes:[{id:'recipe1',name:'Chicken Rice Bowl',ingredients:[{foodId:'chicken',amount:130,unit:'g'},{foodId:'rice',amount:1,unit:'cup'}],enabled:true}],meals:[{id:'meal1',name:'Balanced Lunch',parts:[{foodId:'adobo',amount:1,unit:'serving'},{foodId:'rice',amount:1,unit:'cup'}]}],insights:['calories','carbs','fat','protein','weight','sugars','sodium'],theme:'system',accent:'coral',entitlement:'free',aiUsed:2,aiLimit:8,consent:{analytics:false,reminders:false},adjustments:[],notifications:[],activity:[],brainNotes:[],simulator:{horizon:12,calorieBias:0,activityBias:0,proteinBias:0,recovery:80,execution:85}};
}
export const LABEL_SCAN_SAMPLE={name:'Almond Granola Bar',baseQuantity:1,baseUnit:'bar',nutrients:{calories:190,protein:6,carbs:22,fat:9,fiber:4,sugars:8,addedSugars:5,sodium:115,calcium:30,iron:1.2,potassium:140},source:'label-demo'};
export const AI_SAMPLES={
 text:{name:'Chicken and rice plate',baseQuantity:1,baseUnit:'plate',nutrients:{calories:515,protein:39,carbs:56,fat:15,sodium:540,fiber:3},ingredients:['Chicken breast','Jasmine rice','Vegetables'],recipeComponents:[{foodId:'chicken',amount:100,unit:'g'},{foodId:'rice',amount:1,unit:'cup'},{foodId:'salad',amount:1,unit:'bowl'}],source:'ai-estimate'},
 voice:{name:'Oatmeal with banana',baseQuantity:1,baseUnit:'bowl',nutrients:{calories:370,protein:11,carbs:65,fat:8,fiber:9,potassium:480},ingredients:['Overnight oats','Banana'],recipeComponents:[{foodId:'oats',amount:1,unit:'bowl'},{foodId:'banana',amount:1,unit:'medium'}],source:'ai-estimate'},
 photo:{name:'Salmon power bowl',baseQuantity:1,baseUnit:'bowl',nutrients:{calories:570,protein:42,carbs:48,fat:23,vitaminD:12,potassium:720},ingredients:['Baked salmon','Jasmine rice','Mixed salad'],recipeComponents:[{foodId:'salmon',amount:1,unit:'fillet'},{foodId:'rice',amount:1,unit:'cup'},{foodId:'salad',amount:1,unit:'bowl'}],source:'ai-estimate'},
 barcode:{name:'Plain Greek Yogurt',baseQuantity:170,baseUnit:'g',nutrients:{calories:100,protein:17,carbs:6,fat:0,sodium:65,calcium:180},source:'barcode-demo'}
};
