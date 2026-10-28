import {useAppearance} from '../src/ui/appearance';
import React,{useMemo,useRef,useState} from 'react';
import {useLocalSearchParams,usePathname,useRouter} from 'expo-router';
import {ActivityIndicator,Text,TextInput,View} from 'react-native';
import {ChevronDown,Plus,Search,ScanBarcode,X} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {foodCatalog,bundledFoodCount} from '../src/data/catalog';
import {dateKey,findByBarcode,makeEntry,makeNutrients,searchFoods} from '../src/domain/logic';
import {defaultLogAmount,foodMeasureUnit,gramsToMeasured,measuredToGrams,numberText} from '../src/domain/servingAmount';
import type {Food,LogEntry,Meal,NutrientKey} from '../src/domain/types';
import {Button,Chip,Field} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {MatteAction} from '../src/ui/MatteAction';
import {FlatIconAction} from '../src/ui/FlatIconAction';
import {PageHeader} from '../src/ui/PageHeader';
import {FixedModal,FloatingModal} from '../src/ui/ModalPresentation';
import {colors,macroColors,spacing,flatCardSurface,fixedModalCardFill,searchFieldFill,radii,typography} from '../src/ui/tokens';
import {NutritionFacts} from '../src/ui/NutritionFacts';
import {FoodResultContent} from '../src/ui/FoodResultContent';

type Filter='All'|'Ingredients'|'Prepared dishes';
const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const macros:[NutrientKey,string][]=[
 ['calories',macroColors.calories],['carbohydrates',macroColors.carbohydrates],
 ['total_fat',macroColors.total_fat],['protein',macroColors.protein]];
