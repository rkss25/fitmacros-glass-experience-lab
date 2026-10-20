import React,{useState} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Pressable,Text,View,useWindowDimensions,type DimensionValue} from 'react-native';
import {ChevronDown,ChevronLeft,ChevronRight,Plus,Settings2} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,sumNutrient,targetsForDay} from '../src/domain/logic';
import type {LogEntry,Meal,NutrientKey} from '../src/domain/types';
import {Shell} from '../src/ui/Shell';
import {colors,macroColors} from '../src/ui/tokens';

const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const macros:{key:'protein'|'carbohydrates'|'total_fat';name:string;short:string;color:string}[]=[
 {key:'protein',name:'Protein',short:'P',color:macroColors.protein},
 {key:'carbohydrates',name:'Carbs',short:'C',color:macroColors.carbohydrates},
 {key:'total_fat',name:'Fat',short:'F',color:macroColors.total_fat},
];
const number=(value:number)=>Math.round(value).toLocaleString();
function shiftedDay(offset:number){
 const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+offset);return d;
}
function offsetForDay(value?:string){
 if(!value||!/^\d{4}-\d{2}-\d{2}$/.test(value))return 0;
 const parsed=new Date(value+'T12:00:00');
 if(!Number.isFinite(parsed.getTime())||dateKey(parsed)!==value)return 0;
 const today=dateKey();
 return Math.round((Date.parse(value+'T00:00:00Z')-Date.parse(today+'T00:00:00Z'))/86400000);
}
function Meter({value,goal,color}:{value:number;goal:number;color:string}){
 const portion=goal>0?Math.min(100,Math.max(0,value/goal*100)):0;
 return <View style={{height:6,borderRadius:5,backgroundColor:'#E9EDEA',overflow:'hidden'}}>
  <View style={{height:'100%',width:(portion+'%') as DimensionValue,borderRadius:5,backgroundColor:color}}/>
 </View>;
}
function FoodMacros({entry}:{entry:LogEntry}){
 return <View style={{flexDirection:'row',flexWrap:'wrap',columnGap:13,rowGap:5}}>
  {macros.map(({key,short,color})=><View key={key} style={{flexDirection:'row',alignItems:'center',gap:4}}>
   <View style={{width:6,height:6,borderRadius:3,backgroundColor:color}}/>
   <Text style={{fontSize:11.5,color:'#6E7872',fontVariant:['tabular-nums']}}>
    {short} {entry.nutrients[key]===null?'—':number(entry.nutrients[key]??0)+'g'}
   </Text>
  </View>)}
 </View>;
}
export default function Today(){
 const {day:dayParam}=useLocalSearchParams<{day?:string}>();
 return <TodayDiary key={dayParam??'today'} dayParam={dayParam}/>;
}
function TodayDiary({dayParam}:{dayParam?:string}){
 const router=useRouter(),{state}=useDemo(),{width}=useWindowDimensions();
 const [offset,setOffset]=useState(()=>offsetForDay(dayParam));
 const [collapsed,setCollapsed]=useState<Meal[]>([]);
 const wide=width>=780,day=dateKey(shiftedDay(offset));
 const entries=state.entries.filter(e=>e.date===day);
 const target=targetsForDay(state.targets,day);
 const calorie=sumNutrient(entries,'calories');
 const remaining=Math.round(target.calories-calorie.value);
 const missing=entries.some(e=>['calories','protein','carbohydrates','total_fat'].some(
  key=>e.nutrients[key as NutrientKey]===null));
 const niceDay=shiftedDay(offset).toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
 const add=(meal:Meal='Breakfast')=>router.push({pathname:'/food-log',params:{day,meal}});
 return <Shell active="/today" showAdd={false}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:10,marginBottom:21}}>
   <View style={{flex:1,gap:3}}>
    <Text style={{fontSize:32,fontWeight:'700',letterSpacing:-1.2,color:colors.ink}}>Food Log</Text>
    <Text style={{fontSize:14,color:'#737F76'}}>{niceDay}</Text>
   </View>
   {!wide&&<Pressable accessibilityRole="button" accessibilityLabel="Settings"
    onPress={()=>router.push('/settings')}
    style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
    <Settings2 size={21} color="#67766B"/>
   </Pressable>}
   <Pressable testID="today-log-food" accessibilityRole="button" accessibilityLabel="Log food"
    onPress={()=>add()} style={({pressed})=>({flexDirection:'row',alignItems:'center',gap:7,
     backgroundColor:pressed?colors.forestDeep:colors.forest,borderRadius:14,
     paddingHorizontal:16,minHeight:46})}>
    <Plus size={19} color="#FFFFFF" strokeWidth={2.5}/>
    <Text style={{color:'#FFFFFF',fontSize:14,fontWeight:'700'}}>Add food</Text>
   </Pressable>
  </View>
  <View style={{flexDirection:'row',alignItems:'center',gap:3,marginBottom:22}}>
   <Pressable testID="day-previous" accessibilityRole="button" accessibilityLabel="Previous week"
    onPress={()=>setOffset(v=>v-7)}
    style={{width:36,minHeight:48,alignItems:'center',justifyContent:'center'}}>
    <ChevronLeft size={21} color="#68766E"/>
   </Pressable>
   <View style={{flex:1,flexDirection:'row',gap:1}}>
    {[-3,-2,-1,0,1,2,3].map(delta=>{
     const date=shiftedDay(offset+delta),selected=delta===0,isToday=dateKey(date)===dateKey();
     return <Pressable key={dateKey(date)} accessibilityRole="button"
      accessibilityLabel={'View '+date.toDateString()} accessibilityState={{selected}}
      onPress={()=>setOffset(v=>v+delta)}
      style={({pressed})=>({flex:1,minWidth:0,minHeight:68,alignItems:'center',justifyContent:'center',
       gap:4,borderRadius:13,backgroundColor:selected?colors.forest:pressed?'#EAF0EC':'transparent'})}>
      <Text style={{fontSize:11,fontWeight:'600',color:selected?'#E1F0E8':'#89938D'}}>
       {date.toLocaleDateString(undefined,{weekday:'short'})}</Text>
      <Text style={{fontSize:17,fontWeight:selected?'700':'600',fontVariant:['tabular-nums'],
       color:selected?'#FFFFFF':colors.ink}}>{date.getDate()}</Text>
      <View style={{width:4,height:4,borderRadius:2,
       backgroundColor:isToday?(selected?'#FFFFFF':colors.forest):'transparent'}}/>
     </Pressable>;
    })}
   </View>
   <Pressable testID="day-next" accessibilityRole="button" accessibilityLabel="Next week"
    onPress={()=>setOffset(v=>v+7)}
    style={{width:36,minHeight:48,alignItems:'center',justifyContent:'center'}}>
    <ChevronRight size={21} color="#68766E"/>
   </Pressable>
  </View>
  {offset!==0&&<Pressable testID="day-return-today" accessibilityRole="button" accessibilityLabel="Return to today"
   onPress={()=>setOffset(0)} style={{alignSelf:'flex-start',minHeight:42,justifyContent:'center',marginTop:-14,marginBottom:12}}>
   <Text style={{color:colors.forest,fontWeight:'600',fontSize:13}}>Back to today</Text>
  </Pressable>}
  <View testID="daily-nutrition-summary" style={{borderRadius:20,backgroundColor:'#FFFFFF',
   padding:wide?24:19,marginBottom:26}}>
   <View style={{flexDirection:wide?'row':'column',gap:wide?28:20}}>
    <View style={{flex:1,gap:9}}>
     <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
      <Text style={{fontSize:14,fontWeight:'700',color:'#536258'}}>Calories</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Edit daily goals"
       onPress={()=>router.push('/settings')} style={{minHeight:44,justifyContent:'center',paddingHorizontal:3}}>
       <Text style={{fontSize:12.5,fontWeight:'600',color:colors.forest}}>Edit goals</Text>
      </Pressable>
     </View>
     <View style={{flexDirection:'row',alignItems:'baseline',flexWrap:'wrap',gap:7}}>
      <Text style={{fontSize:36,letterSpacing:-1.4,fontWeight:'700',fontVariant:['tabular-nums'],
       color:colors.ink}}>{number(calorie.value)}</Text>
      <Text style={{fontSize:14,color:'#818B84'}}>of {number(target.calories)} kcal</Text>
     </View>
     <Meter value={calorie.value} goal={target.calories} color={macroColors.calories}/>
     <Text style={{fontSize:12.5,color:remaining>=0?'#6E7970':colors.danger}}>
      {calorie.missing>0?'Known calories · some unavailable':
       remaining>=0?number(remaining)+' kcal remaining':number(Math.abs(remaining))+' kcal over goal'}
     </Text>
    </View>
    <View style={{flex:wide?1.15:1,borderLeftWidth:wide?1:0,borderTopWidth:wide?0:1,
     borderColor:'#EDF0ED',paddingLeft:wide?27:0,paddingTop:wide?0:18,
     flexDirection:wide?'column':'row',gap:wide?12:12}}>
     {macros.map(({key,name,color})=>{
      const result=sumNutrient(entries,key),goal=target[key];
      const value=Math.round(result.value);
      return <View key={key} style={{flex:1,minWidth:0,gap:7}}>
       <View style={{flexDirection:wide?'row':'column',justifyContent:'space-between',gap:3}}>
        <Text style={{fontSize:12.5,fontWeight:'600',color:'#536258'}}>{name}</Text>
        <Text style={{fontSize:wide?12:11.5,color:'#7A867E',fontVariant:['tabular-nums']}}>
         {number(value)} / {number(goal)}g
        </Text>
       </View>
       <Meter value={result.value} goal={goal} color={color}/>
      </View>;
     })}
    </View>
   </View>
   {missing&&<Text style={{fontSize:11,color:'#89948C',marginTop:13}}>
    Totals include only nutrients reported for logged foods.
   </Text>}
  </View>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
   <Text style={{fontSize:22,fontWeight:'700',letterSpacing:-.6,color:colors.ink}}>Meals</Text>
   <Text style={{fontSize:13,color:'#89948D'}}>
    {entries.length} {entries.length===1?'food':'foods'}
   </Text>
  </View>
  <View style={{gap:11}}>
   {meals.map(meal=>{
    const foods=entries.filter(e=>e.meal===meal).sort((a,b)=>a.createdAt-b.createdAt);
    const closed=collapsed.includes(meal),total=sumNutrient(foods,'calories');
    return <View key={meal} style={{backgroundColor:'#FFFFFF',borderRadius:17,
     paddingHorizontal:18,overflow:'hidden'}}>
     <View style={{flexDirection:'row',alignItems:'center',minHeight:62,gap:6}}>
      <Pressable accessibilityRole="button" accessibilityLabel={(closed?'Expand ':'Collapse ')+meal}
       accessibilityState={{expanded:!closed}}
       onPress={()=>setCollapsed(s=>s.includes(meal)?s.filter(m=>m!==meal):[...s,meal])}
       style={{flex:1,minHeight:56,flexDirection:'row',alignItems:'center',gap:8}}>
       <Text style={{fontSize:17,fontWeight:'700',letterSpacing:-.3,color:colors.ink}}>{meal}</Text>
       <Text style={{fontSize:12,color:'#99A49C'}}>{foods.length||''}</Text>
       <View style={{flex:1}}/>
       <Text style={{fontSize:12.5,color:'#69776E',fontVariant:['tabular-nums']}}>
        {foods.length?(total.missing>0?'~':'')+number(total.value)+' kcal':''}
       </Text>
       <ChevronDown size={18} color="#98A49C"
        style={{transform:[{rotate:closed?'-90deg':'0deg'}]}}/>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal}
       onPress={()=>add(meal)}
       style={({pressed})=>({width:44,height:44,borderRadius:12,alignItems:'center',
        justifyContent:'center',backgroundColor:pressed?'#DCEAE1':'#EEF5F0',marginLeft:4})}>
       <Plus size={20} color={colors.forest} strokeWidth={2.2}/>
      </Pressable>
     </View>
     {!closed&&<View style={{paddingBottom:foods.length?5:17}}>
      {foods.length===0?<Text style={{paddingTop:3,fontSize:13,color:'#A1AAA4'}}>
       No foods logged
      </Text>:foods.map(entry=><Pressable key={entry.id} accessibilityRole="button"
       accessibilityLabel={'Edit '+entry.foodName}
       onPress={()=>router.push({pathname:'/food-log',params:{entryId:entry.id,day}})}
       style={({pressed})=>({minHeight:74,flexDirection:'row',alignItems:'center',gap:10,
        paddingVertical:11,borderTopWidth:1,borderTopColor:'#F0F2F0',opacity:pressed?.65:1})}>
       <View style={{flex:1,minWidth:0,gap:5}}>
        <Text numberOfLines={2} style={{fontSize:14.5,fontWeight:'600',color:'#29362D'}}>
         {entry.foodName}
        </Text>
        <View style={{flexDirection:'row',alignItems:'center',flexWrap:'wrap',columnGap:11,rowGap:5}}>
         <Text style={{fontSize:11.5,color:'#8A958D'}}>{entry.grams} g</Text>
         <FoodMacros entry={entry}/>
        </View>
       </View>
       <View style={{alignItems:'flex-end',gap:4}}>
        <Text style={{fontSize:14,fontWeight:'700',color:colors.ink,fontVariant:['tabular-nums']}}>
         {entry.nutrients.calories===null?'—':number(entry.nutrients.calories)}
        </Text>
        <Text style={{fontSize:10.5,color:'#9BA59E'}}>kcal</Text>
       </View>
       <ChevronRight size={15} color="#B2BCB5"/>
      </Pressable>)}
     </View>}
    </View>;
   })}
  </View>
 </Shell>;
}
