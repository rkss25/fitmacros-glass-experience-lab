import {useAppearance} from '../src/ui/appearance';
import React,{useMemo,useRef,useState} from 'react';
import {useLocalSearchParams,usePathname,useRouter} from 'expo-router';
import {ActivityIndicator,Text,View} from 'react-native';
import {Plus,Search,ScanBarcode} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {useCatalog,searchCatalogPages,uniqueFoods} from '../src/data/catalogAccess';
import {catalogSnapshot} from '../src/domain/catalogReference';
import {suggestedFoods} from '../src/domain/smartLog';
import {dateKey,makeEntry,makeNutrients} from '../src/domain/logic';
import {defaultLogAmount,entryReferenceAmount,foodMeasureUnit,measuredToGrams,entryPortionDraft,newPortion,portionMass,portionSnapshot,samePortion,validPortion} from '../src/domain/servingAmount';
import type {Food,LogEntry,Meal} from '../src/domain/types';
import {Button,Chip,Field} from '../src/ui/kit';
import {Shell} from '../src/ui/Shell';
import {MatteAction} from '../src/ui/MatteAction';
import {PageHeader} from '../src/ui/PageHeader';
import {SearchField} from '../src/ui/SearchField';
import {FixedModal,FloatingModal} from '../src/ui/ModalPresentation';
import {colors,spacing,flatCardSurface} from '../src/ui/tokens';
import {FoodDetailsContent} from '../src/ui/FoodDetailsContent';
import {loggedMeasureUnit} from '../src/ui/FoodDetailsSheet';
import {FoodResultContent} from '../src/ui/FoodResultContent';
import {ConfirmationActions} from '../src/ui/ConfirmationActions';

