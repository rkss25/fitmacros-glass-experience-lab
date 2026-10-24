import {useAppearance} from '../src/ui/appearance';
import React,{useMemo,useState} from 'react';
import {useRouter} from 'expo-router';
import {Pressable,Text,TextInput,View} from 'react-native';
import {ChevronRight,Search,X} from 'lucide-react-native';
import {foodCatalog,bundledFoodCount,catalogNote} from '../src/data/catalog';
import {searchFoods} from '../src/domain/logic';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {NutrientStrip} from '../src/ui/NutrientIcons';
import {flatCardSurface,colors,spacing,searchFieldFill} from '../src/ui/tokens';
type Category='All'|'Ingredients'|'Prepared dishes';
export default function Library(){
 useAppearance();
 const router=useRouter();
 const [query,setQuery]=useState(''),[category,setCategory]=useState<Category>('All'),[limit,setLimit]=useState(30);
 const result=useMemo(()=>{
  const found=searchFoods(foodCatalog,query,Math.max(limit,80));
  return found.filter(f=>category==='All'||(category==='Prepared dishes'?f.source.includes('FNDDS'):!f.source.includes('FNDDS')));
 },[category,limit,query]);
 return <Shell active="/library" stickyHeader={progress=><ScreenHeader route="/library" title="Library"
   progress={progress} actions={['settings']}/>}>
  <Text style={{fontSize:13,color:'#8E9A91',marginTop:spacing.xs,marginBottom:spacing.base}}>{bundledFoodCount.toLocaleString()} USDA foods on this device</Text>
  <View style={{backgroundColor:searchFieldFill,borderRadius:15,paddingHorizontal:14,minHeight:54,
   flexDirection:'row',alignItems:'center',gap:spacing.sm,marginBottom:spacing.md}}>
   <Search size={20} color={colors.muted}/>
   <TextInput accessibilityLabel="Search library" testID="library-search" placeholder="Search foods and ingredients"
    placeholderTextColor={colors.muted} value={query} onChangeText={v=>{setQuery(v);setLimit(30);}}
    autoCapitalize="none" style={{flex:1,minHeight:52,fontSize:16,color:colors.ink}}/>
   {query.length>0&&<Pressable accessibilityRole="button" accessibilityLabel="Clear library search"
    onPress={()=>setQuery('')}><X size={19} color="#8C9890"/></Pressable>}
  </View>
  <View style={{flexDirection:'row',gap:18,marginBottom:spacing.base}}>
   {(['All','Ingredients','Prepared dishes'] as Category[]).map(item=><Pressable key={item}
    accessibilityRole="button" accessibilityState={{selected:category===item}}
    onPress={()=>{setCategory(item);setLimit(30);}}
    style={{minHeight:43,justifyContent:'center',borderBottomWidth:item===category?2:0,
     borderBottomColor:colors.accent}}>
    <Text style={{fontSize:13,color:category===item?colors.accent:colors.muted,
     fontWeight:category===item?'700':'500'}}>{item}</Text>
   </Pressable>)}
  </View>
  <View style={{...flatCardSurface,borderRadius:20,paddingHorizontal:16}}>
   {result.slice(0,limit).map((food,i)=><Pressable key={food.id} accessibilityRole="button"
    accessibilityLabel={'View '+food.name} onPress={()=>router.push({pathname:'/food-log',params:{foodId:food.id}})}
    style={({pressed})=>({minHeight:78,paddingVertical:13,flexDirection:'row',alignItems:'center',
     gap:spacing.sm,borderTopWidth:i===0?0:1,borderTopColor:'#F0F2F0',opacity:pressed?.65:1})}>
    <View style={{flex:1,gap:6}}>
     <Text style={{fontSize:15,fontWeight:'600',color:'#25332B'}} numberOfLines={2}>{food.name}</Text>
     <Text numberOfLines={1} style={{fontSize:12,color:'#89958E'}}>{food.subtitle}</Text>
     <NutrientStrip nutrients={food.per100} compact/>
    </View>
    <ChevronRight size={18} color="#ADB8B0"/>
   </Pressable>)}
   {result.length===0&&<Text style={{paddingVertical:24,fontSize:14,color:colors.muted}}>No matching foods. Try a different name.</Text>}
  </View>
  {result.length>limit&&<Pressable accessibilityRole="button" accessibilityLabel="Show more library foods"
   onPress={()=>setLimit(n=>n+30)} style={{minHeight:50,justifyContent:'center',alignItems:'center'}}>
   <Text style={{fontSize:14,fontWeight:'600',color:colors.accent}}>Show more</Text>
  </Pressable>}
  <Text style={{fontSize:11,color:'#98A39C',lineHeight:17,marginTop:19}}>{catalogNote}</Text>
 </Shell>;
}
