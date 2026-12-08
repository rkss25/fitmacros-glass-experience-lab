/** The root navigation owner retains the displayed diary date independently
 * from the incoming route parameter. A same-day save must not replace Logs. */
export type DiarySelection={routeDay:string|undefined;selectedDay:string};
export type MainRoute='/today'|'/insights'|'/outlook'|'/library';
export type DiaryRoute={pathname:'/today';params:{day:string}};
export function createDiaryNavigation(initialDay:string){
 let snapshot:DiarySelection={routeDay:undefined,selectedDay:initialDay};
 const listeners=new Set<()=>void>();
 const getSnapshot=()=>snapshot;
 const subscribe=(listener:()=>void)=>{listeners.add(listener);return ()=>{listeners.delete(listener);};};
 const publish=(next:DiarySelection)=>{
  if(next.routeDay===snapshot.routeDay&&next.selectedDay===snapshot.selectedDay)return;
  snapshot=next;listeners.forEach(listener=>listener());
 };
 const selectDay=(day:string)=>publish({...snapshot,selectedDay:day});
 const reconcileRoute=(routeDay:string|undefined,fallbackDay:string)=>{
  if(routeDay!==snapshot.routeDay)publish({routeDay,selectedDay:routeDay??fallbackDay});
 };
 const reset=(day:string)=>publish({routeDay:undefined,selectedDay:day});
 return {getSnapshot,subscribe,selectDay,reconcileRoute,reset};
}
export type DiaryNavigation=ReturnType<typeof createDiaryNavigation>;
export function diaryDayForRoute(selection:DiarySelection,routeDay:string|undefined,fallbackDay:string):string{
 return selection.routeDay===routeDay?selection.selectedDay:routeDay??fallbackDay;
}
export function restoreMainRoute(route:MainRoute,selection:DiarySelection):MainRoute|DiaryRoute{
 return route==='/today'&&selection.routeDay?{pathname:'/today',params:{day:selection.routeDay}}:route;
}
type ReturnRouter={replace:(route:DiaryRoute)=>void;back:()=>void;canGoBack:()=>boolean};
/** Call only after durable success AND the task's native dismissal. */
export function completeDiarySave(diary:DiaryNavigation,router:ReturnRouter,savedDay:string,fromLogs:boolean,manual=false){
 diary.selectDay(savedDay);
 if(fromLogs){
  if(!manual)return;
  if(router.canGoBack()){router.back();return;}
 }
 router.replace({pathname:'/today',params:{day:savedDay}});
}
