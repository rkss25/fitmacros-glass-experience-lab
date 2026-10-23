import type {Food,LogEntry,Meal} from '../domain/types';
import {makeEntry,searchFoods} from '../domain/logic';
import {moveDate} from '../ui/weekCalendar';

// Pure deterministic demo fixture; never persisted as individual records or sent to Firebase.
// Actual nutrient quantities are taken from the bundled source records, not fabricated.
const MEALS:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const QUERIES=[
 ['egg','oatmeal','banana','bread'],
 ['chicken','rice','salad','fish'],
 ['pasta','beef','potato','vegetable'],
 ['apple','yogurt','almond','orange'],
];
export function generateDemoHistory(today:string,catalog:Food[]):LogEntry[]{
 // Preserve deterministic historical fixtures when new curated foods are introduced.
 // Curated raw rank applies to live search and logging, not retroactive demo history.
 const historicalCatalog=catalog.filter(food=>!food.curated);
 const pools=QUERIES.map(queries=>queries.flatMap(q=>searchFoods(historicalCatalog,q,5)));
 const available=historicalCatalog.slice(0,20);
 const entries:LogEntry[]=[];
 for(let daysBack=364;daysBack>=1;daysBack--){
  const day=moveDate(today,-daysBack);
  const incomplete=daysBack%13===0;
  const skipDay=daysBack%41===0;
  if(skipDay)continue;
  const weekend=[0,6].includes(new Date(day+'T12:00:00Z').getUTCDay());
  for(let m=0;m<4;m++){
   if((m===3&&daysBack%3===0)||(incomplete&&m>1))continue;
   const source=pools[m]!.length?pools[m]!:available;
   if(!source.length)continue;
   const index=(daysBack*17+m*11+(weekend?3:0))%source.length;
   const food=source[index]!;
   const grams=Math.max(25,Math.min(460,Math.round(95+(daysBack*37+m*59)%165+(weekend?24:0))));
   entries.push(makeEntry(food,grams,MEALS[m]!,day,'demo-history-'+daysBack+'-'+m,daysBack*100+m));
  }
 }
 return entries;
}
