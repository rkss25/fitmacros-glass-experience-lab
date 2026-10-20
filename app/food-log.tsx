import React,{useMemo,useState} from 'react';
import {useLocalSearchParams,usePathname,useRouter} from 'expo-router';
import {ActivityIndicator,Modal,Platform,Pressable,ScrollView,Text,TextInput,View} from 'react-native';
import {ArrowLeft,ChevronDown,Plus,Search,ScanBarcode,X} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {foodCatalog,bundledFoodCount} from '../src/data/catalog';
import {dateKey,findByBarcode,makeEntry,makeNutrients,searchFoods} from '../src/domain/logic';
import type {Food,LogEntry,Meal,NutrientKey} from '../src/domain/types';
import {Button,Chip,Field} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {colors,macroColors} from '../src/ui/tokens';
import {NutritionFacts} from '../src/ui/NutritionFacts';

type Filter='All'|'Ingredients'|'Prepared dishes';
const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const macros:[NutrientKey,string][]=[
 ['calories',macroColors.calories],['carbohydrates',macroColors.carbohydrates],
 ['total_fat',macroColors.total_fat],['protein',macroColors.protein]];
const label=(v:number|null|undefined)=>v==null?'—':String(Math.round(v));
export default function FoodLogRoute(){
 const {entryId,foodId,day,meal}=useLocalSearchParams<{entryId?:string;foodId?:string;day?:string;meal?:Meal}>();
 const {hydrated}=useDemo();
 if(!hydrated)return <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
  <ActivityIndicator color={colors.forest}/></View>;
 return <FoodLogScreen key={[entryId,foodId,day,meal].join(':')}
  entryId={entryId} foodId={foodId} dayParam={day} mealParam={meal}/>;
}
function FoodLogScreen({entryId,foodId,dayParam,mealParam}:{entryId?:string;foodId?:string;dayParam?:string;mealParam?:Meal}){
 const router=useRouter(),pathname=usePathname();
 const {state,addEntry,updateEntry,deleteEntry}=useDemo();
 const today=dayParam&&/^\d{4}-\d{2}-\d{2}$/.test(dayParam)?dayParam:dateKey();
 const initialEntry=state.entries.find(e=>e.id===entryId)??null;
 const initialFood=foodCatalog.find(f=>f.id===(initialEntry?.foodId??foodId))??null;
 const savedSnapshot:Food|null=initialEntry&&!initialFood?{
  id:initialEntry.foodId,name:initialEntry.foodName,subtitle:'Logged snapshot',source:'Saved food snapshot',
  sourceUrl:'',barcode:null,
  per100:Object.fromEntries(Object.entries(initialEntry.nutrients).map(([key,amount])=>[
   key,amount===null?null:amount*100/initialEntry.grams])) as Food['per100']
 }:null;
 const [selected,setSelected]=useState<Food|null>(initialFood??savedSnapshot),[editing,setEditing]=useState<LogEntry|null>(initialEntry);
 const [mode,setMode]=useState<'search'|'barcode'>('search');
 const [query,setQuery]=useState(''),[barcode,setBarcode]=useState('');
 const [barcodeAsked,setBarcodeAsked]=useState(false),[filter,setFilter]=useState<Filter>('All');
 const [limit,setLimit]=useState(30),[grams,setGrams]=useState(initialEntry?String(initialEntry.grams):'100');
 const [meal,setMeal]=useState<Meal>(initialEntry?.meal??mealParam??'Breakfast');
 const [showFacts,setShowFacts]=useState(false),[confirmDelete,setConfirmDelete]=useState(false);
 const [formError,setFormError]=useState('');
 const results=useMemo(()=>{
  if(mode==='barcode')return barcodeAsked?[findByBarcode(foodCatalog,barcode)].filter((f):f is Food=>Boolean(f)):[];
  const batch=searchFoods(foodCatalog,query,Math.max(80,limit));
  return batch.filter(f=>filter==='All'||(filter==='Prepared dishes'?f.source.includes('FNDDS'):!f.source.includes('FNDDS')));
 },[barcode,barcodeAsked,filter,limit,mode,query]);
 const shown=results.slice(0,limit);
 function choose(food:Food){setSelected(food);setEditing(null);setGrams('100');setMeal(mealParam??'Breakfast');
  setShowFacts(false);setConfirmDelete(false);setFormError('');}
 function close(){setSelected(null);setEditing(null);setShowFacts(false);setConfirmDelete(false);setFormError('');}
 function done(){const returnDay=editing?.date??today;close();router.replace({pathname:'/today',params:{day:returnDay}});}
 function save(){
  if(!selected)return;
  const n=Number(grams);
  if(!Number.isFinite(n)||n<=0||n>5000){setFormError('Enter a serving between 1 and 5000 g.');return;}
  try{
   const entry=makeEntry(selected,n,meal,editing?.date??today,
    editing?.id??'log-'+Date.now()+'-'+Math.random().toString(36).slice(2),
    editing?.createdAt??Date.now());
   if(editing)updateEntry(entry);else addEntry(entry);
   done();
  }catch(e){setFormError(e instanceof Error?e.message:'Unable to save this food.');}
 }
 return <Shell active="/food-log">
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:20}}>
   <Pressable accessibilityRole="button" accessibilityLabel="Back to Food Log" onPress={()=>router.replace({pathname:'/today',params:{day:today}})}
    style={{minHeight:44,flexDirection:'row',alignItems:'center',gap:5}}>
    <ArrowLeft color={colors.forest} size={19}/>
    <Text style={{fontSize:15,color:colors.forest,fontWeight:'600'}}>Food Log</Text>
   </Pressable>
   <Text style={{fontSize:18,fontWeight:'700',color:colors.ink}}>Add Food</Text>
   <Pressable accessibilityRole="button" accessibilityLabel="Create manual food" onPress={()=>router.push('/manual')}
    style={{minHeight:44,justifyContent:'center',paddingHorizontal:3}}>
    <Text style={{color:colors.forest,fontSize:14,fontWeight:'600'}}>Manual</Text>
   </Pressable>
  </View>
  <View style={{flexDirection:'row',gap:9,marginBottom:17}}>
   <Chip label="Food search" selected={mode==='search'} onPress={()=>setMode('search')}/>
   <Chip label="Barcode" selected={mode==='barcode'} onPress={()=>{setMode('barcode');setBarcodeAsked(false);}}/>
  </View>
  {mode==='search'?<View>
   <View style={{backgroundColor:'#E9ECEA',borderRadius:15,paddingHorizontal:14,
    minHeight:54,flexDirection:'row',alignItems:'center',gap:10,marginBottom:13}}>
    <Search size={21} color="#7F8B85"/>
    <TextInput accessibilityLabel="Search food" testID="food-search" value={query}
     onChangeText={s=>{setQuery(s);setLimit(30);}} placeholder="Search foods and ingredients"
     placeholderTextColor="#87918B" autoCapitalize="none" returnKeyType="search"
     style={{minHeight:52,flex:1,color:colors.ink,fontSize:16}}/>
    {query.length>0&&<Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={()=>setQuery('')}>
      <X color="#7F8B85" size={19}/>
    </Pressable>}
   </View>
   <View style={{flexDirection:'row',alignItems:'center',gap:18,marginBottom:15}}>
    {(['All','Ingredients','Prepared dishes'] as Filter[]).map(option=><Pressable key={option}
     accessibilityRole="button" accessibilityState={{selected:filter===option}}
     onPress={()=>{setFilter(option);setLimit(30);}}
     style={{minHeight:43,justifyContent:'center',borderBottomWidth:filter===option?2:0,
      borderBottomColor:colors.forest}}>
     <Text style={{fontSize:13,color:filter===option?colors.forestDeep:'#87918B',
      fontWeight:filter===option?'700':'500'}}>{option}</Text>
    </Pressable>)}
   </View>
  </View>:<View style={{gap:10,marginBottom:18}}>
   <Field label="Enter UPC / EAN" testID="barcode-input" value={barcode}
    placeholder="016000275263" keyboardType="number-pad"
    onChangeText={v=>{setBarcode(v);setBarcodeAsked(false);}}/>
   <Button title="Find barcode" onPress={()=>setBarcodeAsked(true)} testID="barcode-find"/>
   <Text style={{fontSize:12,color:colors.muted}}>Offline verified UPC lookup. Camera and online services are not connected.</Text>
  </View>}
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:11}}>
   <Text style={{fontSize:15,fontWeight:'700',color:colors.ink}}>
    {mode==='barcode'?'Barcode match':query?'Search results':'Suggested foods'}
   </Text>
   {mode==='search'&&<Text style={{fontSize:12,color:'#8A968F'}}>{bundledFoodCount.toLocaleString()} offline USDA foods</Text>}
  </View>
  <View style={{backgroundColor:'#FFFFFF',borderRadius:20,paddingHorizontal:15}}>
   {shown.map((food,index)=><Pressable key={food.id} testID={'food-'+food.id}
    accessibilityRole="button" accessibilityLabel={'Select '+food.name} onPress={()=>choose(food)}
    style={({pressed})=>({minHeight:77,paddingVertical:12,borderTopWidth:index?1:0,
     borderTopColor:'#EFF2EF',opacity:pressed?.6:1,flexDirection:'row',alignItems:'center',gap:12})}>
    <View style={{flex:1,gap:5}}>
     <Text numberOfLines={2} style={{fontSize:15,color:'#25332B',fontWeight:'600'}}>{food.name}</Text>
     <Text numberOfLines={1} style={{fontSize:12,color:'#89968E'}}>{food.subtitle}</Text>
     <View style={{flexDirection:'row',alignItems:'center',gap:11,flexWrap:'wrap'}}>
      {macros.map(([k,c])=><View key={k} style={{flexDirection:'row',alignItems:'center',gap:3}}>
       <View style={{backgroundColor:c,width:7,height:7,borderRadius:4}}/>
       <Text style={{fontSize:11,color:'#6E7D73'}}>{label(food.per100[k])}</Text>
      </View>)}
     </View>
    </View>
    <Plus size={20} color={colors.forest}/>
   </Pressable>)}
   {!shown.length&&<View style={{minHeight:120,alignItems:'center',justifyContent:'center',gap:10}}>
    {mode==='barcode'?<ScanBarcode size={25} color="#A4ADA6"/>:<Search size={24} color="#A4ADA6"/>}
    <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>No matching food</Text>
    <Text style={{fontSize:12,color:colors.muted,textAlign:'center'}}>
     {mode==='barcode'?'No verified barcode in this offline catalog.':'Try another search or create a manual food.'}
    </Text>
   </View>}
  </View>
  {results.length>shown.length&&<Pressable accessibilityRole="button" accessibilityLabel="Show more foods"
   onPress={()=>setLimit(v=>v+30)} style={{minHeight:49,alignItems:'center',justifyContent:'center'}}>
   <Text style={{fontSize:14,fontWeight:'600',color:colors.forest}}>Show more foods</Text>
  </Pressable>}
  <Text style={{fontSize:11,color:'#9BA69F',marginTop:18}}>
   USDA FoodData Central · locally bundled · nutrients per 100 g
  </Text>
  <Modal visible={Boolean(selected)&&pathname==='/food-log'} transparent
   animationType={Platform.OS==='web'?'none':'slide'} onRequestClose={close}>
   <View style={{flex:1,justifyContent:'flex-end',alignItems:'center',backgroundColor:'rgba(25,34,29,.38)'}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Dismiss food editor"
     onPress={close} style={{flex:1,width:'100%'}}/>
    <View style={{width:'100%',maxWidth:620,maxHeight:'87%',backgroundColor:'#FFFFFF',
     borderTopLeftRadius:26,borderTopRightRadius:26,paddingTop:18,paddingHorizontal:21,paddingBottom:28}}>
     <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{gap:16}}>
      <View style={{flexDirection:'row',alignItems:'flex-start',gap:12}}>
       <View style={{flex:1,gap:5}}>
        <Text style={{fontSize:21,color:colors.ink,fontWeight:'700'}}>{selected?.name}</Text>
        <Text style={{fontSize:12,color:colors.muted}}>{selected?.source}</Text>
       </View>
       <Pressable accessibilityRole="button" accessibilityLabel="Close food editor" onPress={close}
        style={{width:42,height:42,alignItems:'center',justifyContent:'center'}}>
        <X color={colors.muted} size={22}/>
       </Pressable>
      </View>
      <Field label="Serving size (grams)" value={grams} onChangeText={setGrams}
       keyboardType="decimal-pad" testID="serving-grams"/>
      <Text style={{fontSize:13,fontWeight:'700',color:colors.ink}}>Meal</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
       {meals.map(m=><Chip key={m} label={m} selected={meal===m} onPress={()=>setMeal(m)}/>)}
      </View>
      <View style={{backgroundColor:'#F5F7F5',borderRadius:17,padding:16,gap:11}}>
       <Text style={{fontSize:13,fontWeight:'700',color:colors.ink}}>Nutrition for this serving</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',gap:10}}>
        {macros.map(([k,c])=><View key={k} style={{flexBasis:'22%',flexGrow:1,minWidth:95,gap:5}}>
         <Text style={{fontSize:11,color:colors.muted}}>
          {k==='calories'?'Calories':k==='carbohydrates'?'Carbs':k==='total_fat'?'Fat':'Protein'}</Text>
         <Text style={{fontSize:18,fontWeight:'700',color:c}}>
          {label(selected?.per100[k]==null?null:selected.per100[k]!*Number(grams||0)/100)}
         </Text>
        </View>)}
       </View>
      </View>
      {selected&&Number(grams)>0&&Number.isFinite(Number(grams))&&<View style={{gap:10}}>
       <Pressable accessibilityRole="button" accessibilityLabel="View all 37 nutrients"
        onPress={()=>setShowFacts(v=>!v)} style={{minHeight:44,flexDirection:'row',
        alignItems:'center',justifyContent:'space-between'}}>
        <Text style={{fontSize:14,fontWeight:'600',color:colors.forest}}>All 37 nutrients</Text>
        <ChevronDown size={17} color={colors.forest} style={{transform:[{rotate:showFacts?'180deg':'0deg'}]}}/>
       </Pressable>
       {showFacts&&<NutritionFacts nutrients={makeNutrients(selected,Number(grams))} source={selected.source}/>}
      </View>}
      {formError&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{formError}</Text>}
      <Button title={editing?'Save changes':'Add to diary'} onPress={save} testID="save-food"/>
      {editing&&<View style={{gap:10}}>
       {!confirmDelete?<Button title="Delete this entry" kind="danger" onPress={()=>setConfirmDelete(true)} testID="delete-food"/>:
        <View style={{gap:9}}>
         <Text style={{fontSize:13,color:colors.danger}}>Delete this food entry?</Text>
         <Button title="Confirm delete" kind="danger" testID="confirm-delete"
          onPress={()=>{deleteEntry(editing.id);done();}}/>
         <Button title="Cancel" kind="quiet" onPress={()=>setConfirmDelete(false)}/>
        </View>}
      </View>}
     </ScrollView>
    </View>
   </View>
  </Modal>
 </Shell>;
}
