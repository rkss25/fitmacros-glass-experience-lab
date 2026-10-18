import {useMemo,useState} from 'react';
import {SafeAreaView,ScrollView,StatusBar,StyleSheet,Text,TouchableOpacity,View,useColorScheme} from 'react-native';
import {colors} from '@fitmacros/design';
import {createFoodDefinition,createFoodLog,dailyTotals,type FoodLog} from '@fitmacros/domain/nutrition';

const food=createFoodDefinition({id:'chicken',name:'Chicken Breast',description:'Cooked, skinless',details:'Sample entry',servingLabel:'100 g',photoUri:null,calories:165,proteinG:31,carbsG:0,fatG:4});
const date='2026-10-18';
export default function App(){
 const system=useColorScheme();
 const [choice,setChoice]=useState<'system'|'light'|'dark'>('system');
 const theme=choice==='system'?(system==='dark'?'dark':'light'):choice;
 const tone=colors[theme];
 const [logs,setLogs]=useState<FoodLog[]>([]);
 const total=useMemo(()=>dailyTotals(logs,date),[logs]);
 const add=()=>setLogs(previous=>[...previous,createFoodLog({id:'demo-'+(previous.length+1),food,date,time:'12:30',category:'Lunch',servings:1.5})]);
 return <SafeAreaView style={[styles.root,{backgroundColor:tone.bg}]}>
  <StatusBar barStyle={theme==='dark'?'light-content':'dark-content'}/>
  <ScrollView contentContainerStyle={styles.content}>
   <View style={styles.brand}><Text style={[styles.glyph,{color:tone.accent}]}>✳</Text><View><Text style={[styles.brandName,{color:tone.text}]}>fitmacros</Text><Text style={[styles.eyebrow,{color:tone.muted}]}>EXPERIENCE LAB · NATIVE PILOT</Text></View></View>
   <Text style={[styles.hero,{color:tone.text}]}>One product.{"\n"}Shared logic.</Text>
   <Text style={[styles.copy,{color:tone.muted}]}>Native React Native test consuming the same base-serving nutrition rules and semantic tokens as web. This is not the final design.</Text>
   <View style={[styles.card,{backgroundColor:tone.surface,borderColor:tone.outline}]}>
    <Text style={[styles.heading,{color:tone.text}]}>Sunday sample · Oct 18</Text>
    <View style={styles.grid}>{([
     ['Calories',total.calories+' kcal',tone.calories],['Protein',total.proteinG+' g',tone.protein],['Carbs',total.carbsG+' g',tone.carbs],['Fats',total.fatG+' g',tone.fats]
    ] as const).map(([name,value,color])=><View style={[styles.metric,{backgroundColor:tone.raised}]} key={name}><View style={[styles.dot,{backgroundColor:color}]}/><Text style={{color:tone.muted,fontSize:12}}>{name}</Text><Text style={[styles.number,{color:tone.text}]}>{value}</Text></View>)}</View>
    <Text style={[styles.copy,{color:tone.muted}]}>{logs.length} local logs · One base serving: {food.calories} kcal</Text>
    <TouchableOpacity accessibilityRole="button" style={[styles.cta,{backgroundColor:tone.accent}]} onPress={add}><Text style={{color:tone.onAccent,fontWeight:'700'}}>Log 1.5 servings</Text></TouchableOpacity>
   </View>
   <TouchableOpacity accessibilityRole="button" style={[styles.theme,{borderColor:tone.outline}]} onPress={()=>setChoice(c=>c==='system'?'dark':c==='dark'?'light':'system')}><Text style={{color:tone.text}}>Theme: {choice} ↻</Text></TouchableOpacity>
   <Text style={[styles.legal,{color:tone.muted}]}>PHASE 0 · No production account, AI, camera or billing integration. Device validation remains pending.</Text>
  </ScrollView>
 </SafeAreaView>
}
const styles=StyleSheet.create({
 root:{flex:1},content:{padding:24,paddingBottom:72,gap:20},
 brand:{marginTop:22,flexDirection:'row',alignItems:'center',gap:12},glyph:{fontSize:42},
 brandName:{fontSize:22,fontWeight:'800'},eyebrow:{fontSize:10,fontWeight:'700',letterSpacing:1.3},
 hero:{fontSize:39,lineHeight:43,fontWeight:'800',marginTop:22},copy:{fontSize:14,lineHeight:22},
 card:{borderWidth:1,borderRadius:22,padding:18,gap:17},heading:{fontSize:20,fontWeight:'700'},
 grid:{flexDirection:'row',flexWrap:'wrap',gap:10},metric:{width:'48%',borderRadius:14,padding:15,gap:9},
 dot:{width:13,height:13,borderRadius:7},number:{fontSize:21,fontWeight:'800'},
 cta:{borderRadius:14,padding:16,alignItems:'center'},theme:{alignSelf:'flex-start',borderWidth:1,borderRadius:99,paddingHorizontal:18,paddingVertical:12},
 legal:{fontSize:11,lineHeight:18}
});
