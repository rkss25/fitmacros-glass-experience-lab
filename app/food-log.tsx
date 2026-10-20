import React,{useMemo,useState} from 'react';
import {useLocalSearchParams,usePathname,useRouter} from 'expo-router';
import {ActivityIndicator,Modal,Platform,Pressable,ScrollView,Text,View} from 'react-native';
import {Plus,Search,ScanBarcode,X} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {foodCatalog} from '../src/data/catalog';
import {dateKey,findByBarcode,makeEntry,makeNutrients,searchFoods,sumNutrient} from '../src/domain/logic';
import type {Food,LogEntry,Meal} from '../src/domain/types';
import {Button,Chip,Field,Heading,Panel} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {colors} from '../src/ui/tokens';
import {NutritionFacts} from '../src/ui/NutritionFacts';
export default function FoodLogRoute(){
 const {entryId,foodId}=useLocalSearchParams<{entryId?:string;foodId?:string}>();
 const {hydrated}=useDemo();
 if(!hydrated)return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator color={colors.forest}/></View>;
 return <FoodLogScreen key={(entryId??'')+':'+(foodId??'')} entryId={entryId} foodId={foodId}/>;
}
function FoodLogScreen({entryId,foodId}:{entryId?:string;foodId?:string}){
 const {state,addEntry,updateEntry,deleteEntry}=useDemo();
 const router=useRouter();
 const pathname=usePathname();
 const [showFacts,setShowFacts]=useState(false),[confirmDelete,setConfirmDelete]=useState(false);
 const initialEntry=state.entries.find(e=>e.id===entryId)??null;
 const initialFood=foodCatalog.find(f=>f.id===(initialEntry?.foodId??foodId))??null;
 const [mode,setMode]=useState<'search'|'barcode'>('search');
 const [query,setQuery]=useState(''); const [barcode,setBarcode]=useState('');
 const [barcodeAsked,setBarcodeAsked]=useState(false);
 const [selected,setSelected]=useState<Food|null>(initialFood);
 const [editing,setEditing]=useState<LogEntry|null>(initialEntry);
 const [grams,setGrams]=useState(initialEntry?String(initialEntry.grams):'100');
 const [meal,setMeal]=useState<Meal>(initialEntry?.meal??'Breakfast');
 const [formError,setFormError]=useState('');
 const results=useMemo(()=>mode==='barcode'?
  (barcodeAsked?[findByBarcode(foodCatalog,barcode)].filter((x):x is Food=>!!x):[]):
  searchFoods(foodCatalog,query),[mode,query,barcode,barcodeAsked]);
 const day=dateKey(),entries=state.entries.filter(e=>e.date===day);
 function choose(food:Food){setShowFacts(false);setConfirmDelete(false);setSelected(food);setEditing(null);setGrams('100');setMeal('Breakfast');setFormError('')}
 function chooseEntry(entry:LogEntry){
  setShowFacts(false);setConfirmDelete(false);setEditing(entry);
  const restored=foodCatalog.find(f=>f.id===entry.foodId);
  const per100=Object.fromEntries(Object.entries(entry.nutrients)
   .filter(([,amount])=>amount!==null)
   .map(([key,amount])=>[key,(amount as number)*100/entry.grams])) as Food['per100'];
  setSelected(restored??{id:entry.foodId,name:entry.foodName,subtitle:'Saved manual food',
   source:'Manual food snapshot',sourceUrl:'',barcode:null,per100});
  setGrams(String(entry.grams));setMeal(entry.meal);setFormError('')}
 function close(){setSelected(null);setEditing(null);setFormError('');setShowFacts(false);setConfirmDelete(false)}
 function save(){if(!selected)return;
  const n=Number(grams);
  if(!Number.isFinite(n)||n<=0||n>5000){setFormError('Enter a serving between 1 and 5000 g.');return}
  try {
   const entry=makeEntry(selected,n,meal,editing?.date??day,editing?.id??'log-'+Date.now()+'-'+Math.random().toString(36).slice(2),editing?.createdAt??Date.now());
   if(editing)updateEntry(entry);else addEntry(entry);
   close();
  }catch(e){setFormError(e instanceof Error?e.message:'Unable to save food')}
 }
 return <Shell active="/food-log">
  <Heading eyebrow="Your food" title="Food Log" subtitle="Find something, choose a serving and add it to your day."/>
  <View style={{flexDirection:'row',gap:9,marginBottom:16}}>
   <Chip label="Food search" selected={mode==='search'} onPress={()=>setMode('search')}/>
   <Chip label="Barcode" selected={mode==='barcode'} onPress={()=>{setMode('barcode');setBarcodeAsked(false)}}/>
  </View>
  <Panel style={{gap:15}}>
   {mode==='search'?<Field label="Search food" testID="food-search" placeholder="Try banana, egg or Cheerios" value={query} onChangeText={setQuery}
     autoCapitalize="none" returnKeyType="search"/>:
     <View style={{gap:9}}>
      <Field label="Enter UPC / EAN" placeholder="016000275263" keyboardType="number-pad" value={barcode}
       onChangeText={v=>{setBarcode(v);setBarcodeAsked(false)}} testID="barcode-input"/>
      <Button title="Find barcode" onPress={()=>setBarcodeAsked(true)} testID="barcode-find"/>
      <Text style={{fontSize:12,color:colors.muted}}>Manual barcode lookup is functional. Camera decoding and online lookup are not connected.</Text>
     </View>}
   {results.length?results.map(food=><Pressable key={food.id} testID={'food-'+food.id} accessibilityRole="button"
     onPress={()=>choose(food)} style={({pressed})=>({minHeight:72,paddingVertical:13,borderTopWidth:1,borderColor:colors.line,
      flexDirection:'row',alignItems:'center',gap:14,opacity:pressed?0.65:1})}>
      <View style={{width:39,height:39,borderRadius:11,backgroundColor:colors.forestLight,alignItems:'center',
       justifyContent:'center'}}><Text style={{color:colors.forest,fontWeight:'700',fontSize:17}}>{food.name[0]}</Text></View>
      <View style={{flex:1,gap:4}}><Text style={{fontSize:15,color:colors.ink,fontWeight:'600'}}>{food.name}</Text>
       <Text style={{fontSize:12,color:colors.muted}}>{food.subtitle} · {Math.round(food.per100.calories??0)} kcal</Text></View>
      <Plus size={21} strokeWidth={1.6} color={colors.forest}/>
     </Pressable>):<View style={{paddingVertical:23,gap:8,alignItems:'center'}}>
      {mode==='barcode'?<ScanBarcode color={colors.quiet} size={26}/>:<Search color={colors.quiet} size={26}/>}
      <Text style={{color:colors.ink,fontWeight:'700'}}>No matching food</Text>
      <Text style={{color:colors.muted,fontSize:13,textAlign:'center'}}>
       {mode==='barcode'?'No verified local barcode match. Live providers are disabled.':'Try another food in the small bundled demo catalog.'}
      </Text></View>}
  </Panel>
  <View style={{marginTop:17,maxWidth:240}}>
    <Button title="Create manual food" kind="secondary" onPress={()=>router.push('/manual')}/>
  </View>
  <View style={{marginTop:30,marginBottom:13,flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
    <Text style={{fontSize:19,fontWeight:'700',color:colors.ink}}>Today’s entries</Text>
    <Text style={{fontSize:12,color:colors.muted}}>{entries.length} foods · {Math.round(sumNutrient(entries,'calories').value)} kcal</Text>
  </View>
  <Panel style={{paddingVertical:6}}>
   {entries.length?entries.map(entry=><Pressable key={entry.id} onPress={()=>chooseEntry(entry)}
     accessibilityRole="button" accessibilityLabel={'Edit '+entry.foodName} style={{paddingVertical:14,
      borderBottomWidth:1,borderBottomColor:colors.line,flexDirection:'row',justifyContent:'space-between',gap:10}}>
     <View style={{flex:1,gap:3}}><Text style={{fontSize:14,fontWeight:'700',color:colors.ink}}>{entry.foodName}</Text>
      <Text style={{fontSize:12,color:colors.muted}}>{entry.meal} · {entry.grams} g</Text></View>
     <Text style={{fontSize:14,color:colors.ink}}>{Math.round(entry.nutrients.calories??0)} kcal</Text>
   </Pressable>):<Text style={{color:colors.muted,paddingVertical:20}}>Your diary is empty.</Text>}
  </Panel>
  <Modal visible={Boolean(selected)&&pathname==='/food-log'} transparent
   animationType={Platform.OS==='web'?'none':'slide'} onRequestClose={close}>
   <View style={{flex:1,backgroundColor:'rgba(21,31,26,.36)',justifyContent:'flex-end',alignItems:'center'}}>
    <Pressable accessibilityLabel="Close food editor" onPress={close} style={{flex:1,width:'100%'}}/>
    <View style={{width:'100%',maxWidth:620,maxHeight:'86%',backgroundColor:colors.paper,
     borderTopLeftRadius:25,borderTopRightRadius:25,paddingHorizontal:24,paddingTop:19,paddingBottom:32}}>
     <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:18}}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
       <Text style={{fontSize:22,fontWeight:'700',color:colors.ink,flex:1}}>{selected?.name}</Text>
       <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Close" style={{padding:9}}>
        <X color={colors.muted} size={22}/></Pressable></View>
      <Text style={{fontSize:12,color:colors.muted,marginTop:-10}}>{selected?.source} · Nutrients based on 100 g</Text>
      <Field label="Serving size (grams)" value={grams} onChangeText={setGrams} keyboardType="decimal-pad" testID="serving-grams"/>
      <Text style={{fontSize:13,fontWeight:'700',color:colors.ink}}>Meal</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
       {(['Breakfast','Lunch','Dinner','Snack'] as Meal[]).map(m=><Chip key={m} label={m} selected={meal===m} onPress={()=>setMeal(m)}/>)}
      </View>
      <Panel style={{backgroundColor:colors.canvas,gap:14}}>
       <Text style={{fontSize:14,fontWeight:'700',color:colors.ink}}>Nutrition for this serving</Text>
       <View style={{flexDirection:'row',justifyContent:'space-between',flexWrap:'wrap',gap:9}}>
        {([['calories','Calories','kcal'],['protein','Protein','g'],['carbohydrates','Carbs','g'],['total_fat','Fat','g']] as const).map(([key,label,unit])=>
         <View key={key} style={{minWidth:105}}><Text style={{fontSize:12,color:colors.muted}}>{label}</Text>
          <Text style={{fontSize:17,fontWeight:'700',color:colors.ink}}>{Math.round((selected?.per100[key]??0)*Number(grams||0)/100)} {unit}</Text>
         </View>)}
       </View>
      </Panel>
      {selected&&Number(grams)>0&&Number.isFinite(Number(grams))?
       <View style={{gap:9}}>
        <Button title={showFacts?'Hide nutrition facts':'View all 37 nutrients'} kind="secondary"
         onPress={()=>setShowFacts(!showFacts)} testID="toggle-nutrition-facts"/>
        {showFacts?<NutritionFacts nutrients={makeNutrients(selected,Number(grams))} source={selected.source}/>:null}
       </View>:null}
      {formError&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{formError}</Text>}
      <Button title={editing?'Save changes':'Add to diary'} onPress={save} testID="save-food"/>
      {editing&&(!confirmDelete?
        <Button title="Delete this entry" kind="danger" onPress={()=>setConfirmDelete(true)} testID="delete-food"/>:
        <View style={{gap:9}}><Text style={{color:colors.danger}}>Delete this entry permanently from the demo diary?</Text>
          <Button title="Confirm delete" kind="danger" onPress={()=>{deleteEntry(editing.id);close()}} testID="confirm-delete"/>
          <Button title="Cancel" kind="quiet" onPress={()=>setConfirmDelete(false)}/></View>)}
     </ScrollView>
    </View>
   </View>
  </Modal>
 </Shell>;
}
