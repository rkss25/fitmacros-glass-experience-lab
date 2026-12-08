import {showToast} from './ToastMaster';
import React,{useMemo,useRef,useState} from 'react';
import {Text,TextInput,View} from 'react-native';
import {ChevronLeft,Plus,Search,Trash2,X} from 'lucide-react-native';
import {useCatalog,referencedCatalogFoods,uniqueFoods} from '../data/catalogAccess';
import type {CatalogFood} from '../domain/catalogReference';
import {defaultLogAmount,foodMeasureUnit,measuredToGrams} from '../domain/servingAmount';
import {suggestedFoods} from '../domain/smartLog';
import type {Food,NutrientKey} from '../domain/types';
import {collectionAsFood,ingredientReferenceFoods,LibraryDependencyError,type LibraryCollection,type LibraryIngredient} from '../domain/personalLibrary';
import {searchFoods,makeNutrients} from '../domain/logic';
import {FoodResultContent} from './FoodResultContent';
import {FixedModal} from './ModalPresentation';
import {Field} from './kit';
import {MatteAction} from './MatteAction';
import {ConfirmationActions} from './ConfirmationActions';
import {useDurableAction} from './useDurableAction';
import {FlatIconAction} from './FlatIconAction';
import {colors,fixedModalCardSurface,searchFieldFill,spacing,radii} from './tokens';
import {useAppearance} from './appearance';
import {personalLibraryPresentation} from './personalLibraryCategory';

export type PersonalKind='Foods'|'Recipes'|'Meals';
export type PersonalSelection={kind:PersonalKind;id?:string};
type Props={
 selection:PersonalSelection;visible:boolean;onDismissComplete?:()=>void;
 foods:readonly Food[];collections:readonly LibraryCollection[];
 onClose:()=>void;onSaveFood:(food:Food)=>Promise<void>;onSaveCollection:(item:LibraryCollection)=>Promise<void>;
 onDeleteFood:(id:string)=>Promise<void>;onDeleteCollection:(id:string)=>Promise<void>;
};
/** The search results and the ingredient/weight editor are alternate content
 * states INSIDE one FixedModal; never stack another native Modal or screen.
 */
