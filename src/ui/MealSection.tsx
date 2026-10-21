import React,{useState} from 'react';
import {Pressable,Text,View} from 'react-native';
import {ChevronDown,Plus,Trash2} from 'lucide-react-native';
import type {LogEntry,Meal,Nutrients} from '../domain/types';
import {NutrientStrip} from './NutrientIcons';
import {displayNumber} from './metricMath';
import {colors,spacing,radii} from './tokens';
import {GlassSurface} from './Shell';

type Props={meal:Meal;foods:LogEntry[];totals:Nutrients|null;
 onAdd:()=>void;onDetails:(entry:LogEntry)=>void;onDelete:(entry:LogEntry)=>void};
export function MealSection({meal,foods,totals,onAdd,onDetails,onDelete}:Props){
 const [collapsed,setCollapsed]=useState(false);
 const expandable=foods.length>=2,short=collapsed&&expandable;
 return <View style={{gap:spacing.xs}}>
  <View style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>{meal}</Text>
   {expandable&&<Pressable accessibilityRole="button" accessibilityLabel={(short?'Expand ':'Collapse ')+meal}
    accessibilityState={{expanded:!short}} onPress={()=>setCollapsed(v=>!v)}
    style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
    <ChevronDown size={22} color={colors.ink}
     style={{transform:[{rotate:short?'0deg':'180deg'}]}}/>
   </Pressable>}
  </View>
  <View style={{backgroundColor:colors.paper,borderRadius:radii.card,overflow:'hidden'}}>
   {short?<View style={{paddingHorizontal:spacing.base,paddingTop:spacing.md,paddingBottom:spacing.sm,gap:spacing.xs}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{foods.length} Entries</Text>
     <Text numberOfLines={1} style={{fontSize:13,color:colors.muted}}>
      {foods[0]?.foodName}{foods.length>1?' and '+(foods.length-1)+' more':''}
     </Text>
     {totals&&<View style={{paddingTop:spacing.sm}} testID={'meal-nutrients-'+meal}>
      <NutrientStrip nutrients={totals}/>
     </View>}
    </View>:foods.length?foods.map((entry,i)=><View key={entry.id}>
     {i>0&&<View style={{height:1,backgroundColor:colors.line,marginHorizontal:spacing.base}}/>}
     <View style={{flexDirection:'row',alignItems:'center',paddingHorizontal:spacing.base,
      paddingVertical:spacing.sm,gap:spacing.sm}}>
      <Pressable accessibilityRole="button" accessibilityLabel={'Edit '+entry.foodName}
       onPress={()=>onDetails(entry)} style={{flex:1,minWidth:0,gap:spacing.xs,minHeight:49,justifyContent:'center'}}>
       <Text numberOfLines={2} style={{fontSize:15,fontWeight:'500',color:colors.ink}}>{entry.foodName}</Text>
       <Text style={{fontSize:12,color:colors.muted}}>{displayNumber(entry.grams)} g</Text>
       <NutrientStrip nutrients={entry.nutrients}/>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={'Delete '+entry.foodName}
       onPress={()=>onDelete(entry)} style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
       <Trash2 size={18} strokeWidth={1.9} color={colors.muted}/>
      </Pressable>
     </View>
    </View>):<Text style={{padding:spacing.base,fontSize:13,color:colors.muted}}>No entries</Text>}
  </View>
  <View style={{minHeight:48,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:spacing.sm,
   paddingLeft:spacing.xs}}>
   {!short&&totals?<View testID={'meal-nutrients-'+meal} style={{flex:1,minWidth:0}}>
    <NutrientStrip nutrients={totals}/>
   </View>:<View style={{flex:1}}/>}
   <GlassSurface style={{width:44,height:44,borderRadius:22,overflow:'hidden'}}>
    <Pressable accessibilityRole="button" accessibilityLabel={'Add food to '+meal}
     onPress={onAdd} style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}>
     <Plus size={21} strokeWidth={2.1} color={colors.accent}/>
    </Pressable>
   </GlassSurface>
  </View>
 </View>;
}
