import {useAppearance} from '../../src/ui/appearance';
import React,{useLayoutEffect,useRef,useState,useSyncExternalStore} from 'react';
import {useLocalSearchParams,usePathname} from 'expo-router';
import {Platform,Text,View,useWindowDimensions} from 'react-native';
import {CalendarDays,Copy,FileText,Trash2} from 'lucide-react-native';
import {useDemo} from '../../src/data/demo';
import {normalizeGoalMetrics} from '../../src/ui/widgetPresets';
import {dateKey,sumNutrient,targetsForDay} from '../../src/domain/logic';
import {nutrientKeys,type LogEntry,type Meal,type Nutrients,type NutrientKey} from '../../src/domain/types';
import {Shell,ScreenHeader,useDiaryNavigation} from '../../src/ui/Shell';
import {diaryDayForRoute} from '../../src/ui/diaryNavigation';
import {MealSection} from '../../src/ui/MealSection';
import {PastMealSheet} from '../../src/ui/PastMealSheet';
import {MealDestinationSheet} from '../../src/ui/MealDestinationSheet';
import {CopyDaySheet} from '../../src/ui/CopyDaySheet';
import {copyDayEntriesForDates,copyMealEntriesForDestinations,mealEntryIds,moveMealEntries,newCopyStamp,type CopyStamp} from '../../src/domain/mealBulk';
import {DayCarousel} from '../../src/ui/DayCarousel';
import {MetricTile} from '../../src/ui/MetricTile';
import {displayNumber} from '../../src/ui/metricMath';
import {NutrientTotalsSheet} from '../../src/ui/NutritionFacts';
import {FoodDetailsSheet} from '../../src/ui/FoodDetailsSheet';
import {MatteAction} from '../../src/ui/MatteAction';
import {FloatingModal,useFixedModalRetention} from '../../src/ui/ModalPresentation';
import {ConfirmationActions} from '../../src/ui/ConfirmationActions';
import {useDurableAction} from '../../src/ui/useDurableAction';
import {WidgetManager} from '../../src/ui/WidgetManager';
import {GoalWeekSheet} from '../../src/ui/GoalWeekSheet';
import {GoToDateSheet} from '../../src/ui/GoToDateSheet';
import {useLogging} from '../../src/ui/LoggingModal';
import {showToast} from '../../src/ui/ToastMaster';
import {nativeMenuGlyphAssets} from '../../src/ui/nativeMenuGlyphAssets';
import {colors,spacing,sectionStackGap,fullWidthAccentTintActionStyle} from '../../src/ui/tokens';
import {isDesktopExperience} from '../../src/ui/platformLayout';
import {formatLogDate} from '../../src/ui/periodNavigation';


