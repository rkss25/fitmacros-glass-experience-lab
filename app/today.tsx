import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Pressable,Text,View,useWindowDimensions} from 'react-native';
import {ChevronDown,ChevronRight,Plus,Settings2} from 'lucide-react-native';
import Svg,{Circle} from 'react-native-svg';
import {useDemo} from '../src/data/demo';
import {dateKey,sumNutrient,targetsForDay} from '../src/domain/logic';
import type {Meal,NutrientKey} from '../src/domain/types';
import {Shell} from '../src/ui/Shell';
import {colors,macroColors} from '../src/ui/tokens';

const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const goals:[NutrientKey,string,string][]=[
 ['calories','Calories',macroColors.calories],['carbohydrates','Carbs',macroColors.carbohydrates],
 ['protein','Protein',macroColors.protein],['total_fat','Fat',macroColors.total_fat]];
const tracked:[NutrientKey,string][]=[
 ['calories',macroColors.calories],['carbohydrates',macroColors.carbohydrates],
 ['total_fat',macroColors.total_fat],['protein',macroColors.protein]];
function shiftedDay(offset:number){
 const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+offset);return d;
}
function ProgressRing({actual,goal,color}:{actual:number;goal:number;color:string}){
 const c=2*Math.PI*18,fill=goal>0?Math.min(1,Math.max(0,actual/goal)):0;
 return <Svg width={47} height={47} viewBox="0 0 48 48">
  <Circle cx="24" cy="24" r="18" fill="none" stroke="#EDF0F0" strokeWidth="5"/>
  <Circle cx="24" cy="24" r="18" fill="none" stroke={color} strokeWidth="5"
   strokeDasharray={c} strokeDashoffset={c*(1-fill)} strokeLinecap="round"
   origin="24,24" rotation="-90"/>
 </Svg>;
}
function FoodMacros({nutrients}:{nutrients:Record<NutrientKey,number|null>}){
 return <View style={{flexDirection:'row',alignItems:'center',flexWrap:'wrap',gap:10}}>
  {tracked.map(([k,c])=><View key={k} style={{flexDirection:'row',alignItems:'center',gap:3}}>
   <View style={{width:7,height:7,borderRadius:4,backgroundColor:c}}/>
   <Text style={{fontSize:11,color:'#78828A'}}>{nutrients[k]===null?'—':Math.round(nutrients[k]??0)}</Text>
  </View>)}
 </View>;
}
export default function Today(){
 const router=useRouter(),{state}=useDemo(),{width}=useWindowDimensions();
 const [offset,setOffset]=useState(0),[collapsed,setCollapsed]=useState<Meal[]>([]);
 const wide=width>=690,day=dateKey(shiftedDay(offset));
 const entries=state.entries.filter(e=>e.date===day),target=targetsForDay(state.targets,day);
 const niceDay=shiftedDay(offset).toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
 const add=(meal:Meal)=>router.push({pathname:'/food-log',params:{day,meal}});
 return <Shell active="/today">
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:18}}>
   <View style={{gap:4}}>
    <Text style={{fontSize:30,fontWeight:'700',letterSpacing:-1,color:'#17231D'}}>Food Log</Text>
    <Text style={{fontSize:13,color:'#8B9593'}}>{niceDay}</Text>
   </View>
   <Pressable accessibilityLabel="Settings" accessibilityRole="button" onPress={()=>router.push('/settings')}
    style={{width:44,height:44,borderRadius:22,backgroundColor:'#FFFFFF',
     alignItems:'center',justifyContent:'center'}}>
    <Settings2 size={21} color="#66706C"/>
   </Pressable>
  </View>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',
   gap:3,marginBottom:24}}>
   {[-3,-2,-1,0,1,2,3].map(delta=>{
    const d=shiftedDay(offset+delta),selected=delta===0;
    return <Pressable key={dateKey(d)} accessibilityRole="button"
     accessibilityLabel={'View '+d.toDateString()} accessibilityState={{selected}}
     onPress={()=>setOffset(offset+delta)}
     style={{flex:1,minHeight:66,alignItems:'center',justifyContent:'center',
      borderRadius:16,gap:6,backgroundColor:selected?colors.forest:'transparent'}}>
      <Text style={{fontSize:11,fontWeight:'500',color:selected?'#FFFFFF':'#87928D'}}>
       {d.toLocaleDateString(undefined,{weekday:'short'})}</Text>
      <Text style={{fontSize:17,fontWeight:selected?'700':'600',color:selected?'#FFFFFF':'#26322C'}}>{d.getDate()}</Text>
    </Pressable>;
   })}
  </View>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:9}}>
   <Text style={{fontSize:20,fontWeight:'700',letterSpacing:-.4,color:'#18231D'}}>Goals</Text>
   <Pressable accessibilityRole="button" accessibilityLabel="Edit daily goals" onPress={()=>router.push('/settings')}
    style={{minHeight:44,justifyContent:'center',paddingHorizontal:5}}>
    <Text style={{color:colors.forest,fontSize:14,fontWeight:'600'}}>Edit</Text>
   </Pressable>
  </View>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:10,marginBottom:24}}>
   {goals.map(([key,label,color])=>{
    const eaten=sumNutrient(entries,key);
    const goal=target[key as 'calories'|'protein'|'carbohydrates'|'total_fat'];
    const remain=Math.round(goal-eaten.value);
    return <View key={key} style={{flexBasis:wide?'23%':'47%',flexGrow:1,
     backgroundColor:'#FFFFFF',borderRadius:18,paddingVertical:15,paddingHorizontal:14,
     minHeight:90,flexDirection:'row',alignItems:'center',gap:7}}>
     <View style={{flex:1,gap:6}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:6}}>
       <View style={{width:9,height:9,borderRadius:5,backgroundColor:color}}/>
       <Text style={{fontSize:13,fontWeight:'700',color:'#27312C'}}>{label}</Text>
      </View>
      <Text numberOfLines={1} style={{fontSize:12,color:'#8C9690'}}>
       {entries.length===0?'Not logged':remain>=0?remain+(key==='calories'?'':'g')+' left':Math.abs(remain)+' over'}
      </Text>
     </View>
     <ProgressRing actual={eaten.value} goal={goal} color={color}/>
    </View>;
   })}
  </View>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
   <Text style={{fontSize:20,fontWeight:'700',letterSpacing:-.4,color:'#18231D'}}>Meals</Text>
   <Text style={{fontSize:13,color:'#919A95'}}>{entries.length} foods</Text>
  </View>
  <View style={{backgroundColor:'#FFFFFF',borderRadius:20,overflow:'hidden'}}>
   {meals.map((meal,index)=>{
    const foods=entries.filter(e=>e.meal===meal),closed=collapsed.includes(meal);
    return <View key={meal} style={{paddingHorizontal:17}}>
     <Pressable accessibilityRole="button" accessibilityLabel={(closed?'Expand ':'Collapse ')+meal}
      onPress={()=>setCollapsed(s=>s.includes(meal)?s.filter(m=>m!==meal):[...s,meal])}
      style={{minHeight:56,flexDirection:'row',alignItems:'center',gap:8}}>
      <Text style={{flex:1,fontSize:16,fontWeight:'700',color:'#26332B'}}>{meal}</Text>
      <Text style={{fontSize:12,color:'#9AA39E'}}>{foods.length?Math.round(sumNutrient(foods,'calories').value)+' kcal':'—'}</Text>
      <ChevronDown size={18} color="#A8B0AB" style={{transform:[{rotate:closed?'-90deg':'0deg'}]}}/>
     </Pressable>
     {!closed&&<>
      {foods.map((e,i)=><Pressable key={e.id} accessibilityRole="button"
       accessibilityLabel={'Edit '+e.foodName}
       onPress={()=>router.push({pathname:'/food-log',params:{entryId:e.id,day}})}
       style={{paddingVertical:12,gap:6,borderTopWidth:i?1:0,borderTopColor:'#F0F2F1',
        flexDirection:'row',alignItems:'center'}}>
       <View style={{flex:1,gap:6}}>
        <Text style={{fontSize:14.5,fontWeight:'500',color:'#28332C'}} numberOfLines={2}>{e.foodName}</Text>
        <Text style={{fontSize:11,color:'#8B9690'}}>{e.grams} g</Text>
        <FoodMacros nutrients={e.nutrients}/>
       </View>
       <ChevronRight size={17} color="#B6BFBA"/>
      </Pressable>)}
      <Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal}
       onPress={()=>add(meal)} style={{minHeight:43,flexDirection:'row',alignItems:'center',gap:7}}>
       <Plus size={16} color={colors.forest}/>
       <Text style={{fontSize:13,fontWeight:'600',color:colors.forest}}>Add Food</Text>
      </Pressable>
     </>}
     {index<meals.length-1&&<View style={{height:1,backgroundColor:'#EEF1EF'}}/>}
    </View>;
   })}
  </View>
 </Shell>;
}
