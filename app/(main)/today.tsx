import {useAppearance} from '../../src/ui/appearance';
import React,{useState} from 'react';
import {useLocalSearchParams} from 'expo-router';
import {Platform,Text,View,useWindowDimensions} from 'react-native';
import {CalendarDays,Copy,FileText,Trash2} from 'lucide-react-native';
import {useDemo} from '../../src/data/demo';
import {normalizeGoalMetrics} from '../../src/ui/widgetPresets';
import {dateKey,sumNutrient,targetsForDay} from '../../src/domain/logic';
import {nutrientKeys,type LogEntry,type Meal,type Nutrients,type NutrientKey} from '../../src/domain/types';
import {Shell,ScreenHeader} from '../../src/ui/Shell';
import {MealSection} from '../../src/ui/MealSection';
import {MealDestinationSheet} from '../../src/ui/MealDestinationSheet';
import {CopyDaySheet} from '../../src/ui/CopyDaySheet';
import {copyDayEntriesForDates,copyMealEntriesForDestinations,mealEntryIds,moveMealEntries} from '../../src/domain/mealBulk';
import {DayCarousel} from '../../src/ui/DayCarousel';
import {MetricTile} from '../../src/ui/MetricTile';
import {displayNumber} from '../../src/ui/metricMath';
import {NutrientTotalsSheet} from '../../src/ui/NutritionFacts';
import {FoodDetailsSheet} from '../../src/ui/FoodDetailsSheet';
import {MatteAction} from '../../src/ui/MatteAction';
import {FloatingModal,useFixedModalRetention} from '../../src/ui/ModalPresentation';
import {WidgetManager} from '../../src/ui/WidgetManager';
import {GoalWeekSheet} from '../../src/ui/GoalWeekSheet';
import {GoToDateSheet} from '../../src/ui/GoToDateSheet';
import {useLogging} from '../../src/ui/LoggingModal';
import {colors,spacing} from '../../src/ui/tokens';
import {isDesktopExperience} from '../../src/ui/platformLayout';
import {formatLogDate} from '../../src/ui/periodNavigation';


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
 const key=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)?day:dateKey();
 return <Diary key={key} initialDay={key}/>;
}
function Diary({initialDay}:{initialDay:string}){
 const {state,deleteEntry,addEntries,deleteEntries,updateEntry,updateEntries}=useDemo(),logging=useLogging(),{width}=useWindowDimensions();
 const [selected,setSelected]=useState(initialDay);
 const [food,setFood]=useState<LogEntry|null>(null),[pendingDelete,setPendingDelete]=useState<LogEntry|null>(null);
 const [pendingDeleteMeal,setPendingDeleteMeal]=useState<Meal|null>(null);
 const [copyMealChoice,setCopyMealChoice]=useState<{meal:Meal;entryId?:string}|null>(null);
 const [moveChoice,setMoveChoice]=useState<{meal:Meal;entryId?:string}|null>(null);
 const [copyFeedback,setCopyFeedback]=useState('');
 const [totalsOpen,setTotalsOpen]=useState(false),[manage,setManage]=useState(false);
 const [datePickerOpen,setDatePickerOpen]=useState(false),[clearDayOpen,setClearDayOpen]=useState(false);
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
 const mealEntries=(meal:Meal)=>entries.filter(e=>e.meal===meal);
 const chosenEntries=(choice:{meal:Meal;entryId?:string})=>
  mealEntries(choice.meal).filter(entry=>!choice.entryId||entry.id===choice.entryId);
 const performCopy=(choice:{meal:Meal;entryId?:string},days:string[],destMeals:Meal[])=>{
  const selectedFoods=chosenEntries(choice);
  const destinationMeals=destMeals;
   const copies=copyMealEntriesForDestinations(selectedFoods,days,destinationMeals,selected);
  if(copies.length){
   addEntries(copies);
   const destinations=new Set(copies.map(entry=>entry.date)).size;
   setCopyFeedback(copies.length+' new '+(copies.length===1?'entry':'entries')+
    ' copied to '+destinations+' '+(destinations===1?'date':'dates')+
    ' and '+destinationMeals.length+' '+(destinationMeals.length===1?'meal':'meals'));
  }
  setCopyMealChoice(null);
 };
 const performCopyDay=(days:string[],sourceMeals:Meal[])=>{
  const selectedSource=entries.filter(entry=>sourceMeals.includes(entry.meal));
  const copies=copyDayEntriesForDates(selectedSource,days,selected);
  if(copies.length){
   addEntries(copies);
   const count=new Set(copies.map(entry=>entry.date)).size;
   setCopyFeedback(copies.length+' '+(copies.length===1?'food entry':'food entries')+
    ' copied to '+count+' '+(count===1?'day':'days')+
    ' with original meal categories');
  }
  setCopyDayOpen(false);
 };
 const performMove=async(choice:{meal:Meal;entryId?:string},date:string,meal:Meal)=>{
  if(date===selected&&meal===choice.meal)return;
  const source=moveMealEntries(chosenEntries(choice),date,meal);
  if(!source.length)return;
  // Keep Move open on a storage failure. The destination sheet owns the retry error.
  await updateEntries(source);
  setCopyFeedback(source.length+' '+(source.length===1?'entry':'entries')+
   ' moved to '+meal+' on '+formatLogDate(date));
  setMoveChoice(null);
 };
 const shareText=when+' · '+displayNumber(totals.calories)+' kcal · Protein '+displayNumber(totals.protein)+' g · Carbohydrates '+displayNumber(totals.carbohydrates)+' g · Total Fat '+displayNumber(totals.total_fat)+' g';
 return <Shell active="/today" stickyHeader={(progress:number,dateProgress:number)=><ScreenHeader route="/today" title="Logs"
  progress={progress} dateProgress={dateProgress} subtitle={when} shareText={shareText}
  actions={['share','notifications','settings','more']}
  menuActions={[
   {label:'Go to Date',Icon:CalendarDays,systemImage:'calendar',onPress:()=>setDatePickerOpen(true)},
   {label:'Copy Day',Icon:Copy,systemImage:'doc.on.doc',onPress:()=>{setCopyDayEpoch(v=>v+1);setCopyDayOpen(true);}},
   {label:'Clear Day',Icon:Trash2,systemImage:'trash',onPress:()=>setClearDayOpen(true),destructive:true}
  ]}/>}>
  <DayCarousel selected={selected} onSelect={setSelected}/>
  <View style={{flexDirection:wide?'row':'column',alignItems:'flex-start',gap:wide?26:10}}>
  <View testID="daily-nutrition-summary" style={{marginBottom:spacing.base,width:goalsWidth}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:6}}>
    <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>Goals</Text>
    <MatteAction kind="row" immediate label="Edit daily goals" onPress={()=>setManage(true)}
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
   <MatteAction testID="nutrient-totals-button" kind="row" immediate label="Nutrient Totals"
    onPress={()=>setTotalsOpen(true)} style={{minHeight:44,alignSelf:'flex-end',flexDirection:'row',
     alignItems:'center',gap:6,marginTop:4,borderRadius:12}}>
    <FileText size={17} color={colors.accent}/>
    <Text style={{fontSize:16,color:colors.accent,fontWeight:'400'}}>Nutrient Totals</Text>
   </MatteAction>
  </View>
  <View style={{gap:14,flex:wide?1:undefined,width:wide?undefined:'100%'}}>
   {meals.map(meal=>{
    const foods=entries.filter(e=>e.meal===meal).sort((a,b)=>a.createdAt-b.createdAt);
    return <MealSection key={meal} meal={meal} foods={foods} totals={foods.length?aggregate(foods):null}
     onAdd={()=>add(meal)} onDetails={setFood} onDelete={setPendingDelete}
     onCopy={()=>setCopyMealChoice({meal})} onMove={()=>setMoveChoice({meal})}
     onCopyEntry={entry=>setCopyMealChoice({meal,entryId:entry.id})}
     onMoveEntry={entry=>setMoveChoice({meal,entryId:entry.id})}
     onDeleteAll={()=>setPendingDeleteMeal(meal)}/>;
   })}
  </View>
  </View>
  {copyFeedback!==''&&<MatteAction kind="chip" immediate accessibilityState={{selected:false}}
   label="Dismiss copy confirmation" onPress={()=>setCopyFeedback('')}
   style={{paddingVertical:10,paddingHorizontal:14,borderRadius:14,marginVertical:8}}>
   <Text accessibilityRole="alert" style={{color:colors.accent,fontSize:13}}>{copyFeedback} · Dismiss</Text>
  </MatteAction>}
  <WidgetManager kind="goals" visible={manage} onClose={()=>setManage(false)}/>
  <GoToDateSheet key={selected} visible={datePickerOpen} selected={selected}
   onClose={()=>setDatePickerOpen(false)} onSelect={setSelected}/>
  <CopyDaySheet key={'copy-day-'+selected+'-'+copyDayEpoch} visible={copyDayOpen}
   sourceDay={selected} entries={entries} onClose={()=>setCopyDayOpen(false)}
   onCopy={performCopyDay}/>
  <FloatingModal visible={clearDayOpen} title="Clear Day" titleAlign="left" maxWidth={390}
   onClose={()=>setClearDayOpen(false)} testID="logs-clear-day-confirmation">
   <View style={{gap:16}}>
    <Text style={{fontSize:16,lineHeight:23,color:colors.ink}}>
     {entries.length?'Remove all '+entries.length+' food '+(entries.length===1?'entry':'entries')+' from '+when+'? This cannot be undone.':'No food entries to clear on '+when+'.'}
    </Text>
    <View style={{flexDirection:'row',gap:9}}>
     <MatteAction kind="confirmation" feedback="lighten" label="Cancel Clear Day"
      onPress={()=>setClearDayOpen(false)} style={{flex:1,minHeight:44,
       borderRadius:22,alignItems:'center',justifyContent:'center'}}>
      <Text style={{fontWeight:'600',color:colors.ink}}>Cancel</Text>
     </MatteAction>
     {entries.length>0&&<MatteAction kind="confirmation" feedback="lighten"
      label="Confirm Clear Day"
      onPress={()=>{deleteEntries(entries.map(entry=>entry.id));setClearDayOpen(false);}}
      style={{flex:1,minHeight:44,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
      <Text style={{fontWeight:'700',color:colors.danger}}>Clear Day</Text>
     </MatteAction>}
    </View>
   </View>
  </FloatingModal>
  {copySheet.value!==null&&<MealDestinationSheet
    key={'copy-'+copySheet.value.meal+'-'+(copySheet.value.entryId??'all')+'-'+selected}
    visible={copySheet.visible} onDismissComplete={copySheet.onDismissComplete}
    mode="copy" sourceMeal={copySheet.value.meal} sourceDay={selected}
    count={chosenEntries(copySheet.value).length} sourceEntries={chosenEntries(copySheet.value)}
     single={Boolean(copySheet.value.entryId)}
    onClose={()=>setCopyMealChoice(null)}
    onCopy={(days,meals)=>{if(copySheet.value)performCopy(copySheet.value,days,meals);}}/>}
  {moveSheet.value!==null&&<MealDestinationSheet
    key={'move-'+moveSheet.value.meal+'-'+(moveSheet.value.entryId??'all')+'-'+selected}
    visible={moveSheet.visible} onDismissComplete={moveSheet.onDismissComplete}
    mode="move" sourceMeal={moveSheet.value.meal} sourceDay={selected}
    count={chosenEntries(moveSheet.value).length} sourceEntries={chosenEntries(moveSheet.value)}
     single={Boolean(moveSheet.value.entryId)}
    onClose={()=>setMoveChoice(null)}
    onMove={(date,meal)=>moveSheet.value?performMove(moveSheet.value,date,meal):Promise.resolve()}/>}
  <GoalWeekSheet visible={selectedMetric!==null} onClose={()=>setSelectedMetric(null)} metric={selectedMetric} day={selected}/>
  <FoodDetailsSheet entry={food} onClose={()=>setFood(null)}
   onSave={async updated=>{await updateEntry(updated);setFood(null);}}/>
  <FloatingModal visible={pendingDelete!==null||pendingDeleteMeal!==null}
   onClose={()=>{setPendingDelete(null);setPendingDeleteMeal(null);}}
   title={pendingDeleteMeal?'Delete all '+pendingDeleteMeal+'?':'Delete logged food?'} maxWidth={390} titleAlign="left" testID="meal-delete-floating">
   <Text style={{fontSize:14,lineHeight:20,color:colors.muted}}>
    {pendingDeleteMeal?'Remove all '+pendingDeleteMeal.toLowerCase()+' entries for '+formatLogDate(selected)+'? This cannot be undone.':
     pendingDelete?.foodName+' will be removed from '+(pendingDelete?formatLogDate(pendingDelete.date):'')+'.'}
   </Text>
   <View style={{flexDirection:'row',gap:9,marginTop:15,marginBottom:0}}>
    <MatteAction label="Cancel deletion" kind="confirmation" feedback="lighten"
     onPress={()=>{setPendingDelete(null);setPendingDeleteMeal(null);}}
     style={{flex:1,minHeight:44,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
     <Text style={{fontWeight:'600',color:colors.ink}}>Cancel</Text>
    </MatteAction>
    <MatteAction label="Confirm delete" kind="confirmation" feedback="lighten"
     onPress={()=>{if(pendingDeleteMeal)deleteEntries(mealEntryIds(state.entries,selected,pendingDeleteMeal));
      else if(pendingDelete)deleteEntry(pendingDelete.id);
      setPendingDelete(null);setPendingDeleteMeal(null);}}
     style={{flex:1,minHeight:44,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
     <Text style={{fontWeight:'700',color:colors.danger}}>{pendingDeleteMeal?'Delete All':'Delete'}</Text>
    </MatteAction>
   </View>
  </FloatingModal>
  <NutrientTotalsSheet visible={totalsOpen} onClose={()=>setTotalsOpen(false)}
   nutrients={totals} day={selected} calorieGoal={target.calories}
   incomplete={entries.some(e=>Object.values(e.nutrients).some(v=>v===null))}/>
 </Shell>;
}
