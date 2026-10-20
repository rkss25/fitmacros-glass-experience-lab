import React,{useMemo,useState,useCallback} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Animated,PanResponder,Pressable,Text,View,useWindowDimensions} from 'react-native';
import {ChevronDown,Plus,Trash2} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,sumNutrient,targetsForDay} from '../src/domain/logic';
import {nutrientKeys,type LogEntry,type Meal,type Nutrients} from '../src/domain/types';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {NutrientStrip} from '../src/ui/NutrientIcons';
import {MetricTile} from '../src/ui/MetricTile';
import {displayNumber,shiftDate} from '../src/ui/metricMath';
import {NutritionFacts,NutrientTotalsSheet,OverlaySheet} from '../src/ui/NutritionFacts';
import {foodCatalog} from '../src/data/catalog';
import {colors} from '../src/ui/tokens';

const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const metricKeys=['calories','protein','carbohydrates','total_fat','water'] as const;
function aggregate(foods:LogEntry[]):Nutrients{
 const output={} as Nutrients;
 for(const key of nutrientKeys){
  const total=sumNutrient(foods,key);
  output[key]=foods.length>0&&total.missing===foods.length?null:total.value;
 }
 return output;
}
function DayCarousel({selected,onSelect}:{selected:string;onSelect:(next:string)=>void}){
 const {width}=useWindowDimensions();
 const [slide]=useState(()=>new Animated.Value(0));
 const interval=Math.min(680,Math.max(280,width-34))/7;
 const adjust=useCallback((delta:number)=>{
  if(delta===0)return;
  Animated.timing(slide,{toValue:-delta*interval,duration:160,useNativeDriver:true}).start(()=>{
   onSelect(shiftDate(selected,delta));slide.setValue(0);
  });
 },[interval,onSelect,selected,slide]);
 const pan=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponder:(_,g)=>Math.abs(g.dx)>12&&Math.abs(g.dx)>Math.abs(g.dy)*1.25,
  onPanResponderMove:(_,g)=>slide.setValue(Math.max(-interval,Math.min(interval,g.dx))),
  onPanResponderRelease:(_,g)=>{if(Math.abs(g.dx)>27||Math.abs(g.vx)>.4){
   adjust(g.dx<0?1:-1);
  }else{Animated.spring(slide,{toValue:0,useNativeDriver:true}).start();}},
  onPanResponderTerminate:()=>Animated.spring(slide,{toValue:0,useNativeDriver:true}).start(),
 }),[adjust,interval,slide]);
 return <View testID="daily-date-carousel" style={{marginBottom:15,backgroundColor:'#FFFFFF',borderRadius:24,
  overflow:'hidden',paddingVertical:7}} {...pan.panHandlers}>
  <Animated.View style={{flexDirection:'row',transform:[{translateX:slide}]}}>
   {[-3,-2,-1,0,1,2,3].map(delta=>{
    const day=shiftDate(selected,delta),date=new Date(day+'T12:00:00');
    const isToday=day===dateKey();
    return <Pressable key={day} accessibilityRole="button" accessibilityLabel={'View '+date.toDateString()}
     accessibilityState={{selected:delta===0}} onPress={()=>adjust(delta)}
     style={({pressed})=>({width:'14.2857%',minHeight:65,borderRadius:19,gap:4,
      alignItems:'center',justifyContent:'center',backgroundColor:delta===0?colors.accent:pressed?'#FFF0E7':'transparent'})}>
     <Text style={{fontSize:11,fontWeight:'700',color:delta===0?'#FFF3EA':'#849089'}}>{date.toLocaleDateString(undefined,{weekday:'short'})}</Text>
     <Text style={{fontSize:19,fontWeight:'800',color:delta===0?'#FFFFFF':colors.ink}}>{date.getDate()}</Text>
     <View style={{width:4,height:4,borderRadius:2,backgroundColor:isToday?(delta===0?'#FFFFFF':colors.accent):'transparent'}}/>
    </Pressable>;
   })}
  </Animated.View>
 </View>;
}
export default function Today(){
 const {day}=useLocalSearchParams<{day?:string}>();
 const key=day&&/^\d{4}-\d{2}-\d{2}$/.test(day)?day:dateKey();
 return <Diary key={key} initialDay={key}/>;
}
function Diary({initialDay}:{initialDay:string}){
 const router=useRouter(),{state,deleteEntry}=useDemo(),{width}=useWindowDimensions();
 const [selected,setSelected]=useState(initialDay),[collapsed,setCollapsed]=useState<Meal[]>([]);
 const [food,setFood]=useState<LogEntry|null>(null),[pendingDelete,setPendingDelete]=useState<LogEntry|null>(null);
 const [totalsOpen,setTotalsOpen]=useState(false);
 const entries=state.entries.filter(e=>e.date===selected);
 const target=targetsForDay(state.targets,selected);
 const totals=aggregate(entries);
 const selectedDate=new Date(selected+'T12:00:00');
 const when=selectedDate.toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'});
 const add=(meal:Meal='Breakfast')=>router.push({pathname:'/food-log',params:{day:selected,meal}});
 const edit=(entry:LogEntry)=>{setFood(null);router.push({pathname:'/food-log',params:{entryId:entry.id,day:selected}});};
 return <Shell active="/today">
  <ScreenHeader title="Food Logs" actions={['share','notifications','settings']}
   shareText={when+' · '+displayNumber(totals.calories)+' kcal · Protein '+displayNumber(totals.protein)+' g · Carbs '+displayNumber(totals.carbohydrates)+' g · Fat '+displayNumber(totals.total_fat)+' g'}/>
  <Text style={{marginTop:-12,marginBottom:12,fontSize:13,color:colors.muted}}>{when}</Text>
  <DayCarousel selected={selected} onSelect={setSelected}/>
  {selected!==dateKey()&&<Pressable accessibilityRole="button" accessibilityLabel="Return to today"
    testID="day-return-today" onPress={()=>setSelected(dateKey())}
    style={{alignSelf:'flex-start',minHeight:38,justifyContent:'center',marginBottom:8}}>
    <Text style={{fontSize:12,fontWeight:'700',color:colors.accent}}>Today</Text>
  </Pressable>}
  <View testID="daily-nutrition-summary" style={{marginBottom:18}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
    <Text style={{fontSize:16,fontWeight:'800',color:colors.ink}}>Goals</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Edit daily goals" onPress={()=>router.push('/settings')}
     style={{minHeight:40,justifyContent:'center',paddingHorizontal:5}}>
     <Text style={{fontSize:12,fontWeight:'700',color:colors.accent}}>Edit</Text>
    </Pressable>
   </View>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:9}}>
    {metricKeys.map(key=>{
     const result=sumNutrient(entries,key);
     const value=entries.length>0&&result.missing===entries.length?null:result.value;
     const goal=key==='calories'?target.calories:key==='protein'?target.protein:key==='carbohydrates'?target.carbohydrates:key==='total_fat'?target.total_fat:null;
     return <View key={key} style={{width:width>=760?'31.8%':'48.6%',flexGrow:1}}>
      <MetricTile metric={key} value={value} goal={goal} selectedDay={selected} mode="daily" partial={result.missing>0}/>
     </View>;
    })}
   </View>
  </View>
  <View style={{gap:12}}>
   {meals.map(meal=>{
    const foods=entries.filter(e=>e.meal===meal).sort((a,b)=>a.createdAt-b.createdAt);
    const isCollapsed=collapsed.includes(meal);
    return <View key={meal} style={{borderRadius:25,backgroundColor:'#FFFFFF',paddingHorizontal:15,paddingVertical:5}}>
     <View style={{flexDirection:'row',alignItems:'center',minHeight:54,gap:6}}>
      <Pressable accessibilityRole="button" accessibilityLabel={(isCollapsed?'Expand ':'Collapse ')+meal}
       accessibilityState={{expanded:!isCollapsed}}
       onPress={()=>setCollapsed(c=>c.includes(meal)?c.filter(x=>x!==meal):[...c,meal])}
       style={{flex:1,minHeight:48,flexDirection:'row',alignItems:'center',gap:6}}>
       <Text style={{fontSize:16,fontWeight:'800',color:colors.ink}}>{meal}</Text>
       <ChevronDown size={17} strokeWidth={2.5} color="#919B95" style={{transform:[{rotate:isCollapsed?'-90deg':'0deg'}]}}/>
      </Pressable>

     </View>
     {!isCollapsed&&<View style={{paddingBottom:foods.length?8:12,gap:6}}>
      {foods.length>0&&<View testID={'meal-nutrients-'+meal} style={{borderTopWidth:1,borderColor:'#F0F2F0',paddingVertical:9}}>
       <NutrientStrip nutrients={aggregate(foods)}/>
      </View>}
      {foods.map(entry=><View key={entry.id} style={{flexDirection:'row',alignItems:'center',
       gap:8,borderTopWidth:1,borderColor:'#F0F2F0',paddingTop:10,paddingBottom:5}}>
       <Pressable accessibilityRole="button" accessibilityLabel={'Edit '+entry.foodName} onPress={()=>setFood(entry)}
        style={{flex:1,minWidth:0,gap:6,minHeight:57,justifyContent:'center'}}>
        <Text numberOfLines={2} style={{fontSize:14,fontWeight:'700',color:colors.ink}}>{entry.foodName}</Text>
        <Text style={{fontSize:11,color:colors.muted}}>{displayNumber(entry.grams)} g</Text>
        <NutrientStrip nutrients={entry.nutrients}/>
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel={'Delete '+entry.foodName} onPress={()=>setPendingDelete(entry)}
        style={{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
        <Trash2 size={20} strokeWidth={2.2} color={colors.danger}/>
       </Pressable>
      </View>)}
      <View style={{minHeight:46,alignItems:'flex-end',justifyContent:'center',borderTopWidth:foods.length?1:0,borderTopColor:'#F0F2F0'}}>
       <Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal} onPress={()=>add(meal)}
        style={{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center',backgroundColor:'#FFF0E7'}}>
        <Plus size={22} strokeWidth={2.7} color={colors.accent}/>
       </Pressable>
      </View>
     </View>}
    </View>;
   })}
  </View>
  <Pressable testID="nutrient-totals-button" accessibilityRole="button" accessibilityLabel="Nutrient Totals"
   onPress={()=>setTotalsOpen(true)}
   style={({pressed})=>({marginTop:16,minHeight:51,borderRadius:26,backgroundColor:pressed?'#FFE0CC':'#FFE9DB',
    alignItems:'center',justifyContent:'center'})}>
   <Text style={{fontSize:15,fontWeight:'800',color:colors.accent}}>Nutrient Totals</Text>
  </Pressable>
  <OverlaySheet visible={food!==null} onClose={()=>setFood(null)} title={food?.foodName??'Food details'}>
   {food&&<View style={{gap:14,paddingBottom:20}}>
    <Text style={{fontSize:13,color:colors.muted}}>{displayNumber(food.grams)} g · {food.meal} · {food.date}</Text>
    <NutrientStrip nutrients={food.nutrients} compact={false}/>
    <View style={{flexDirection:'row',gap:10}}>
     <Pressable accessibilityRole="button" accessibilityLabel="Edit serving" onPress={()=>edit(food)}
      style={{flex:1,minHeight:48,backgroundColor:colors.accent,borderRadius:24,alignItems:'center',justifyContent:'center'}}>
      <Text style={{color:'#FFFFFF',fontWeight:'700'}}>Edit serving</Text>
     </Pressable>
     <Pressable accessibilityRole="button" accessibilityLabel="Delete food" onPress={()=>{setPendingDelete(food);setFood(null);}}
      style={{minHeight:48,paddingHorizontal:22,borderRadius:24,backgroundColor:'#FFEAEA',alignItems:'center',justifyContent:'center'}}>
      <Text style={{color:colors.danger,fontWeight:'700'}}>Delete</Text>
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
     <Text style={{fontWeight:'700',color:colors.ink}}>Cancel</Text>
    </Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel="Confirm delete" onPress={()=>{if(pendingDelete)deleteEntry(pendingDelete.id);setPendingDelete(null);}}
     style={{flex:1,minHeight:48,borderRadius:24,backgroundColor:colors.danger,alignItems:'center',justifyContent:'center'}}>
     <Text style={{fontWeight:'700',color:'#FFFFFF'}}>Delete food</Text>
    </Pressable>
   </View>
  </OverlaySheet>
  <NutrientTotalsSheet visible={totalsOpen} onClose={()=>setTotalsOpen(false)}
   nutrients={totals} day={selected} calorieGoal={target.calories}
   incomplete={entries.some(e=>Object.values(e.nutrients).some(v=>v===null))}/>
 </Shell>;
}
