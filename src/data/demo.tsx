import React,{createContext,useCallback,useContext,useEffect,useMemo,useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {dateKey,estimateTargets,makeEntry} from '../domain/logic';
import type {DemoState,InsightWidget,LogEntry,Profile,WidgetMetric,Food,Targets} from '../domain/types';
import {useCatalog,referencedCatalogFoods,uniqueFoods,type CatalogAccess} from './catalogAccess';
import {migrateCatalogReferences} from '../domain/catalogReference';
import type {LibraryCollection} from '../domain/personalLibrary';
import {generateDemoHistory} from './demoHistory';
import {upsertStoredEntries,visibleDiaryEntries,removeStoredEntries} from './diaryEntries';
import {createDemoStateWriter} from './demoStateWriter';
import {assertValidDemoState,loadDemoState,normalizeInsights,normalizeSavedDemoState} from './demoHydration';
import {deleteLibraryFood,deleteLibraryCollection,collectionAsFood,LibraryDependencyError} from '../domain/personalLibrary';
import {defaultGoalMetrics,defaultInsightMetrics,normalizeGoalMetrics,normalizeInsightMetrics} from '../ui/widgetPresets';

const KEY='fitmacros-lab-demo-v1';
// Backward-compatible exports for older source readers. Screen-specific presets are canonical.
export const mandatoryGoals=defaultGoalMetrics;
export const defaultMetrics=defaultInsightMetrics;
export const normalizeWidgets=normalizeInsightMetrics;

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
 state:DemoState; hydrated:boolean; storageError:string|null; recoveryError:string|null;
 retryHydration:()=>void; retryStorageWrite:()=>Promise<void>;
 enterDemo:()=>Promise<void>; startOnboarding:()=>Promise<void>; finishOnboarding:(profile:Profile)=>Promise<void>;
 reset:()=>Promise<void>; updateProfile:(profile:Profile)=>Promise<void>;
 updateGoals:(profile:Profile,targets:Targets)=>Promise<void>;
 addEntry:(entry:LogEntry)=>Promise<void>; addEntries:(entries:LogEntry[])=>Promise<void>;
 updateEntry:(entry:LogEntry)=>Promise<void>; updateEntries:(entries:LogEntry[])=>Promise<void>;
 deleteEntry:(id:string)=>Promise<void>; deleteEntries:(ids:string[])=>Promise<void>;
 commitDiaryDeletion:(ids:string[])=>Promise<void>;
 commitManualFood:(food:Food,entry:LogEntry,favorite?:boolean)=>Promise<void>;
 addWidget:(metric:InsightWidget['metric'])=>void;removeWidget:(id:string)=>void;
 moveWidget:(id:string,delta:-1|1)=>void;setWidgetMetric:(id:string,metric:InsightWidget['metric'])=>void;
 setGoalsWidgets:(keys:WidgetMetric[])=>Promise<void>;setInsightsWidgets:(keys:WidgetMetric[])=>Promise<void>;
 saveUserFood:(food:Food)=>Promise<void>;deleteUserFood:(id:string)=>Promise<void>;
 toggleFavoriteFood:(foodId:string)=>Promise<void>;
 saveUserCollection:(collection:LibraryCollection)=>Promise<void>;deleteUserCollection:(id:string)=>Promise<void>;
};
const Context=createContext<DemoContextValue|null>(null);
export function DemoProvider({children}:{children:React.ReactNode}) {
 const catalog=useCatalog();
 const history=useMemo(()=>generateDemoHistory(dateKey(),catalog.demoFoods()),[catalog]);
 const newState=useCallback(()=>catalog.curated?migrateCatalogReferences(initialState(catalog)):initialState(catalog),[catalog]);
 const [state,setState]=useState<DemoState>(newState);
 const [hydrated,setHydrated]=useState(false);
 const [storageError,setStorageError]=useState<string|null>(null);
 const [recoveryError,setRecoveryError]=useState<string|null>(null);
 const [attempt,setAttempt]=useState(0);
 const [writer]=useState(()=>createDemoStateWriter<DemoState>(state,{
  write:snapshot=>AsyncStorage.setItem(KEY,JSON.stringify(snapshot)),
  publish:setState,
  initiallyBlocked:true,
  report:failed=>setStorageError(failed?'Could not save demo changes on this device.':null),
 }));
 useEffect(()=>{
  let live=true;
  void writer.restore(()=>loadDemoState(()=>AsyncStorage.getItem(KEY),newState,
   parsed=>normalizeSavedDemoState(parsed,catalog.curated)))
   .then(()=>{if(live){setRecoveryError(null);setHydrated(true);}})
   .catch(error=>{if(live)setRecoveryError(error instanceof Error&&error.name==='DemoHydrationError'?
    error.message:'Saved demo data could not be restored safely. Please retry.');});
  return()=>{live=false;};
 // The writer deduplicates overlapping recovery attempts and never reloads a ready state.
 },[catalog,writer,attempt,newState]);
 const retryHydration=()=>{setRecoveryError(null);setAttempt(value=>value+1);};
 const reset=async()=>{await writer.reset(()=>{const snapshot=newState();assertValidDemoState(snapshot);return snapshot;});setRecoveryError(null);setHydrated(true);};
 const update=writer.update;
 const combined=useMemo(()=>({...state,entries:visibleDiaryEntries(state,history)}),[state,history]);
 /** New, existing and generated historical records all use the same durable
  * upsert. Confirm Food and Edit Food only close after acknowledgment. */
 const saveEditedEntries=(changes:LogEntry[]):Promise<void>=>{
  if(!changes.length)return Promise.resolve();
  return writer.commit(current=>({...current,entries:upsertStoredEntries(current.entries,changes)}));
 };
 const value:DemoContextValue={
  state:combined,hydrated,storageError,recoveryError,retryHydration,retryStorageWrite:writer.retryPending,
  enterDemo:()=>writer.commit(s=>({...s,mode:'active'})),
  startOnboarding:()=>writer.commit(s=>({...s,mode:'onboarding'})),
  finishOnboarding:profile=>writer.commit(s=>{const day=dateKey();const proposed=estimateTargets(profile,day);
   const existing=s.targets.filter(t=>t.effectiveDate!==day);
   return {...s,mode:'active',profile,targets:[...existing,proposed]};}),
  reset,
  updateProfile:profile=>writer.commit(s=>{const d=dateKey();const t=estimateTargets(profile,d);
   return {...s,profile,targets:[...s.targets.filter(x=>x.effectiveDate!==d),t]};}),
  updateGoals:(profile,targets)=>writer.commit(s=>{const d=dateKey();
   return {...s,profile,targets:[...s.targets.filter(x=>x.effectiveDate!==d),{...targets,effectiveDate:d}]};}),
  addEntry:entry=>saveEditedEntries([entry]),
  addEntries:entries=>saveEditedEntries(entries),
  updateEntry:entry=>saveEditedEntries([entry]),
  updateEntries:entries=>saveEditedEntries(entries),
  deleteEntry:id=>writer.commit(current=>removeStoredEntries(current,[id])),
  deleteEntries:ids=>writer.commit(current=>removeStoredEntries(current,ids)),
  commitDiaryDeletion:ids=>writer.commit(current=>removeStoredEntries(current,ids)),
  commitManualFood:(food,entry,favorite=false)=>writer.commit(current=>({...current,
   ...(favorite?{favoriteFoodIds:[...new Set([...(current.favoriteFoodIds??[]),food.id])]}:{}),
   userFoods:[...(current.userFoods??[]).filter(item=>item.id!==food.id),food],
   entries:upsertStoredEntries(current.entries,[entry])})),
  addWidget:metric=>update(s=>({...s,widgets:[...s.widgets,{id:'widget-'+Date.now()+'-'+Math.random().toString(36).slice(2),metric}]})),
  removeWidget:id=>update(s=>({...s,widgets:s.widgets.filter(w=>w.id!==id)})),
  moveWidget:(id,delta)=>update(s=>{const next=[...s.widgets],a=next.findIndex(w=>w.id===id),b=a+delta;
   if(a<0||b<0||b>=next.length)return s;[next[a],next[b]]=[next[b]!,next[a]!];return {...s,widgets:next};}),
  setWidgetMetric:(id,metric)=>update(s=>({...s,widgets:s.widgets.map(w=>w.id===id?{...w,metric}:w)})),
  setGoalsWidgets:keys=>writer.commit(s=>({...s,goalsWidgets:normalizeGoalMetrics(keys)})),
  setInsightsWidgets:keys=>writer.commit(s=>({...s,widgets:normalizeInsights(keys.map((metric,i)=>({id:'managed-'+i+'-'+metric,metric})))})),
  saveUserFood:food=>writer.commit(s=>({...s,userFoods:[...(s.userFoods??[]).filter(f=>f.id!==food.id),food]})),
  deleteUserFood:id=>writer.commit(s=>deleteLibraryFood(s,id)),
  toggleFavoriteFood:foodId=>update(s=>({...s,
   favoriteFoodIds:(s.favoriteFoodIds??[]).includes(foodId)?
    (s.favoriteFoodIds??[]).filter(id=>id!==foodId):[...(s.favoriteFoodIds??[]),foodId]})),
  saveUserCollection:collection=>writer.commit(s=>{
   const collections=s.userCollections??[];
   const refs=catalog.curated?referencedCatalogFoods(catalog,collections,collection.ingredients):catalog.demoFoods();
   const foods=uniqueFoods([...(s.userFoods??[]),...refs.filter(f=>!('catalogKind' in f)||f.catalogKind==='food')]);
   if(!collectionAsFood(collection,foods,collections,refs))
    throw new LibraryDependencyError('An ingredient is unavailable or invalid. Check the ingredients before saving.');
   return {...s,userCollections:[...collections.filter(item=>item.id!==collection.id),collection]};
  }),
  deleteUserCollection:id=>writer.commit(s=>deleteLibraryCollection(s,id)),
 };
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useDemo():DemoContextValue{const ctx=useContext(Context);if(!ctx)throw new Error('DemoProvider missing');return ctx;}