const label=(v:number|null|undefined)=>v==null?'—':String(Math.round(v));
// Called from the Save event only. Never obtain timestamps or randomness during render.
function newLogStamp(){
 const createdAt=Date.now();
 return {id:'log-'+createdAt+'-'+Math.random().toString(36).slice(2),createdAt};
}
export default function FoodLogRoute(){
 useAppearance();
 const {entryId,foodId,day,meal}=useLocalSearchParams<{entryId?:string;foodId?:string;day?:string;meal?:Meal}>();
 const {hydrated}=useDemo();
 if(!hydrated)return <View style={{flex:1,alignItems:'center',justifyContent:'center'}}>
  <ActivityIndicator color={colors.accent}/></View>;
 return <FoodLogScreen key={[entryId,foodId,day,meal].join(':')}
  entryId={entryId} foodId={foodId} dayParam={day} mealParam={meal}/>;
}
function FoodLogScreen({entryId,foodId,dayParam,mealParam}:{entryId?:string;foodId?:string;dayParam?:string;mealParam?:Meal}){
 const {isDark}=useAppearance();
 const router=useRouter(),pathname=usePathname();
 const {state,updateEntry,deleteEntry}=useDemo();
 const today=dayParam&&/^\d{4}-\d{2}-\d{2}$/.test(dayParam)?dayParam:dateKey();
 const initialEntry=state.entries.find(e=>e.id===entryId)??null;
 const initialFood=foodCatalog.find(f=>f.id===(initialEntry?.foodId??foodId))??null;
 const savedSnapshot:Food|null=initialEntry?{
  id:initialEntry.foodId,name:initialEntry.foodName,subtitle:'Logged snapshot',source:'Saved food snapshot',
  servingGrams:initialEntry.servingGrams,quantityGrams:initialEntry.quantityGrams,
  measureUnit:initialEntry.measureUnit,gramsPerMl:initialEntry.gramsPerMl,
  sourceUrl:'',barcode:null,
  per100:Object.fromEntries(Object.entries(initialEntry.nutrients).map(([key,amount])=>[
   key,amount===null?null:amount*100/initialEntry.grams])) as Food['per100']
 }:null;
 const [selected,setSelected]=useState<Food|null>(savedSnapshot??initialFood),[editing,setEditing]=useState<LogEntry|null>(initialEntry);
 const [mode,setMode]=useState<'search'|'barcode'>('search');
 const [query,setQuery]=useState(''),[barcode,setBarcode]=useState('');
 const [barcodeAsked,setBarcodeAsked]=useState(false),[filter,setFilter]=useState<Filter>('All');
 const [limit,setLimit]=useState(30),[grams,setGrams]=useState(initialEntry?
  numberText(gramsToMeasured(initialEntry.grams,initialEntry.measureUnit??'g',initialEntry.gramsPerMl)):
  initialFood?String(defaultLogAmount(initialFood)):'100');
 const [meal,setMeal]=useState<Meal>(initialEntry?.meal??mealParam??'Breakfast');
 const [showFacts,setShowFacts]=useState(false),[confirmDelete,setConfirmDelete]=useState(false);
 const [formError,setFormError]=useState('');
 const [saving,setSaving]=useState(false);
 const savePending=useRef(false);
 const activeUnit=selected?foodMeasureUnit(selected):'g';
 const enteredGrams=measuredToGrams(Number(grams),activeUnit,selected?.gramsPerMl);
 const baselineAmount=editing?
  numberText(gramsToMeasured(editing.grams,editing.measureUnit??'g',editing.gramsPerMl)):
  selected?String(defaultLogAmount(selected)):'100';
 const dirtySelection=Boolean(selected&&(grams!==baselineAmount||
  meal!==(editing?.meal??mealParam??'Breakfast')));
 const results=useMemo(()=>{
  if(mode==='barcode')return barcodeAsked?[findByBarcode(foodCatalog,barcode)].filter((f):f is Food=>Boolean(f)):[];
  const batch=searchFoods(foodCatalog,query,Math.max(80,limit));
  return batch.filter(f=>filter==='All'||(filter==='Prepared dishes'?f.source.includes('FNDDS'):!f.source.includes('FNDDS')));
 },[barcode,barcodeAsked,filter,limit,mode,query]);
 const shown=results.slice(0,limit);
 function choose(food:Food){setSelected(food);setEditing(null);setGrams(String(defaultLogAmount(food)));setMeal(mealParam??'Breakfast');
  setShowFacts(false);setConfirmDelete(false);setFormError('');}
 function close(){setSelected(null);setEditing(null);setShowFacts(false);setConfirmDelete(false);setFormError('');}
 function done(){const returnDay=editing?.date??today;close();router.replace({pathname:'/today',params:{day:returnDay}});}
 async function save(){
  if(!selected||savePending.current)return;
  const n=enteredGrams;
  if(!Number.isFinite(n)||n<=0||n>5000){setFormError('Enter a valid amount up to 5000 g equivalent.');return;}
  savePending.current=true;setSaving(true);setFormError('');
  try{
   const stamp=newLogStamp();
   const entry=makeEntry(selected,n,meal,editing?.date??today,
    editing?.id??stamp.id,editing?.createdAt??stamp.createdAt);
   // updateEntry upserts new and existing IDs; only navigate after durable acknowledgement.
   await updateEntry(entry);
   done();
  }catch(e){setFormError(e instanceof Error?e.message:'Unable to save this food. Try again.');}
  finally{savePending.current=false;setSaving(false);}
 }
 return <Shell active="/food-log" stickyHeader={progress=><PageHeader title="Add Food" progress={progress}
  backPreviewLabel="Food Logs" onBack={()=>{if(!savePending.current)router.replace({pathname:'/today',params:{day:today}});}}
  action={{label:'Manual',onPress:()=>router.push('/manual')}}/>}>
  <View style={{flexDirection:'row',gap:spacing.sm,marginBottom:spacing.base}}>
   <Chip label="Food search" selected={mode==='search'} onPress={()=>setMode('search')}/>
   <Chip label="Barcode" selected={mode==='barcode'} onPress={()=>{setMode('barcode');setBarcodeAsked(false);}}/>
  </View>
  {mode==='search'?<View>
   <View style={{backgroundColor:searchFieldFill,borderRadius:15,paddingHorizontal:14,
    minHeight:54,flexDirection:'row',alignItems:'center',gap:10,marginBottom:13}}>
    <Search size={21} color={colors.muted}/>
    <TextInput accessibilityLabel="Search food" testID="food-search" value={query}
     onChangeText={s=>{setQuery(s);setLimit(30);}} placeholder="Search foods and ingredients"
     placeholderTextColor={colors.muted} autoCapitalize="none" returnKeyType="search"
     style={{minHeight:52,flex:1,color:colors.ink,fontSize:typography.body}}/>
    {query.length>0&&<FlatIconAction label="Clear search" onPress={()=>setQuery('')}
     style={{width:44,height:44,alignItems:'center',justifyContent:'center',borderRadius:radii.button}}>
      <X color="#7F8B85" size={19}/>
    </FlatIconAction>}
   </View>
   <View style={{flexDirection:'row',alignItems:'center',gap:18,marginBottom:15}}>
    {(['All','Ingredients','Prepared dishes'] as Filter[]).map(option=><MatteAction key={option} kind="row" immediate
     label={'Filter '+option} accessibilityState={{selected:filter===option}}
     onPress={()=>{setFilter(option);setLimit(30);}}
     style={{minHeight:43,justifyContent:'center',borderBottomWidth:filter===option?2:0,
      borderBottomColor:colors.accent}}>
     <Text style={{fontSize:typography.secondary,color:filter===option?colors.accent:colors.muted,
      fontWeight:filter===option?'700':'500'}}>{option}</Text>
    </MatteAction>)}
   </View>
  </View>:<View style={{gap:10,marginBottom:18}}>
   <Field label="Enter UPC / EAN" testID="barcode-input" value={barcode}
    placeholder="016000275263" keyboardType="number-pad"
    onChangeText={v=>{setBarcode(v);setBarcodeAsked(false);}}/>
   <Button title="Find barcode" onPress={()=>setBarcodeAsked(true)} testID="barcode-find"/>
   <Text style={{fontSize:typography.caption,color:colors.muted}}>Offline verified UPC lookup. Camera and online services are not connected.</Text>
  </View>}
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:11}}>
   <Text style={{fontSize:typography.body,fontWeight:'700',color:colors.ink}}>
    {mode==='barcode'?'Barcode match':query?'Search results':'Suggested foods'}
   </Text>
   {mode==='search'&&<Text style={{fontSize:typography.caption,color:'#8A968F'}}>{bundledFoodCount.toLocaleString()} offline USDA foods</Text>}
  </View>
  <View style={{...flatCardSurface,borderRadius:20,paddingHorizontal:15}}>
   {shown.map((food,index)=><MatteAction kind="row" feedback="darken" key={food.id} testID={'food-'+food.id}
    label={'Select '+food.name} onPress={()=>choose(food)}
    style={{minHeight:77,paddingVertical:spacing.md,borderTopWidth:index?1:0,
     borderTopColor:isDark?colors.line:'#EFF2EF',flexDirection:'row',alignItems:'center',gap:spacing.md}}>
    <FoodResultContent presentation="choose" food={food}
     nutrients={makeNutrients(food,measuredToGrams(
      defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl))}/>
    <Plus size={20} color={colors.accent}/>
   </MatteAction>)}
   {!shown.length&&<View style={{minHeight:120,alignItems:'center',justifyContent:'center',gap:10}}>
    {mode==='barcode'?<ScanBarcode size={25} color="#A4ADA6"/>:<Search size={24} color="#A4ADA6"/>}
    <Text style={{fontSize:typography.secondary,fontWeight:'600',color:colors.ink}}>No matching food</Text>
    <Text style={{fontSize:typography.caption,color:colors.muted,textAlign:'center'}}>
     {mode==='barcode'?'No verified barcode in this offline catalog.':'Try another search or create a manual food.'}
    </Text>
   </View>}
  </View>
  {results.length>shown.length&&<MatteAction kind="row" immediate label="Show more foods"
   onPress={()=>setLimit(v=>v+30)} style={{minHeight:49,alignItems:'center',justifyContent:'center'}}>
   <Text style={{fontSize:typography.secondary,fontWeight:'600',color:colors.accent}}>Show more foods</Text>
  </MatteAction>}
  <Text style={{fontSize:typography.micro,color:'#9BA69F',marginTop:18}}>
   USDA FoodData Central · locally bundled · nutrients per 100 g
  </Text>
  <FixedModal visible={Boolean(selected)&&pathname==='/food-log'} title={selected?.name??'Food editor'}
   onClose={()=>{if(!savePending.current)close();}} onConfirm={save}
    confirmDisabled={saving} confirmLabel={editing?'Save changes':'Add to diary'} dirty={dirtySelection}
   testID="food-serving-fixed-modal">
     <View style={{gap:spacing.base}}>
      <Text style={{fontSize:typography.caption,color:colors.muted}}>{selected?.source}</Text>
      <Field label={activeUnit==='mL'?'Volume (mL)':'Weight (g)'} value={grams} onChangeText={setGrams}
       keyboardType="decimal-pad" testID="serving-grams"/>
      <Text style={{fontSize:typography.secondary,fontWeight:'700',color:colors.ink}}>Meal</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.sm}}>
       {meals.map(m=><Chip key={m} label={m} selected={meal===m} onPress={()=>setMeal(m)}/>)}
      </View>
      <View style={{backgroundColor:fixedModalCardFill,borderRadius:radii.listRow,padding:spacing.base,gap:11}}>
       <Text style={{fontSize:typography.secondary,fontWeight:'700',color:colors.ink}}>Nutrition for this amount</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',gap:10}}>
        {macros.map(([k,c])=><View key={k} style={{flexBasis:'22%',flexGrow:1,minWidth:95,gap:5}}>
         <Text style={{fontSize:typography.micro,color:colors.muted}}>
          {k==='calories'?'Calories':k==='carbohydrates'?'Carbs':k==='total_fat'?'Fat':'Protein'}</Text>
         <Text style={{fontSize:typography.section,fontWeight:'700',color:c}}>
          {label(selected?.per100[k]==null||!Number.isFinite(enteredGrams)?null:selected.per100[k]!*enteredGrams/100)}
         </Text>
        </View>)}
       </View>
      </View>
      {selected&&enteredGrams>0&&Number.isFinite(enteredGrams)&&<View style={{gap:10}}>
       <MatteAction kind="row" immediate label="View all 37 nutrients"
        accessibilityState={{expanded:showFacts}}
        onPress={()=>setShowFacts(v=>!v)} style={{minHeight:44,flexDirection:'row',
        alignItems:'center',justifyContent:'space-between'}}>
        <Text style={{fontSize:typography.secondary,fontWeight:'600',color:colors.accent}}>All 37 nutrients</Text>
        <ChevronDown size={17} color={colors.accent} style={{transform:[{rotate:showFacts?'180deg':'0deg'}]}}/>
       </MatteAction>
       {showFacts&&<NutritionFacts nutrients={makeNutrients(selected,enteredGrams)} source={selected.source}/>}
      </View>}
      {formError&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:typography.secondary}}>{formError}</Text>}
      {editing&&<Button title="Delete this entry" kind="danger"
       onPress={()=>setConfirmDelete(true)} testID="delete-food"/>}
     </View>
  </FixedModal>
  <FloatingModal visible={confirmDelete} title="Delete this food entry?" titleAlign="left"
   onClose={()=>setConfirmDelete(false)} maxWidth={390}>
   <Text style={{fontSize:typography.secondary,color:colors.muted,marginBottom:15}}>
    This entry will be removed from your diary.
   </Text>
   <View style={{flexDirection:'row',gap:9}}>
    <MatteAction label="Cancel deletion" kind="confirmation" feedback="lighten" onPress={()=>setConfirmDelete(false)}
     style={{flex:1,minHeight:44,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
     <Text style={{color:colors.ink,fontWeight:'600'}}>Cancel</Text>
    </MatteAction>
    <MatteAction label="Confirm delete" kind="confirmation" feedback="lighten" testID="confirm-delete" onPress={()=>{
     if(editing){deleteEntry(editing.id);done();}
    }} style={{flex:1,minHeight:44,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
     <Text style={{color:colors.danger,fontWeight:'600'}}>Delete</Text>
    </MatteAction>
   </View>
  </FloatingModal>
 </Shell>;
}