export function PersonalLibraryEditor({selection,visible,onDismissComplete,foods,collections,onClose,onSaveFood,onSaveCollection,
 onDeleteFood,onDeleteCollection}:Props){
 useAppearance();
 const {kind,id}=selection,isFood=kind==='Foods',type=kind==='Recipes'?'recipe':'meal';
 const presentation=personalLibraryPresentation[kind];
 const currentFood=id&&isFood?foods.find(food=>food.id===id):undefined;
 const currentCollection=id&&!isFood?collections.find(item=>item.id===id):undefined;
 const [name,setName]=useState(currentFood?.name??currentCollection?.name??'');
 const [grams,setGrams]=useState(String(currentFood?.defaultLogAmount??100));
 const [calories,setCalories]=useState(currentFood?.per100.calories==null?'':String(currentFood.per100.calories*(Number(grams)||100)/100));
 const [protein,setProtein]=useState(currentFood?.per100.protein==null?'':String(currentFood.per100.protein*(Number(grams)||100)/100));
 const [carbs,setCarbs]=useState(currentFood?.per100.carbohydrates==null?'':String(currentFood.per100.carbohydrates*(Number(grams)||100)/100));
 const [fat,setFat]=useState(currentFood?.per100.total_fat==null?'':String(currentFood.per100.total_fat*(Number(grams)||100)/100));
 const [parts,setParts]=useState<LibraryIngredient[]>(currentCollection?.ingredients??[]);
 const [weightInputs,setWeightInputs]=useState<Record<number,string>>({});
 const [searching,setSearching]=useState(false),[query,setQuery]=useState('');
 const [deleting,setDeleting]=useState(false),[error,setError]=useState('');
 const action=useDurableAction();
 const draftStamp=useRef<string|null>(id??null);
 const catalog=useCatalog();
 const refs=useMemo(()=>catalog.curated?referencedCatalogFoods(catalog,collections,parts):catalog.demoFoods(),[catalog,collections,parts]);
 const publishedRecipes=useMemo(()=>refs.filter(f=>(f as CatalogFood).catalogKind==='recipe'),[refs]);
 // Existing saved references remain resolvable even when an old source is excluded from new searches.
 const rawSources=useMemo(()=>uniqueFoods([...foods,...refs.filter(f=>(f as CatalogFood).catalogKind!=='recipe'&&(f as CatalogFood).catalogKind!=='meal')]),[foods,refs]);
 const recipeOptions=useMemo(()=>collections.filter(item=>item.kind==='recipe').flatMap(recipe=>{
  const prepared=collectionAsFood(recipe,rawSources);
  return prepared?[prepared]:[];
 }),[collections,rawSources]);
 const sources=useMemo(()=>type==='meal'?[...recipeOptions,...publishedRecipes,...rawSources]:rawSources,[type,recipeOptions,publishedRecipes,rawSources]);
 const results=useMemo(()=>{
  if(!catalog.curated){
   const ingredients=ingredientReferenceFoods(rawSources);
   return type==='meal'&&!query.trim()?[...recipeOptions,...searchFoods(ingredients,query,40)].slice(0,40):searchFoods(type==='meal'?[...recipeOptions,...ingredients]:ingredients,query,40);
  }
  const personal=ingredientReferenceFoods(foods);
  const own=type==='meal'?[...recipeOptions,...personal]:personal;
  if(!query.trim())return uniqueFoods([...own,...suggestedFoods([],[],'Breakfast',(term,limit)=>catalog.search(term,{kind:'food',limit})),...(type==='meal'?catalog.search('chicken',{kind:'recipe',limit:10}):[])]).slice(0,40);
  return uniqueFoods([...searchFoods(own,query,40),...catalog.search(query,{kind:'food',limit:40}),...(type==='meal'?catalog.search(query,{kind:'recipe',limit:40}):[])]).slice(0,40);
 },[catalog,type,query,recipeOptions,rawSources,foods]);
 const draft:LibraryCollection={id:id??'',name,kind:type,ingredients:parts,
  updatedAt:currentCollection?.updatedAt??0,createdAt:currentCollection?.createdAt};
 const computed=useMemo(()=>collectionAsFood({
  id:id??'',name,kind:type,ingredients:parts,updatedAt:0
 },rawSources,collections,publishedRecipes),[name,parts,rawSources,collections,publishedRecipes,type,id]);
 const validName=Boolean(name.trim());
 const amount=Number(grams),validAmount=Number.isFinite(amount)&&amount>0&&amount<=5000;
 const nutrients=[calories,protein,carbs,fat];
 const validNutrients=nutrients.every(v=>v.trim()===''||(Number.isFinite(Number(v))&&Number(v)>=0));
 const canSave=isFood?validName&&validAmount&&validNutrients&&nutrients.some(v=>v.trim()!==''):validName&&computed!==null;
 const initialText=(key:NutrientKey)=>{
  const value=currentFood?.per100[key];
  return value==null?'':String(value*(currentFood?.defaultLogAmount??100)/100);
 };
 const dirty=isFood?
  name!==(currentFood?.name??'')||grams!==String(currentFood?.defaultLogAmount??100)||
  calories!==initialText('calories')||protein!==initialText('protein')||
  carbs!==initialText('carbohydrates')||fat!==initialText('total_fat'):
  name!==(currentCollection?.name??'')||
  JSON.stringify(parts)!==JSON.stringify(currentCollection?.ingredients??[]);
 const text=(v:number|null|undefined,unit:string)=>v==null?'Unknown':(Math.round(v*10)/10)+' '+unit;
 const save=async()=>{
  if(action.isPending())return;
  if(!canSave){setError('Enter a name and valid positive portions. Nutrient values must be nonnegative.');return;}
  setError('');
  try{await action.run(async()=>{
  const draftId=draftStamp.current??(draftStamp.current='personal-'+(isFood?'food':type)+'-'+Date.now()+'-'+Math.random().toString(36).slice(2));
  if(isFood){
   const per100:Food['per100']={};
   const fields:Record<string,string>={calories,protein,carbohydrates:carbs,total_fat:fat};
   for(const [key,value] of Object.entries(fields)){
    per100[key as NutrientKey]=value.trim()?Number(value)*100/amount:null;
   }
   // Revisions keep stable identities; existing unedited nutrients retain provenance.
   const updated:Food={...(currentFood??{id:draftId,
    name:'',subtitle:'Custom food',source:'Personal food',sourceUrl:'',barcode:null,per100:{}}),
    name:name.trim(),per100:{...currentFood?.per100,...per100},defaultLogAmount:amount,
    source:'Personal food',subtitle:'Your food',curated:true,
     createdAt:currentFood?.createdAt??(!currentFood?Date.now():undefined),updatedAt:Date.now()};
   await onSaveFood(updated);
  }else{
   await onSaveCollection({...draft,id:draftId,
    name:name.trim(),createdAt:currentCollection?.createdAt??(!currentCollection?Date.now():undefined),
     updatedAt:Date.now()});
  }
  showToast('success','Library item saved');onClose();
  });}catch(failure){setError(failure instanceof LibraryDependencyError?failure.message:'Could not save to your Library. Please try again.');}
 };
 const remove=async()=>{
  if(!id)return;
  await action.run(async()=>{
   if(isFood)await onDeleteFood(id);else await onDeleteCollection(id);
   showToast('success','Library item deleted');onClose();
  });
 };
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete}
  title={(id?'Edit ':'Create ')+presentation.singular}
  onClose={()=>{if(!action.isPending())onClose();}}
  onConfirm={searching||deleting?undefined:save} confirmDisabled={!canSave||action.pending} dismissDisabled={action.pending}
  dirty={dirty}
  confirmLabel={id?'Save changes':'Save to Library'}
  testID="personal-library-editor">
  <View pointerEvents={action.pending?'none':'auto'}>
  {deleting?<View testID="library-delete-confirm" style={{...fixedModalCardSurface,padding:spacing.lg,gap:spacing.md}}>
   <Text style={{fontSize:19,fontWeight:'600',color:colors.ink}}>Delete {name}?</Text>
   <ConfirmationActions visible={deleting}
    message="This removes it from your personal Library. Already logged entries retain their nutrition snapshots."
    cancelLabel="Keep" confirmLabel="Delete" onCancel={()=>setDeleting(false)} onConfirm={remove}
    failureMessage={failure=>failure instanceof LibraryDependencyError?failure.message:'Could not delete this item. Please try again.'}/>
  </View>:searching?<View testID="library-inline-ingredient-search" style={{gap:spacing.md}}>
   <MatteAction kind="text" label="Back to ingredients" immediate onPress={()=>{setSearching(false);setQuery('');}}
    style={{height:44,flexDirection:'row',alignItems:'center',gap:8}}>
    <ChevronLeft size={20} color={colors.ink}/><Text style={{color:colors.ink,fontSize:15}}>Ingredients</Text>
   </MatteAction>
   <View style={{backgroundColor:searchFieldFill,borderRadius:18,paddingHorizontal:12,flexDirection:'row',alignItems:'center',gap:8}}>
    <Search size={20} color={colors.muted}/>
    <TextInput testID="library-ingredient-search" accessibilityLabel={type==='meal'?'Search dishes and ingredients':'Search ingredients'}
     placeholder={type==='meal'?'Find dishes or ingredients':'Find an ingredient'} placeholderTextColor={colors.muted}
     value={query} onChangeText={setQuery} autoCapitalize="none"
     style={{flex:1,height:52,fontSize:16,color:colors.ink}}/>
    {query!==''&&<FlatIconAction label="Clear ingredient search" onPress={()=>setQuery('')}
     style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}><X size={19} color={colors.muted}/></FlatIconAction>}
   </View>
   <View style={{...fixedModalCardSurface,borderRadius:radii.innerCard,paddingHorizontal:14}}>
    {results.slice(0,30).map((food,i)=><MatteAction kind="row" surface="modal-card" feedback="darken"
     key={food.id} label={'Add '+((food.source==='Personal recipe'||(food as CatalogFood).catalogKind==='recipe')?'dish ':'ingredient ')+food.name} testID={'ingredient-result-'+food.id}
     onPress={()=>{
      const grams=measuredToGrams(defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl);
      if(!Number.isFinite(grams)||grams<=0){setError('This item needs a verified serving mass.');return;}
      const recipe=food.source==='Personal recipe'||(food as CatalogFood).catalogKind==='recipe';
      setParts(old=>[...old,type==='meal'&&recipe?{recipeId:food.id,grams}:{foodId:food.id,grams}]);
      setSearching(false);setQuery('');setError('');
     }}
     style={{minHeight:64,borderTopWidth:i>0?1:0,borderTopColor:colors.line,
      flexDirection:'row',alignItems:'center',gap:10}}>
     <FoodResultContent presentation="choose" food={food} nutrients={makeNutrients(food,measuredToGrams(defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl))}/>
     <Plus size={20} color={colors.accent}/>
    </MatteAction>)}
    {!results.length&&<Text style={{padding:16,color:colors.muted,textAlign:'center'}}>{type==='meal'?'No matching dishes or ingredients.':'No matching ingredients.'}</Text>}
   </View>
  </View>:<View style={{gap:spacing.md}}>
   <Field label={presentation.singular+' name'} value={name}
    onChangeText={setName} placeholder={isFood?'e.g. Homemade granola':type==='recipe'?'e.g. Scrambled eggs':'e.g. Breakfast plate'}/>
   {isFood?<View style={{...fixedModalCardSurface,borderRadius:radii.innerCard,padding:spacing.md,gap:spacing.md}}>
    <Field label="Serving weight (g)" value={grams} onChangeText={setGrams} keyboardType="decimal-pad"/>
    {([['Calories (kcal)',calories,setCalories],['Protein (g)',protein,setProtein],
      ['Carbohydrates (g)',carbs,setCarbs],['Total Fat (g)',fat,setFat]] as const)
      .map(([label,value,change])=><Field key={label} label={label} value={value} onChangeText={change} keyboardType="decimal-pad"/>)}
    <Text style={{fontSize:12,color:colors.muted,lineHeight:18}}>Leave unknown nutrients blank. Values are entered for the serving weight above and stored per 100 g.</Text>
   </View>:<>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Text style={{color:colors.ink,fontSize:16,fontWeight:'600'}}>{type==='meal'?'Dishes & Ingredients':'Ingredients'}</Text>
     <MatteAction label={type==='meal'?'Search and add dishes or ingredients':'Search and add ingredients'} immediate onPress={()=>{setSearching(true);setError('');}}
      testID="library-add-ingredient" style={{minHeight:44,paddingHorizontal:14,borderRadius:22,
       flexDirection:'row',alignItems:'center',gap:6,backgroundColor:colors.paper}}>
      <Plus size={18} color={colors.accent}/><Text style={{color:colors.accent,fontWeight:'600'}}>{type==='meal'?'Add Dish or Ingredient':'Add Ingredient'}</Text>
     </MatteAction>
    </View>
    <View style={{...fixedModalCardSurface,padding:spacing.md,borderRadius:20,gap:12}}>
     {parts.length===0&&<Text style={{fontSize:14,color:colors.muted}}>{type==='meal'?'Add dishes and individual ingredients to build a meal.':'Search ingredients and adjust each amount to match your dish.'}</Text>}
     {parts.map((part,index)=>{
      const ingredient=sources.find(food=>food.id===(part.recipeId??part.foodId));
      return <View key={(part.recipeId??part.foodId)+'-'+index} style={{flexDirection:'row',alignItems:'center',gap:9,minHeight:54}}>
       <View style={{flex:1}}><Text numberOfLines={2} style={{fontSize:14,color:colors.ink,fontWeight:'600'}}>{ingredient?.name??'Missing ingredient'}</Text>
        <Text style={{fontSize:12,color:colors.muted}}>{part.recipeId?'Dish portion (g)':'Weight (g)'}</Text></View>
       <TextInput accessibilityLabel={'Weight for '+(ingredient?.name??'ingredient')}
        keyboardType="decimal-pad" value={weightInputs[index]??String(part.grams)}
        onChangeText={value=>{
         setWeightInputs(old=>({...old,[index]:value}));
         setParts(old=>old.map((p,i)=>i===index?{...p,grams:value.trim()?Number(value):0}:p));
        }}
        style={{backgroundColor:searchFieldFill,minWidth:74,height:45,borderRadius:12,textAlign:'center',fontSize:15,color:colors.ink}}/>
       <FlatIconAction label={'Remove '+(ingredient?.name??'ingredient')}
        onPress={()=>{setParts(old=>old.filter((_,i)=>i!==index));setWeightInputs({});}}
        style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}><X size={18} color={colors.danger}/></FlatIconAction>
      </View>;
     })}
    </View>
    <View style={{...fixedModalCardSurface,padding:spacing.md,borderRadius:20,gap:6}}>
     <Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>Derived nutrition</Text>
     <Text style={{fontSize:13,color:colors.muted}}>Based on {parts.length} ingredients · {parts.reduce((sum,p)=>sum+p.grams,0)} g total</Text>
     <Text style={{fontSize:14,color:colors.ink}}>Calories: {text(computed?.per100.calories==null?null:computed.per100.calories*(computed.defaultLogAmount??0)/100,'kcal')}</Text>
     <Text style={{fontSize:14,color:colors.ink}}>Protein: {text(computed?.per100.protein==null?null:computed.per100.protein*(computed.defaultLogAmount??0)/100,'g')}</Text>
     <Text style={{fontSize:12,color:colors.muted}}>Missing source nutrients remain unknown. Changes to ingredient weights recalculate these totals.</Text>
    </View>
   </>}
   {error!==''&&<Text accessibilityRole="alert" style={{fontSize:13,color:colors.danger}}>{error}</Text>}
   {id&&<MatteAction kind="confirmation" feedback="lighten" label={'Delete '+name}
    onPress={()=>setDeleting(true)} style={{minHeight:46,alignSelf:'flex-start',paddingHorizontal:14,borderRadius:22,
    flexDirection:'row',alignItems:'center',gap:7}}>
    <Trash2 size={18} color={colors.danger}/><Text style={{color:colors.danger,fontWeight:'600'}}>Delete {presentation.singular}</Text>
   </MatteAction>}
  </View>}
  </View>
 </FixedModal>;
}
