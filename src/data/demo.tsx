import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {dateKey,estimateTargets,makeEntry} from '../domain/logic';
import type {DemoState,InsightWidget,LogEntry,Profile,WidgetMetric,Food,Targets} from '../domain/types';
import {useCatalog,type CatalogAccess} from './catalogAccess';
import {migrateCatalogReferences} from '../domain/catalogReference';
import type {LibraryCollection} from '../domain/personalLibrary';
import {generateDemoHistory} from './demoHistory';
import {upsertStoredEntries,visibleDiaryEntries} from './diaryEntries';
import {createDemoStateWriter} from './demoStateWriter';
import {defaultGoalMetrics,defaultInsightMetrics,normalizeGoalMetrics,normalizeInsightMetrics} from '../ui/widgetPresets';

const KEY='fitmacros-lab-demo-v1';
// Backward-compatible exports for older source readers. Screen-specific presets are canonical.
export const mandatoryGoals=defaultGoalMetrics;
export const defaultMetrics=defaultInsightMetrics;
export const normalizeWidgets=normalizeInsightMetrics;
const normalizeInsights=(widgets:InsightWidget[]):InsightWidget[]=>{
 const metrics=normalizeInsightMetrics(widgets.map(w=>w.metric));
 return metrics.map(metric=>widgets.find(w=>w.metric===metric)??{id:'default-'+metric,metric});
};