type MealChoice={meal:Meal;entryId?:string;sourceDay?:string;sourceIds?:string[];initialDestinationDay?:string};
const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
function aggregate(foods:LogEntry[]):Nutrients{
 const output={} as Nutrients;
 for(const key of nutrientKeys){
  const total=sumNutrient(foods,key);
  output[key]=foods.length>0&&total.missing===foods.length?null:total.value;
 }
 return output;
}
export default function Today(){
 useAppearance();
 const {day}=useLocalSearchParams<{day?:string}>();
 const pathname=usePathname();
 const routeDay=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)?day:undefined;
 const diary=useDiaryNavigation();
 const selection=useSyncExternalStore(diary.subscribe,diary.getSnapshot,diary.getSnapshot);
 const selected=diaryDayForRoute(selection,routeDay,dateKey());
 // A hidden tab must not overwrite the captured route during Plus recovery.
 useLayoutEffect(()=>{if(pathname==='/today')diary.reconcileRoute(routeDay,dateKey());},[diary,pathname,routeDay]);
 // A changed explicit route still owns its fresh diary context; a save on
 // the displayed day never changes this key or the underlying scroll view.
 return <Diary key={routeDay??'default'} selected={selected} setSelected={diary.selectDay}/>;
}
function Diary({selected,setSelected}:{selected:string;setSelected:(day:string)=>void}){
 const {state,updateEntry,updateEntries,commitDiaryDeletion}=useDemo(),logging=useLogging(),{width}=useWindowDimensions();
 const [food,setFood]=useState<LogEntry|null>(null),[pendingDelete,setPendingDelete]=useState<LogEntry|null>(null);
 const [pendingDeleteMeal,setPendingDeleteMeal]=useState<Meal|null>(null);
 const [copyMealChoice,setCopyMealChoiceState]=useState<MealChoice|null>(null);
 const copyStamp=useRef<CopyStamp|null>(null),dayCopyStamp=useRef<CopyStamp|null>(null);
 const setCopyMealChoice=(choice:MealChoice|null)=>{if(choice)copyStamp.current=null;setCopyMealChoiceState(choice);};
 const [historyMeal,setHistoryMeal]=useState<Meal|null>(null);
 const historySheet=useFixedModalRetention(historyMeal);
 const [moveChoice,setMoveChoice]=useState<{meal:Meal;entryId?:string}|null>(null);
 const [totalsOpen,setTotalsOpen]=useState(false),[manage,setManage]=useState(false);
 const [datePickerOpen,setDatePickerOpen]=useState(false),[clearDayOpen,setClearDayOpen]=useState(false);
 const clearAction=useDurableAction(),deleteAction=useDurableAction();
 const [copyDayOpen,setCopyDayOpen]=useState(false);
 const [copyDayEpoch,setCopyDayEpoch]=useState(0);
 const [selectedMetric,setSelectedMetric]=useState<NutrientKey|null>(null);
 const copySheet=useFixedModalRetention(copyMealChoice);
 const moveSheet=useFixedModalRetention(moveChoice);
 const entries=state.entries.filter(e=>e.date===selected);
 const target=targetsForDay(state.targets,selected);
 const totals=aggregate(entries);
 const selectedDate=new Date(selected+'T12:00:00');
 const when=selectedDate.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
 const widgets=normalizeGoalMetrics(state.goalsWidgets);
 const wide=isDesktopExperience(Platform.OS,width);
 const usableWidth=wide?Math.min(width-300,1160)-60:width-34;
 const goalsWidth=wide?Math.min(420,usableWidth*.40):usableWidth;
 const widgetWidth=(goalsWidth-spacing.widgetGap)/2;
 const add=(meal:Meal)=>logging.open({day:selected,meal});
 const chosenEntries=(choice:MealChoice)=>
  state.entries.filter(entry=>entry.date===(choice.sourceDay??selected)&&entry.meal===choice.meal&&
   (!choice.entryId||entry.id===choice.entryId)&&(!choice.sourceIds||choice.sourceIds.includes(entry.id)));
 const performCopy=async(choice:MealChoice,days:string[],destMeals:Meal[],selectedFoods:LogEntry[])=>{
  const destinationMeals=destMeals;
   const stamp=copyStamp.current??(copyStamp.current=newCopyStamp());
   const copies=copyMealEntriesForDestinations(selectedFoods,days,destinationMeals,choice.sourceDay??selected,stamp);
  if(copies.length){
   await updateEntries(copies);
   showToast('success',copies.length+(copies.length===1?' entry copied':' entries copied'));
  }else showToast('warning','No entries copied');
  setCopyMealChoice(null);
 };
 const performCopyDay=async(days:string[],sourceMeals:Meal[],draft:LogEntry[])=>{
  const selectedSource=draft.filter(entry=>sourceMeals.includes(entry.meal));
  const stamp=dayCopyStamp.current??(dayCopyStamp.current=newCopyStamp());
  const copies=copyDayEntriesForDates(selectedSource,days,selected,stamp);
  if(copies.length){
   await updateEntries(copies);
   showToast('success',copies.length+(copies.length===1?' entry copied':' entries copied'));
  }else showToast('warning','No entries copied');
  setCopyDayOpen(false);
 };
 const performMove=async(choice:{meal:Meal;entryId?:string},date:string,meal:Meal,draft:LogEntry[])=>{
  if(date===selected&&meal===choice.meal)return;
  const source=moveMealEntries(draft,date,meal);
  if(!source.length){showToast('warning','No entries to move');return;}
  // Keep Move open on a storage failure. The destination sheet owns the retry error.
  await updateEntries(source);
  showToast('success',source.length+(source.length===1?' entry moved':' entries moved'));
  setMoveChoice(null);
 };
 const copyDestination=copySheet.value!==null&&<MealDestinationSheet
    key={'copy-'+copySheet.value.meal+'-'+(copySheet.value.entryId??'all')+'-'+selected}
    visible={copySheet.visible} onDismissComplete={copySheet.onDismissComplete}
    mode="copy" sourceMeal={copySheet.value.meal} sourceDay={copySheet.value.sourceDay??selected}
    initialDestinationDay={copySheet.value.initialDestinationDay}
    sourceEntries={chosenEntries(copySheet.value)}
     single={Boolean(copySheet.value.entryId)}
    onClose={()=>setCopyMealChoice(null)}
    onCopy={(days,meals,draft)=>copySheet.value?performCopy(copySheet.value,days,meals,draft):Promise.resolve()}/>;
 const shareText=when+' · '+displayNumber(totals.calories)+' kcal · Protein '+displayNumber(totals.protein)+' g · Carbohydrates '+displayNumber(totals.carbohydrates)+' g · Total Fat '+displayNumber(totals.total_fat)+' g';
 return <Shell active="/today" stickyHeader={(progress:number,dateProgress:number)=><ScreenHeader route="/today" title="Logs"
  progress={progress} dateProgress={dateProgress} subtitle={when} shareText={shareText}
  actions={['share','settings','more']}
  menuActions={[
   {label:'Go to Date',Icon:CalendarDays,nativeAssetName:nativeMenuGlyphAssets.calendarDays,
    systemImage:'calendar',onPress:()=>setDatePickerOpen(true)},
   {label:'Copy Day',Icon:Copy,nativeAssetName:nativeMenuGlyphAssets.copy,
    systemImage:'doc.on.doc',onPress:()=>{dayCopyStamp.current=null;setCopyDayEpoch(v=>v+1);setCopyDayOpen(true);}},
   {label:'Clear Day',Icon:Trash2,nativeAssetName:nativeMenuGlyphAssets.trash2,
    systemImage:'trash',onPress:()=>setClearDayOpen(true),destructive:true}
  ]}/>}>
  <DayCarousel selected={selected} onSelect={setSelected}/>
  <View style={{flexDirection:wide?'row':'column',alignItems:'flex-start',gap:wide?26:10}}>
  <View testID="daily-nutrition-summary" style={{marginBottom:spacing.base,width:goalsWidth}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:6}}>
    <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>Goals</Text>
    <MatteAction kind="text" immediate label="Edit daily goals" onPress={()=>setManage(true)}
     style={{minHeight:44,paddingHorizontal:7,borderRadius:12,justifyContent:'center'}}>
     <Text style={{fontSize:16,color:colors.accent,fontWeight:'400'}}>Edit</Text>
    </MatteAction>
   </View>
   <View style={{flexDirection:'row',flexWrap:'wrap',columnGap:spacing.widgetGap,rowGap:spacing.widgetGap}}>
    {widgets.map(metric=>{
     const result=sumNutrient(entries,metric);
     const value=entries.length>0&&result.missing===entries.length?null:result.value;
     const goal=metric==='calories'?target.calories:metric==='protein'?target.protein:
      metric==='carbohydrates'?target.carbohydrates:metric==='total_fat'?target.total_fat:null;
     return <View key={metric} style={{width:widgetWidth}}>
      <MetricTile metric={metric} value={value} goal={goal} selectedDay={selected} mode="daily"
       partial={result.missing>0} onPress={()=>setSelectedMetric(metric)}/>
     </View>;
    })}
   </View>
   <MatteAction testID="nutrient-totals-button" kind="accentTint" feedback="darken"
    immediate label="Nutrient Totals" onPress={()=>setTotalsOpen(true)}
    style={{...fullWidthAccentTintActionStyle,marginTop:spacing.md}}>
    <FileText size={18} color={colors.accent}/>
    <Text style={{fontSize:16,color:colors.accent,fontWeight:'600'}}>Nutrient Totals</Text>
   </MatteAction>
  </View>
  <View style={{gap:sectionStackGap,flex:wide?1:undefined,width:wide?undefined:'100%'}}>
   {meals.map(meal=>{
    const foods=entries.filter(e=>e.meal===meal).sort((a,b)=>a.createdAt-b.createdAt);
    return <MealSection key={meal} meal={meal} foods={foods} totals={foods.length?aggregate(foods):null}
     onAdd={()=>add(meal)} onDetails={setFood} onDelete={setPendingDelete}
     onHistory={()=>setHistoryMeal(meal)}
     onCopy={()=>setCopyMealChoice({meal})} onMove={()=>setMoveChoice({meal})}
     onCopyEntry={entry=>setCopyMealChoice({meal,entryId:entry.id})}
     onMoveEntry={entry=>setMoveChoice({meal,entryId:entry.id})}
     onDeleteAll={()=>setPendingDeleteMeal(meal)}/>;
   })}
  </View>
  </View>

  <WidgetManager kind="goals" visible={manage} onClose={()=>setManage(false)}/>
  <GoToDateSheet visible={datePickerOpen} selected={selected}
   onClose={()=>setDatePickerOpen(false)} onSelect={setSelected}/>
  <CopyDaySheet key={'copy-day-'+selected+'-'+copyDayEpoch} visible={copyDayOpen}
   sourceDay={selected} entries={entries} onClose={()=>setCopyDayOpen(false)}
   onCopy={performCopyDay}/>
  <FloatingModal visible={clearDayOpen} title="Clear Day" titleAlign="left" maxWidth={390}
   dismissDisabled={clearAction.pending} canDismiss={()=>!clearAction.isPending()} onClose={()=>{if(!clearAction.isPending())setClearDayOpen(false);}} testID="logs-clear-day-confirmation">
   <ConfirmationActions
    message={entries.length?'Remove all '+entries.length+' food '+(entries.length===1?'entry':'entries')+' from '+when+'? This cannot be undone.':'No food entries to clear on '+when+'.'}
    cancelLabel="Cancel" confirmLabel="Clear" visible={clearDayOpen} showConfirm={entries.length>0}
    onCancel={()=>setClearDayOpen(false)}
    onConfirm={async()=>{await clearAction.run(async()=>{await commitDiaryDeletion(entries.map(entry=>entry.id));showToast('success','Day cleared');setClearDayOpen(false);});}}/>
  </FloatingModal>
  {historySheet.value!==null&&<PastMealSheet meal={historySheet.value} entries={state.entries}
    visible={historySheet.visible} onDismissComplete={historySheet.onDismissComplete}
    onClose={()=>setHistoryMeal(null)} selectionPresented={copySheet.value!==null}
    confirmation={copyDestination}
    onSelect={day=>{
     if(!historyMeal||copySheet.value!==null)return;
     setCopyMealChoice({meal:historyMeal,sourceDay:day.day,
      sourceIds:day.entries.map(entry=>entry.id),initialDestinationDay:selected});
    }}/>}
  {historySheet.value===null?copyDestination:null}
  {moveSheet.value!==null&&<MealDestinationSheet
    key={'move-'+moveSheet.value.meal+'-'+(moveSheet.value.entryId??'all')+'-'+selected}
    visible={moveSheet.visible} onDismissComplete={moveSheet.onDismissComplete}
    mode="move" sourceMeal={moveSheet.value.meal} sourceDay={selected}
    sourceEntries={chosenEntries(moveSheet.value)}
     single={Boolean(moveSheet.value.entryId)}
    onClose={()=>setMoveChoice(null)}
    onMove={(date,meal,draft)=>moveSheet.value?performMove(moveSheet.value,date,meal,draft):Promise.resolve()}/>}
  <GoalWeekSheet visible={selectedMetric!==null} onClose={()=>setSelectedMetric(null)} metric={selectedMetric} day={selected}/>
  <FoodDetailsSheet entry={food} onClose={()=>setFood(null)}
   onSave={async updated=>{if(updated){await updateEntry(updated);showToast('success','Entry saved');}else if(food){await commitDiaryDeletion([food.id]);showToast('success','Entry deleted');}setFood(null);}}/>
  <FloatingModal visible={pendingDelete!==null||pendingDeleteMeal!==null}
   dismissDisabled={deleteAction.pending} canDismiss={()=>!deleteAction.isPending()}
   onClose={()=>{if(!deleteAction.isPending()){setPendingDelete(null);setPendingDeleteMeal(null);}}}
   title={pendingDeleteMeal?'Delete all '+pendingDeleteMeal+'?':'Delete logged food?'}
   maxWidth={390} titleAlign="left" testID="meal-delete-floating">
   <ConfirmationActions
    message={pendingDeleteMeal?'Remove all '+pendingDeleteMeal.toLowerCase()+' entries for '+formatLogDate(selected)+'? This cannot be undone.':
     (pendingDelete?.foodName??'This entry')+' will be removed from '+(pendingDelete?formatLogDate(pendingDelete.date):'')+'.'}
    cancelLabel="Cancel" visible={pendingDelete!==null||pendingDeleteMeal!==null}
    confirmLabel="Delete"
    onCancel={()=>{setPendingDelete(null);setPendingDeleteMeal(null);}}
    onConfirm={async()=>{await deleteAction.run(async()=>{
     if(pendingDeleteMeal)await commitDiaryDeletion(mealEntryIds(state.entries,selected,pendingDeleteMeal));
     else if(pendingDelete)await commitDiaryDeletion([pendingDelete.id]);
      showToast('success',pendingDeleteMeal?'Meal cleared':'Entry deleted');
      setPendingDelete(null);setPendingDeleteMeal(null);
    });}}/>
  </FloatingModal>
  <NutrientTotalsSheet visible={totalsOpen} onClose={()=>setTotalsOpen(false)}
   nutrients={totals} day={selected} calorieGoal={target.calories}
   incomplete={entries.some(e=>Object.values(e.nutrients).some(v=>v===null))}/>
 </Shell>;
}
