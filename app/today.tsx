import React,{useState} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Pressable,Text,View,useWindowDimensions} from 'react-native';
import {ChevronDown,FileText,Plus,Trash2} from 'lucide-react-native';
import {useDemo,mandatoryGoals} from '../src/data/demo';
import {dateKey,sumNutrient,targetsForDay} from '../src/domain/logic';
import {nutrientKeys,type LogEntry,type Meal,type Nutrients,type NutrientKey} from '../src/domain/types';
import {Shell,ScreenHeader,GlassSurface} from '../src/ui/Shell';
import {DayCarousel} from '../src/ui/DayCarousel';
import {NutrientStrip} from '../src/ui/NutrientIcons';
import {MetricTile} from '../src/ui/MetricTile';
import {displayNumber} from '../src/ui/metricMath';
import {NutritionFacts,NutrientTotalsSheet,OverlaySheet} from '../src/ui/NutritionFacts';
import {WidgetManager} from '../src/ui/WidgetManager';
import {GoalWeekSheet} from '../src/ui/GoalWeekSheet';
import {useLogging} from '../src/ui/LoggingModal';
import {foodCatalog} from '../src/data/catalog';
import {colors} from '../src/ui/tokens';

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
 const [selected,setSelected]=useState(initialDay),[collapsed,setCollapsed]=useState<Meal[]>([]);
 const [food,setFood]=useState<LogEntry|null>(null),[pendingDelete,setPendingDelete]=useState<LogEntry|null>(null);
 const [totalsOpen,setTotalsOpen]=useState(false),[manage,setManage]=useState(false);
 const [selectedMetric,setSelectedMetric]=useState<NutrientKey|null>(null);
 const entries=state.entries.filter(e=>e.date===selected);
 const target=targetsForDay(state.targets,selected);
 const totals=aggregate(entries);
 const selectedDate=new Date(selected+'T12:00:00');
 const when=selectedDate.toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'});
 const widgets=[...new Set([...(state.goalsWidgets??mandatoryGoals),...mandatoryGoals])];
 const usableWidth=width>=850?Math.min(width,900)-60:width-34;
 const widgetWidth=(usableWidth-10)/2;
 const add=(meal:Meal)=>logging.open({day:selected,meal});
 const edit=(entry:LogEntry)=>{setFood(null);router.push({pathname:'/food-log',params:{entryId:entry.id,day:selected}});};
 const shareText=when+' · '+displayNumber(totals.calories)+' kcal · Protein '+displayNumber(totals.protein)+' g · Carbs '+displayNumber(totals.carbohydrates)+' g · Fat '+displayNumber(totals.total_fat)+' g';
 return <Shell active="/today" stickyHeader={(condensed:boolean)=><ScreenHeader title="Food Logs"
  compact={condensed} subtitle={condensed?when:undefined} shareText={shareText}
  actions={['share','notifications','settings']}/>}>
  <DayCarousel selected={selected} onSelect={setSelected}/>
  <View testID="daily-nutrition-summary" style={{marginBottom:14}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:6}}>
    <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>Goals</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Edit daily goals" onPress={()=>setManage(true)}
     style={{minHeight:44,paddingHorizontal:7,justifyContent:'center'}}>
     <Text style={{fontSize:13,color:colors.accent,fontWeight:'600'}}>Edit</Text>
    </Pressable>
   </View>
   <View style={{flexDirection:'row',flexWrap:'wrap',columnGap:10,rowGap:10}}>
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
   <Pressable testID="nutrient-totals-button" accessibilityRole="button" accessibilityLabel="Nutrient Totals"
    onPress={()=>setTotalsOpen(true)} style={{minHeight:43,alignSelf:'flex-end',flexDirection:'row',alignItems:'center',gap:6,marginTop:4}}>
    <FileText size={17} color={colors.accent}/>
    <Text style={{fontSize:13,color:colors.accent,fontWeight:'500'}}>Nutrient Totals</Text>
   </Pressable>
  </View>
  <View style={{gap:14}}>
   {meals.map(meal=>{
    const foods=entries.filter(e=>e.meal===meal).sort((a,b)=>a.createdAt-b.createdAt);
    const isCollapsed=collapsed.includes(meal),hasFoods=foods.length>0;
    const nutrients=hasFoods?aggregate(foods):null;
    return <View key={meal} style={{gap:7}}>
     <View style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:9}}>
      <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>{meal}</Text>
      <GlassSurface style={{width:43,height:43,borderRadius:22,overflow:'hidden'}}><Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal} onPress={()=>add(meal)}
       style={{width:43,height:43,alignItems:'center',justifyContent:'center'}}>
       <Plus size={22} color={colors.accent} strokeWidth={2.25}/>
      </Pressable></GlassSurface>
     </View>
     {hasFoods&&!isCollapsed&&nutrients&&<View testID={'meal-nutrients-'+meal} style={{paddingVertical:3,paddingHorizontal:2}}>
      <NutrientStrip nutrients={nutrients}/>
     </View>}
     <View style={{backgroundColor:'#FFFFFF',borderRadius:23,paddingHorizontal:13,paddingVertical:5,gap:3}}>
      <Pressable accessibilityRole="button" accessibilityLabel={(isCollapsed?'Expand ':'Collapse ')+meal}
       accessibilityState={{expanded:!isCollapsed}} onPress={()=>setCollapsed(c=>c.includes(meal)?c.filter(x=>x!==meal):[...c,meal])}
       style={{minHeight:hasFoods?37:33,justifyContent:'flex-end',alignItems:'center',flexDirection:'row',gap:7}}>
       {isCollapsed&&hasFoods&&<Text style={{fontSize:12,color:colors.muted,flex:1}}>
        {foods.length} {foods.length===1?'food':'foods'} logged
       </Text>}
       <ChevronDown size={17} strokeWidth={2} color={colors.ink} style={{transform:[{rotate:isCollapsed?'0deg':'180deg'}]}}/>
      </Pressable>
      {isCollapsed&&hasFoods&&nutrients&&<View style={{paddingBottom:12,gap:8}}>
       <Text numberOfLines={1} style={{fontSize:13,color:colors.muted}}>{foods.slice(0,3).map(f=>f.foodName).join(' · ')}{foods.length>3?' · +'+(foods.length-3)+' more':''}</Text>
       <NutrientStrip nutrients={nutrients}/>
      </View>}
      {!isCollapsed&&foods.map(entry=><View key={entry.id} style={{flexDirection:'row',alignItems:'center',gap:7,paddingVertical:9}}>
       <Pressable accessibilityRole="button" accessibilityLabel={'Edit '+entry.foodName} onPress={()=>setFood(entry)}
        style={{flex:1,minWidth:0,gap:4,minHeight:54,justifyContent:'center'}}>
        <Text numberOfLines={2} style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{entry.foodName}</Text>
        <Text style={{fontSize:11.5,color:colors.muted}}>{displayNumber(entry.grams)} g</Text>
        <NutrientStrip nutrients={entry.nutrients}/>
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel={'Delete '+entry.foodName} onPress={()=>setPendingDelete(entry)}
        style={{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
        <Trash2 size={19} color={colors.ink} strokeWidth={2}/>
       </Pressable>
      </View>)}
     </View>
    </View>;
   })}
  </View>
  <WidgetManager kind="goals" visible={manage} onClose={()=>setManage(false)}/>
  <GoalWeekSheet visible={selectedMetric!==null} onClose={()=>setSelectedMetric(null)} metric={selectedMetric} day={selected}/>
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