export const demoProfile: Profile = {
 name:'Demo User',email:'demo@fitmacros.app',verifiedInDemo:true,birthday:'1994-05-14',bmrCalculationSex:'female',
 heightCm:165,weightKg:67.5,activity:'moderate',goal:'maintain',targetWeightKg:67.5,weeklyPaceFraction:0
};
function initialState(catalog:CatalogAccess):DemoState {
 const foodCatalog=catalog.demoFoods();
 const today=dateKey();
 return {mode:'welcome',profile:{...demoProfile},targets:[estimateTargets(demoProfile,today)],
   goalsWidgets:[...defaultGoalMetrics],userFoods:[],userCollections:[],favoriteFoodIds:[],entries:[makeEntry(foodCatalog[0]!,118,'Breakfast',today,'seed-banana',1),
     makeEntry(foodCatalog[1]!,100,'Breakfast',today,'seed-egg',2)],
   widgets:defaultMetrics.map(metric=>({id:'default-'+metric,metric}))};
}
type DemoContextValue={
 state:DemoState; hydrated:boolean; storageError:string|null;
 enterDemo:()=>void; startOnboarding:()=>void; finishOnboarding:(profile:Profile)=>void;
 reset:()=>void; updateProfile:(profile:Profile)=>void;
 updateGoals:(profile:Profile,targets:Targets)=>void;
 addEntry:(entry:LogEntry)=>void; addEntries:(entries:LogEntry[])=>void;
 updateEntry:(entry:LogEntry)=>Promise<void>; updateEntries:(entries:LogEntry[])=>Promise<void>;
 deleteEntry:(id:string)=>void; deleteEntries:(ids:string[])=>void;
 commitDiaryDeletion:(ids:string[])=>Promise<void>;
 commitManualFood:(food:Food,entry:LogEntry,favorite?:boolean)=>Promise<void>;
 addWidget:(metric:InsightWidget['metric'])=>void;removeWidget:(id:string)=>void;
 moveWidget:(id:string,delta:-1|1)=>void;setWidgetMetric:(id:string,metric:InsightWidget['metric'])=>void;
 setGoalsWidgets:(keys:WidgetMetric[])=>void;setInsightsWidgets:(keys:WidgetMetric[])=>void;
 saveUserFood:(food:Food)=>void;deleteUserFood:(id:string)=>void;
 toggleFavoriteFood:(foodId:string)=>void;
 saveUserCollection:(collection:LibraryCollection)=>void;deleteUserCollection:(id:string)=>void;
};
const Context=createContext<DemoContextValue|null>(null);
export function DemoProvider({children}:{children:React.ReactNode}) {
 const catalog=useCatalog();
 const history=useMemo(()=>generateDemoHistory(dateKey(),catalog.demoFoods()),[catalog]);
 const newState=()=>catalog.curated?migrateCatalogReferences(initialState(catalog)):initialState(catalog);
 const [state,setState]=useState<DemoState>(newState);
 const [hydrated,setHydrated]=useState(false);
 const [storageError,setStorageError]=useState<string|null>(null);
 const [writer]=useState(()=>createDemoStateWriter<DemoState>(state,{
  write:snapshot=>AsyncStorage.setItem(KEY,JSON.stringify(snapshot)),
  publish:setState,
  report:failed=>setStorageError(failed?'Could not save demo changes on this device.':null),
 }));
 useEffect(()=>{let live=true;let restored:DemoState|undefined;AsyncStorage.getItem(KEY).then(json=>{
  if(!live)return;
  if(json){try{
    const parsed=JSON.parse(json) as DemoState;
    if(parsed && Array.isArray(parsed.entries)&&Array.isArray(parsed.widgets)&&Array.isArray(parsed.targets)
      &&parsed.profile?.email && ['welcome','active','onboarding'].includes(parsed.mode)){
      parsed.profile.weeklyPaceFraction ??= parsed.profile.goal==='lose'?.005:parsed.profile.goal==='gain'?.0025:0;
      parsed.goalsWidgets=normalizeGoalMetrics(parsed.goalsWidgets);
      parsed.widgets=normalizeInsights(parsed.widgets);
      parsed.userFoods??=[];
      parsed.userCollections??=[];
      parsed.favoriteFoodIds=Array.isArray(parsed.favoriteFoodIds)?
       [...new Set(parsed.favoriteFoodIds.filter((id:unknown):id is string=>typeof id==='string'))]:[];
      restored=catalog.curated?migrateCatalogReferences(parsed):parsed;
    }
  }catch{setStorageError('Saved demo data was unreadable. Use Reset Demo Data to recover.');}}
 }).catch(()=>{if(live)setStorageError('Local storage is unavailable. Changes may not survive restart.');})
 .finally(()=>{if(live){writer.update(current=>restored??current);setHydrated(true);}});
 return()=>{live=false};},[catalog,writer]);
 const update=writer.update;
 const combined=useMemo(()=>({...state,entries:visibleDiaryEntries(state,history)}),[state,history]);
 /** New, existing and generated historical records all use the same durable
  * upsert. Confirm Food and Edit Food only close after acknowledgment. */
 const saveEditedEntries=(changes:LogEntry[]):Promise<void>=>{
  if(!changes.length)return Promise.resolve();
  return writer.commit(current=>({...current,entries:upsertStoredEntries(current.entries,changes)}));
 };
 const removeEntries=(current:DemoState,ids:string[]):DemoState=>{
  const removed=new Set(ids),hidden=ids.filter(id=>id.startsWith('demo-history-'));
  return {...current,entries:current.entries.filter(x=>!removed.has(x.id)),
   deletedDemoEntryIds:hidden.length?[...new Set([...(current.deletedDemoEntryIds??[]),...hidden])]:current.deletedDemoEntryIds};
 };
 const value:DemoContextValue={
  state:combined,hydrated,storageError,
  enterDemo:()=>update(s=>({...s,mode:'active'})),
  startOnboarding:()=>update(s=>({...s,mode:'onboarding'})),
  finishOnboarding:profile=>update(s=>{const day=dateKey();const proposed=estimateTargets(profile,day);
   const existing=s.targets.filter(t=>t.effectiveDate!==day);
   return {...s,mode:'active',profile,targets:[...existing,proposed]};}),
  reset:()=>update(()=>newState()),
  updateProfile:profile=>update(s=>{const d=dateKey();const t=estimateTargets(profile,d);
   return {...s,profile,targets:[...s.targets.filter(x=>x.effectiveDate!==d),t]};}),
  updateGoals:(profile,targets)=>update(s=>{const d=dateKey();
   return {...s,profile,targets:[...s.targets.filter(x=>x.effectiveDate!==d),{...targets,effectiveDate:d}]};}),
  addEntry:entry=>update(s=>({...s,entries:[...s.entries,entry]})),
  addEntries:entries=>update(s=>({...s,entries:[...s.entries,...entries]})),
  updateEntry:entry=>saveEditedEntries([entry]),
  updateEntries:entries=>saveEditedEntries(entries),
  deleteEntry:id=>update(current=>removeEntries(current,[id])),
  deleteEntries:ids=>update(current=>removeEntries(current,ids)),
  commitDiaryDeletion:ids=>writer.commit(current=>removeEntries(current,ids)),
  commitManualFood:(food,entry,favorite=false)=>writer.commit(current=>({...current,
   ...(favorite?{favoriteFoodIds:[...new Set([...(current.favoriteFoodIds??[]),food.id])]}:{}),
   userFoods:[...(current.userFoods??[]).filter(item=>item.id!==food.id),food],
   entries:upsertStoredEntries(current.entries,[entry])})),
  addWidget:metric=>update(s=>({...s,widgets:[...s.widgets,{id:'widget-'+Date.now()+'-'+Math.random().toString(36).slice(2),metric}]})),
  removeWidget:id=>update(s=>({...s,widgets:s.widgets.filter(w=>w.id!==id)})),
  moveWidget:(id,delta)=>update(s=>{const next=[...s.widgets],a=next.findIndex(w=>w.id===id),b=a+delta;
   if(a<0||b<0||b>=next.length)return s;[next[a],next[b]]=[next[b]!,next[a]!];return {...s,widgets:next};}),
  setWidgetMetric:(id,metric)=>update(s=>({...s,widgets:s.widgets.map(w=>w.id===id?{...w,metric}:w)})),
  setGoalsWidgets:keys=>update(s=>({...s,goalsWidgets:normalizeGoalMetrics(keys)})),
  setInsightsWidgets:keys=>update(s=>({...s,widgets:normalizeInsights(keys.map((metric,i)=>({id:'managed-'+i+'-'+metric,metric})))})),
  saveUserFood:food=>update(s=>({...s,userFoods:[...(s.userFoods??[]).filter(f=>f.id!==food.id),food]})),
  deleteUserFood:id=>update(s=>({...s,userFoods:(s.userFoods??[]).filter(f=>f.id!==id),
   favoriteFoodIds:(s.favoriteFoodIds??[]).filter(value=>value!==id)})),
  toggleFavoriteFood:foodId=>update(s=>({...s,
   favoriteFoodIds:(s.favoriteFoodIds??[]).includes(foodId)?
    (s.favoriteFoodIds??[]).filter(id=>id!==foodId):[...(s.favoriteFoodIds??[]),foodId]})),
  saveUserCollection:collection=>update(s=>({...s,userCollections:[
   ...(s.userCollections??[]).filter(item=>item.id!==collection.id),collection]})),
  deleteUserCollection:id=>update(s=>({...s,userCollections:(s.userCollections??[]).filter(item=>item.id!==id),
   favoriteFoodIds:(s.favoriteFoodIds??[]).filter(value=>value!==id)})),
 };
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useDemo():DemoContextValue{const ctx=useContext(Context);if(!ctx)throw new Error('DemoProvider missing');return ctx;}
