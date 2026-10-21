import React,{useState} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Platform,Pressable,Text,View,useWindowDimensions} from 'react-native';
import {FileText} from 'lucide-react-native';
import {useDemo,normalizeWidgets} from '../src/data/demo';
import {dateKey,sumNutrient,targetsForDay} from '../src/domain/logic';
import {nutrientKeys,type LogEntry,type Meal,type Nutrients,type WidgetMetric} from '../src/domain/types';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {MealSection} from '../src/ui/MealSection';
import {DayCarousel} from '../src/ui/DayCarousel';
import {NutrientStrip} from '../src/ui/NutrientIcons';
import {MetricTile} from '../src/ui/MetricTile';
import {displayNumber,metricDaily} from '../src/ui/metricMath';
import {NutritionFacts,NutrientTotalsSheet,OverlaySheet} from '../src/ui/NutritionFacts';
import {WidgetManager} from '../src/ui/WidgetManager';
import {GoalWeekSheet} from '../src/ui/GoalWeekSheet';
import {useLogging} from '../src/ui/LoggingModal';
import {foodCatalog} from '../src/data/catalog';
import {colors,spacing} from '../src/ui/tokens';
import {isDesktopExperience} from '../src/ui/platformLayout';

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
 const {day}=useLocalSearchParams<{day?:string}>();
 const key=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)?day:dateKey();
 return <Diary key={key} initialDay={key}/>;
}
function Diary({initialDay}:{initialDay:string}){
 const router=useRouter(),{state,deleteEntry}=useDemo(),logging=useLogging(),{width}=useWindowDimensions();
 const [selected,setSelected]=useState(initialDay);
 const [food,setFood]=useState<LogEntry|null>(null),[pendingDelete,setPendingDelete]=useState<LogEntry|null>(null);
 const [totalsOpen,setTotalsOpen]=useState(false),[manage,setManage]=useState(false);
 const [selectedMetric,setSelectedMetric]=useState<WidgetMetric|null>(null);
 const entries=state.entries.filter(e=>e.date===selected);
 const target=targetsForDay(state.targets,selected);
 const totals=aggregate(entries);
 const selectedDate=new Date(selected+'T12:00:00');
 const when=selectedDate.toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'});
 const widgets=normalizeWidgets(state.goalsWidgets);
 const wide=isDesktopExperience(Platform.OS,width);
 const usableWidth=wide?Math.min(width-300,1160)-60:width-34;
 const goalsWidth=wide?Math.min(420,usableWidth*.40):usableWidth;
 const widgetWidth=(goalsWidth-10)/2;
 const add=(meal:Meal)=>logging.open({day:selected,meal});
 const edit=(entry:LogEntry)=>{setFood(null);router.push({pathname:'/food-log',params:{entryId:entry.id,day:selected}});};
 const shareText=when+' · '+displayNumber(totals.calories)+' kcal · Protein '+displayNumber(totals.protein)+' g · Carbs '+displayNumber(totals.carbohydrates)+' g · Fat '+displayNumber(totals.total_fat)+' g';
 return <Shell active="/today" stickyHeader={(progress:number)=><ScreenHeader title="Food Logs"
  progress={progress} subtitle={when} shareText={shareText}
  actions={['share','notifications','settings']}/>}>
  <DayCarousel selected={selected} onSelect={setSelected}/>
  <View style={{flexDirection:wide?'row':'column',alignItems:'flex-start',gap:wide?26:10}}>
  <View testID="daily-nutrition-summary" style={{marginBottom:14,width:goalsWidth}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:6}}>
    <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>Goals</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Edit daily goals" onPress={()=>setManage(true)}
     style={{minHeight:44,paddingHorizontal:7,justifyContent:'center'}}>
     <Text style={{fontSize:13,color:colors.accent,fontWeight:'600'}}>Edit</Text>
    </Pressable>
   </View>
   <View style={{flexDirection:'row',flexWrap:'wrap',columnGap:spacing.widgetGap,rowGap:spacing.widgetGap}}>
    {widgets.map(metric=>{
     const special=metric==='streak'||metric==='combined_macros';
     const result=special?metricDaily(state.entries,metric,selected,state.profile.weightKg):
      sumNutrient(entries,metric as typeof nutrientKeys[number]);
     const missing='missing' in result?result.missing:0;
     const value=entries.length>0&&missing===entries.length&&!special?null:result.value;
     const goal=metric==='calories'?target.calories:metric==='protein'?target.protein:
      metric==='carbohydrates'?target.carbohydrates:metric==='total_fat'?target.total_fat:null;
     return <View key={metric} style={{width:metric==='combined_macros'?goalsWidth:widgetWidth}}>
      <MetricTile metric={metric} value={value} goal={goal} selectedDay={selected} mode="daily"
       macroEntries={entries} partial={'partial' in result?result.partial:missing>0}
       onPress={()=>metric==='streak'||metric==='combined_macros'?
        router.push({pathname:'/metric',params:{metric,day:selected}}):setSelectedMetric(metric)}/>
     </View>;
    })}
   </View>
   <Pressable testID="nutrient-totals-button" accessibilityRole="button" accessibilityLabel="Nutrient Totals"
    onPress={()=>setTotalsOpen(true)} style={{minHeight:43,alignSelf:'flex-end',flexDirection:'row',alignItems:'center',gap:6,marginTop:4}}>
    <FileText size={17} color={colors.accent}/>
    <Text style={{fontSize:13,color:colors.accent,fontWeight:'500'}}>Nutrient Totals</Text>
   </Pressable>
  </View>
  <View style={{gap:14,flex:wide?1:undefined,width:wide?undefined:'100%'}}>
   {meals.map(meal=>{
    const foods=entries.filter(e=>e.meal===meal).sort((a,b)=>a.createdAt-b.createdAt);
    return <MealSection key={meal} meal={meal} foods={foods} totals={foods.length?aggregate(foods):null}
     onAdd={()=>add(meal)} onDetails={setFood} onDelete={setPendingDelete}/>;
   })}
  </View>
  </View>
  <WidgetManager kind="goals" visible={manage} onClose={()=>setManage(false)}/>
  <GoalWeekSheet visible={selectedMetric!==null} onClose={()=>setSelectedMetric(null)} metric={selectedMetric as typeof nutrientKeys[number] | null} day={selected}/>
  <OverlaySheet visible={food!==null} onClose={()=>setFood(null)} title={food?.foodName??'Food details'}>
   {food&&<View style={{gap:14,paddingBottom:20}}>
    <Text style={{fontSize:13,color:colors.muted}}>{displayNumber(food.grams)} g · {food.meal} · {food.date}</Text>
    <NutrientStrip nutrients={food.nutrients} compact={false}/>
    <View style={{flexDirection:'row',gap:10}}>
     <Pressable accessibilityRole="button" accessibilityLabel="Edit serving" onPress={()=>edit(food)}
      style={{flex:1,minHeight:48,backgroundColor:colors.accent,borderRadius:24,alignItems:'center',justifyContent:'center'}}>
      <Text style={{color:'#FFFFFF',fontWeight:'600'}}>Edit serving</Text>
     </Pressable>
     <Pressable accessibilityRole="button" accessibilityLabel="Delete food" onPress={()=>{setPendingDelete(food);setFood(null);}}
      style={{minHeight:48,paddingHorizontal:22,borderRadius:24,backgroundColor:'#FFEAEA',alignItems:'center',justifyContent:'center'}}>
      <Text style={{color:colors.danger,fontWeight:'600'}}>Delete</Text>
     </Pressable>
    </View>
    <NutritionFacts nutrients={food.nutrients} source={foodCatalog.find(f=>f.id===food.foodId)?.source??'Saved food snapshot'}/>
   </View>}
  </OverlaySheet>
  <OverlaySheet visible={pendingDelete!==null} onClose={()=>setPendingDelete(null)} title="Delete logged food?">
   <Text style={{fontSize:14,lineHeight:21,color:colors.muted}}>{pendingDelete?.foodName} will be removed from {selectedDate.toLocaleDateString()}.</Text>
   <View style={{flexDirection:'row',gap:9,marginTop:19,marginBottom:22}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Cancel deletion" onPress={()=>setPendingDelete(null)}
     style={{flex:1,minHeight:48,borderRadius:24,backgroundColor:'#E9EEEA',alignItems:'center',justifyContent:'center'}}>
     <Text style={{fontWeight:'600',color:colors.ink}}>Cancel</Text>
    </Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel="Confirm delete" onPress={()=>{if(pendingDelete)deleteEntry(pendingDelete.id);setPendingDelete(null);}}
     style={{flex:1,minHeight:48,borderRadius:24,backgroundColor:colors.danger,alignItems:'center',justifyContent:'center'}}>
     <Text style={{fontWeight:'600',color:'#FFFFFF'}}>Delete food</Text>
    </Pressable>
   </View>
  </OverlaySheet>
  <NutrientTotalsSheet visible={totalsOpen} onClose={()=>setTotalsOpen(false)}
   nutrients={totals} day={selected} calorieGoal={target.calories}
   incomplete={entries.some(e=>Object.values(e.nutrients).some(v=>v===null))}/>
 </Shell>;
}
