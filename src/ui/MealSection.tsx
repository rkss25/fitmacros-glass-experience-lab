import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronDown,Plus,Trash2} from 'lucide-react-native';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {NutrientStrip} from './NutrientIcons';
import {displayNumber} from './metricMath';
import {colors} from './tokens';
import {GlassSurface} from './Shell';

type Props={meal:Meal;foods:LogEntry[];totals:Nutrients|null;
 onAdd:()=>void;onDetails:(entry:LogEntry)=>void;onDelete:(entry:LogEntry)=>void};
export function MealSection({meal,foods,totals,onAdd,onDetails,onDelete}:Props){
 const [collapsed,setCollapsed]=useState(false);
 const expandable=foods.length>=2;
 const short=collapsed&&expandable;
 return <View style={{gap:7}}>
  <View style={{minHeight:36,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>{meal}</Text>
   {expandable&&<Pressable accessibilityRole="button"
    accessibilityLabel={(short?'Expand ':'Collapse ')+meal}
    accessibilityState={{expanded:!short}} onPress={()=>setCollapsed(v=>!v)}
    style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
    <ChevronDown size={20} color={colors.ink}
     style={{transform:[{rotate:short?'0deg':'180deg'}]}}/>
   </Pressable>}
  </View>
  <View style={{backgroundColor:'#FFFFFF',borderRadius:22,overflow:'hidden'}}>
   {short?<View style={{paddingHorizontal:15,paddingTop:14,paddingBottom:11,gap:5}}>
     <Text style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{foods.length} Entries</Text>
     <Text numberOfLines={1} style={{fontSize:13,color:colors.muted}}>
      {foods[0]?.foodName}{foods.length>1?' and '+(foods.length-1)+' more':''}
     </Text>
    </View>:foods.length>0?foods.map((entry,i)=><View key={entry.id}>
     {i>0&&<View style={{height:1,backgroundColor:colors.line,marginHorizontal:15}}/>}
     <View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:15,paddingVertical:10,gap:8}}>
      <Pressable accessibilityRole="button" accessibilityLabel={'Edit '+entry.foodName}
       onPress={()=>onDetails(entry)} style={{flex:1,minWidth:0,gap:4,minHeight:49,justifyContent:'center'}}>
       <Text numberOfLines={2} style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{entry.foodName}</Text>
       <Text style={{fontSize:12,color:colors.muted}}>{displayNumber(entry.grams)} g</Text>
       <NutrientStrip nutrients={entry.nutrients}/>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={'Delete '+entry.foodName}
       onPress={()=>onDelete(entry)} style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
       <Trash2 size={18} strokeWidth={1.9} color={colors.muted}/>
      </Pressable>
     </View>
    </View>):<Text style={{paddingHorizontal:15,paddingVertical:16,fontSize:13,color:colors.muted}}>No entries</Text>}
   {!!totals&&<View testID={'meal-nutrients-'+meal}
    style={{paddingHorizontal:15,paddingTop:11,paddingBottom:13,borderTopWidth:1,borderTopColor:colors.line}}>
    <NutrientStrip nutrients={totals}/>
   </View>}
  </View>
  <View style={{alignItems:'flex-end',paddingRight:3}}>
   <GlassSurface style={{width:44,height:44,borderRadius:22,overflow:'hidden'}}>
    <Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal}
     onPress={onAdd} style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
     <Plus size={21} strokeWidth={2.1} color={colors.accent}/>
    </Pressable>
   </GlassSurface>
  </View>
 </View>;
}
