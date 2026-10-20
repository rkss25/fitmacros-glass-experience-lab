import React from 'react';
import {useRouter} from 'expo-router';
import {Pressable,Text,View} from 'react-native';
import {Plus} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,sumNutrient,targetsForDay} from '../src/domain/logic';
import type {NutrientKey,Meal} from '../src/domain/types';
import {Heading,Panel} from '../src/ui/kit';
import {Shell,TextLink} from '../src/ui/Shell';
import {colors,macroColors} from '../src/ui/tokens';
const metrics:[NutrientKey,string,string][]=[['calories','Calories','kcal'],['protein','Protein','g'],['carbohydrates','Carbs','g'],['total_fat','Fat','g']];
export default function Today(){
 const {state}=useDemo(),router=useRouter(),day=dateKey(),entries=state.entries.filter(e=>e.date===day);
 const targets=targetsForDay(state.targets,day),cal=sumNutrient(entries,'calories');
 return <Shell active="/today">
  <Heading eyebrow="Your day" title="Today" subtitle={new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}/>
  <Panel style={{padding:25,gap:18}}>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <View><Text style={{fontSize:12,color:colors.muted,fontWeight:'600'}}>EATEN</Text>
     <Text style={{fontSize:39,fontWeight:'700',color:colors.ink,letterSpacing:-1.5}}>{Math.round(cal.value)}
      <Text style={{fontSize:15,color:colors.muted,fontWeight:'500'}}> / {targets.calories} kcal</Text>
     </Text></View>
    <Pressable accessibilityRole="button" accessibilityLabel="Log food" testID="today-log-food"
     onPress={()=>router.push('/food-log')} style={{backgroundColor:colors.forest,borderRadius:17,width:49,height:49,
      justifyContent:'center',alignItems:'center'}}><Plus color="white" size={23}/></Pressable>
   </View>
   <View style={{height:8,borderRadius:8,backgroundColor:'#E9EBE6',overflow:'hidden'}}>
    <View style={{height:8,width:((Math.min(cal.value/Math.max(targets.calories,1),1)*100)+'%') as `${number}%`,backgroundColor:colors.orange,borderRadius:8}}/>
   </View>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:13}}>
    {metrics.slice(1).map(([key,label,unit])=>{const total=sumNutrient(entries,key),target=targets[key as 'protein'|'carbohydrates'|'total_fat'];
     return <View key={key} style={{flexGrow:1,minWidth:120,gap:8}}>
      <View style={{flexDirection:'row',justifyContent:'space-between',gap:6}}><Text style={{fontSize:12,color:colors.muted}}>{label}</Text>
       <View style={{width:8,height:8,borderRadius:5,backgroundColor:macroColors[key as 'protein'|'carbohydrates'|'total_fat'],marginTop:4}}/></View>
      <Text style={{fontSize:16,color:colors.ink,fontWeight:'700'}}>{Math.round(total.value)}<Text style={{fontSize:12,color:colors.muted}}> / {target}{unit}</Text></Text>
      <View style={{height:5,backgroundColor:colors.line,borderRadius:3,overflow:'hidden'}}>
       <View style={{height:5,width:((Math.min(total.value/Math.max(target,1),1)*100)+'%') as `${number}%`,backgroundColor:macroColors[key as 'protein'|'carbohydrates'|'total_fat']}}/>
      </View>
     </View>})}
   </View>
  </Panel>
  <View style={{marginTop:32,marginBottom:9,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
   <Text style={{fontSize:20,fontWeight:'700',color:colors.ink,letterSpacing:-.4}}>Food diary</Text>
   <TextLink title="Find food" route="/food-log"/>
  </View>
  {(['Breakfast','Lunch','Dinner','Snack'] as Meal[]).map(meal=>{
   const foods=entries.filter(e=>e.meal===meal);
   return <View key={meal} style={{paddingVertical:16,borderBottomWidth:1,borderBottomColor:colors.line,gap:8}}>
    <View style={{flexDirection:'row',justifyContent:'space-between'}}>
     <Text style={{fontSize:15,fontWeight:'700',color:colors.ink}}>{meal}</Text>
     <Text style={{fontSize:13,color:colors.muted}}>{Math.round(sumNutrient(foods,'calories').value)} kcal</Text></View>
    {foods.length?foods.map(e=><Pressable accessibilityRole="button" key={e.id}
     onPress={()=>router.push({pathname:'/food-log',params:{entryId:e.id}})}
     style={{paddingVertical:8,flexDirection:'row',justifyContent:'space-between',gap:15}}>
      <View style={{flex:1}}><Text style={{fontSize:14,color:colors.ink}}>{e.foodName}</Text>
       <Text style={{fontSize:12,color:colors.muted,marginTop:2}}>{e.grams} g · P {Math.round(e.nutrients.protein??0)} · C {Math.round(e.nutrients.carbohydrates??0)} · F {Math.round(e.nutrients.total_fat??0)}</Text></View>
      <Text style={{fontSize:14,color:colors.muted}}>{Math.round(e.nutrients.calories??0)}</Text>
     </Pressable>):<Pressable accessibilityRole="button" onPress={()=>router.push('/food-log')}
      style={{minHeight:36,justifyContent:'center'}}><Text style={{fontSize:13,color:colors.quiet}}>+ Add food</Text></Pressable>}
   </View>
  })}
  <Text style={{fontSize:12,color:colors.muted,marginTop:16}}>Demo data is saved locally on this device.</Text>
 </Shell>;
}
