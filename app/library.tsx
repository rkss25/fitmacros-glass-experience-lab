import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Pressable,Text,View} from 'react-native';
import {ChevronRight} from 'lucide-react-native';
import {foodCatalog,catalogNote} from '../src/data/catalog';
import {searchFoods} from '../src/domain/logic';
import {Field,Heading,Panel} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {colors} from '../src/ui/tokens';
export default function Library(){
 const [query,setQuery]=useState(''),router=useRouter(),results=searchFoods(foodCatalog,query);
 return <Shell active="/library">
  <Heading eyebrow="Curated essentials" title="Food Library" subtitle="A small local USDA-linked collection to try without connecting to any services."/>
  <Panel style={{gap:12}}>
   <Field label="Search library" placeholder="Search foods" value={query} onChangeText={setQuery}/>
   {results.map(food=><Pressable key={food.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/food-log',params:{foodId:food.id}})}
    style={{minHeight:64,paddingVertical:12,borderTopWidth:1,borderColor:colors.line,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <View style={{gap:4,flex:1}}><Text style={{fontSize:15,color:colors.ink,fontWeight:'600'}}>{food.name}</Text>
     <Text style={{fontSize:12,color:colors.muted}}>{Math.round(food.per100.calories??0)} kcal per 100 g · {food.source}</Text></View>
    <ChevronRight color={colors.quiet} size={20}/>
   </Pressable>)}
   {results.length===0&&<Text style={{color:colors.muted,paddingVertical:20}}>No matching food in the local collection.</Text>}
  </Panel>
  <Text style={{color:colors.muted,fontSize:12,lineHeight:19,marginTop:15}}>{catalogNote}</Text>
 </Shell>;
}