type Filter='All'|'Ingredients'|'Prepared dishes';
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
 const catalog=useCatalog();
 const initialFood=foodId?catalog.detail(foodId):null;
 const savedSnapshot:Food|null=initialEntry?{
  ...catalogSnapshot(initialEntry),
  id:initialEntry.foodId,name:initialEntry.foodName,subtitle:'Logged snapshot',source:'Saved food snapshot',
  servingGrams:initialEntry.servingGrams,quantityGrams:initialEntry.quantityGrams,
  measureUnit:loggedMeasureUnit(initialEntry),gramsPerMl:initialEntry.gramsPerMl,
  defaultLogAmount:entryReferenceAmount(initialEntry,loggedMeasureUnit(initialEntry)),composition:initialEntry.composition,
  sourceUrl:'',barcode:null,
  per100:Object.fromEntries(Object.entries(initialEntry.nutrients).map(([key,amount])=>[
   key,amount===null?null:amount*100/initialEntry.grams])) as Food['per100']
 }:null;
 const [selected,setSelected]=useState<Food|null>(savedSnapshot??initialFood),[editing,setEditing]=useState<LogEntry|null>(initialEntry);
 const [mode,setMode]=useState<'search'|'barcode'>('search');
 const [query,setQuery]=useState(''),[barcode,setBarcode]=useState('');
 const [barcodeAsked,setBarcodeAsked]=useState(false),[filter,setFilter]=useState<Filter>('All');
 const [limit,setLimit]=useState(30),[portion,setPortion]=useState(initialEntry?
  entryPortionDraft(initialEntry,loggedMeasureUnit(initialEntry)):
  newPortion(initialFood?defaultLogAmount(initialFood):100));
 const [meal,setMeal]=useState<Meal>(initialEntry?.meal??mealParam??'Breakfast');
 const [selectedDay,setSelectedDay]=useState(initialEntry?.date??today);
 const [confirmDelete,setConfirmDelete]=useState(false);
 const [formError,setFormError]=useState('');
 const [saving,setSaving]=useState(false);
 const savePending=useRef(false);
 const activeUnit=selected?foodMeasureUnit(selected):'g';
 const baselinePortion=editing?entryPortionDraft(editing,loggedMeasureUnit(editing)):
  newPortion(selected?defaultLogAmount(selected):100);
 const unchanged=samePortion(portion,baselinePortion);
 const enteredGrams=editing&&unchanged?editing.grams:portionMass(portion,activeUnit,selected?.gramsPerMl);
 const dirtySelection=Boolean(selected&&(!unchanged||
  meal!==(editing?.meal??mealParam??'Breakfast')||selectedDay!==(editing?.date??today)));
 const results=useMemo(()=>{
  if(mode==='barcode'){const found=barcodeAsked?catalog.barcode(barcode):null;return found?[found]:[];}
  if(!catalog.curated){const batch=catalog.search(query,{limit:Math.max(80,limit)});return batch.filter(f=>filter==='All'||(filter==='Prepared dishes'?f.source.includes('FNDDS'):!f.source.includes('FNDDS')));}
  if(!query.trim())return suggestedFoods([],[],meal,(term,n)=>catalog.search(term,{kind:filter==='Ingredients'?'food':filter==='Prepared dishes'?'recipe':null,limit:n}));
  if(filter==='Prepared dishes')return uniqueFoods([...searchCatalogPages(catalog,query,'recipe',Math.min(500,limit+1)),...searchCatalogPages(catalog,query,'meal',Math.min(500,limit+1))]);
  return searchCatalogPages(catalog,query,filter==='Ingredients'?'food':null,Math.min(500,limit+1));
 },[barcode,barcodeAsked,filter,limit,mode,query,catalog,meal]);
 const shown=results.slice(0,limit);
 function choose(food:Food){setSelected(food);setEditing(null);setPortion(newPortion(defaultLogAmount(food)));setMeal(mealParam??'Breakfast');
  setSelectedDay(today);setConfirmDelete(false);setFormError('');}
 function close(){setSelected(null);setEditing(null);setConfirmDelete(false);setFormError('');}
 function done(){const returnDay=selectedDay;close();router.replace({pathname:'/today',params:{day:returnDay}});}
 async function save(){
  if(!selected||savePending.current)return;
  const n=enteredGrams;
  if(!validPortion(portion,activeUnit,selected.gramsPerMl)||!Number.isFinite(n)||n<=0||n>5000){setFormError('Enter a valid amount up to 5000 g equivalent.');return;}
  savePending.current=true;setSaving(true);setFormError('');
  try{
   const stamp=newLogStamp();
   const entry={...makeEntry(selected,n,meal,selectedDay,
    editing?.id??stamp.id,editing?.createdAt??stamp.createdAt),portion:portionSnapshot(portion)};
   // updateEntry upserts new and existing IDs; only navigate after durable acknowledgement.
   await updateEntry(editing&&n===editing.grams?{...entry,nutrients:editing.nutrients}:entry);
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
   <View style={{marginBottom:13}}><SearchField label="Search food" testID="food-search"
    value={query} onChangeText={value=>{setQuery(value);setLimit(30);}}
    placeholder="Search foods and ingredients"/></View>
   <View style={{flexDirection:'row',alignItems:'center',gap:18,marginBottom:15}}>
    {(['All','Ingredients','Prepared dishes'] as Filter[]).map(option=><MatteAction key={option} kind="text" immediate
     label={'Filter '+option} accessibilityState={{selected:filter===option}}
     onPress={()=>{setFilter(option);setLimit(30);}}
     style={{minHeight:44,justifyContent:'center',borderBottomWidth:filter===option?2:0,
      borderBottomColor:colors.accent}}>
     <Text style={{fontSize:13,color:filter===option?colors.accent:colors.muted,
      fontWeight:'500'}}>{option}</Text>
    </MatteAction>)}
   </View>
  </View>:<View style={{gap:10,marginBottom:18}}>
   <Field label="Enter UPC / EAN" testID="barcode-input" value={barcode}
    placeholder="016000275263" keyboardType="number-pad"
    onChangeText={v=>{setBarcode(v);setBarcodeAsked(false);}}/>
   <Button title="Find barcode" onPress={()=>setBarcodeAsked(true)} testID="barcode-find"/>
   <Text style={{fontSize:12,color:colors.muted}}>Offline verified UPC lookup. Camera and online services are not connected.</Text>
  </View>}
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:11}}>
   <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>
    {mode==='barcode'?'Barcode match':query?'Search results':'Suggested foods'}
   </Text>
   {mode==='search'&&<Text style={{fontSize:12,color:'#8A968F'}}>{catalog.count.toLocaleString()} {catalog.curated?'offline curated items':'offline USDA foods'}</Text>}
  </View>
  <View style={{...flatCardSurface,borderRadius:20,overflow:'hidden',paddingHorizontal:15}}>
   {shown.map((food,index)=><MatteAction grouped kind="row" feedback="darken" key={food.id} testID={'food-'+food.id}
    label={'Select '+food.name} onPress={()=>choose(food)}
    style={{minHeight:77,paddingVertical:12,borderTopWidth:index?1:0,
     borderTopColor:isDark?colors.line:'#EFF2EF',flexDirection:'row',alignItems:'center',gap:12}}>
    <FoodResultContent presentation="choose" food={food}
     nutrients={makeNutrients(food,measuredToGrams(
      defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl))}/>
    <Plus size={20} color={colors.accent}/>
   </MatteAction>)}
   {!shown.length&&<View style={{minHeight:120,alignItems:'center',justifyContent:'center',gap:10}}>
    {mode==='barcode'?<ScanBarcode size={25} color={colors.muted}/>:<Search size={24} color={colors.muted}/>}
    <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>No matching food</Text>
    <Text style={{fontSize:12,color:colors.muted,textAlign:'center'}}>
     {mode==='barcode'?'No verified barcode in this offline catalog.':'Try another search or create a manual food.'}
    </Text>
   </View>}
  </View>
  {results.length>shown.length&&<MatteAction kind="text" immediate label="Show more foods"
   onPress={()=>setLimit(v=>v+30)} style={{minHeight:49,alignItems:'center',justifyContent:'center'}}>
   <Text style={{fontSize:14,fontWeight:'600',color:colors.accent}}>Show more foods</Text>
  </MatteAction>}
  <Text style={{fontSize:11,color:'#9BA69F',marginTop:18}}>
   USDA FoodData Central · locally bundled · nutrients per 100 g
  </Text>
  <FixedModal visible={Boolean(selected)&&pathname==='/food-log'} title={selected?.name??'Food editor'}
   onClose={()=>{if(!savePending.current)close();}} onConfirm={save}
    confirmDisabled={saving||!validPortion(portion,activeUnit,selected?.gramsPerMl)||!Number.isFinite(enteredGrams)||enteredGrams<=0||enteredGrams>5000}
     confirmLabel={editing?'Save changes':'Add to diary'} dirty={editing?dirtySelection:undefined}
   testID="food-serving-fixed-modal">
     <View style={{gap:spacing.md}}>
      {selected&&<FoodDetailsContent food={selected} portion={portion} reference={defaultLogAmount(selected)}
       onPortionChange={setPortion} context={{day:selectedDay,meal,onDayChange:setSelectedDay,onMealChange:setMeal}}
       amountTestID="serving-grams"/>}
      {formError&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{formError}</Text>}
      {editing&&<Button title="Delete this entry" kind="danger"
       onPress={()=>setConfirmDelete(true)} testID="delete-food"/>}
     </View>
  </FixedModal>
  <FloatingModal visible={confirmDelete} title="Delete this food entry?" titleAlign="left"
   onClose={()=>setConfirmDelete(false)} maxWidth={390}>
   <ConfirmationActions visible={confirmDelete} message="This entry will be removed from your diary."
    cancelLabel="Cancel" confirmLabel="Delete" confirmTestID="confirm-delete"
    onCancel={()=>setConfirmDelete(false)}
    onConfirm={()=>{if(editing){deleteEntry(editing.id);done();}}}/>
  </FloatingModal>
 </Shell>;
}
