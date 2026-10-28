import React,{useMemo,useState} from 'react';
import {Text,TextInput,View} from 'react-native';
import {ChevronLeft,Plus,Search,Trash2,X} from 'lucide-react-native';
import {foodCatalog} from '../data/catalog';
import type {Food,NutrientKey} from '../domain/types';
import {collectionAsFood,ingredientReferenceFoods,type LibraryCollection,type LibraryIngredient} from '../domain/personalLibrary';
import {searchFoods} from '../domain/logic';
import {FixedModal} from './ModalPresentation';
import {Field} from './kit';
import {MatteAction} from './MatteAction';
import {FlatIconAction} from './FlatIconAction';
import {colors,fixedModalCardSurface,searchFieldFill,spacing,radii,typography} from './tokens';
import {useAppearance} from './appearance';

export type PersonalKind='Foods'|'Recipes'|'Meals';
export type PersonalSelection={kind:PersonalKind;id?:string};
type Props={
 selection:PersonalSelection;visible:boolean;onDismissComplete?:()=>void;
 foods:readonly Food[];collections:readonly LibraryCollection[];
 onClose:()=>void;onSaveFood:(food:Food)=>void;onSaveCollection:(item:LibraryCollection)=>void;
 onDeleteFood:(id:string)=>void;onDeleteCollection:(id:string)=>void;
};
/** The search results and the ingredient/weight editor are alternate content
 * states INSIDE one FixedModal; never stack another native Modal or screen.
 */
export function PersonalLibraryEditor({selection,visible,onDismissComplete,foods,collections,onClose,onSaveFood,onSaveCollection,
 onDeleteFood,onDeleteCollection}:Props){
 useAppearance();
 const {kind,id}=selection,isFood=kind==='Foods',type=kind==='Recipes'?'recipe':'meal';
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
 const rawSources=useMemo(()=>ingredientReferenceFoods([...foods,...foodCatalog]),[foods]);
 const recipeOptions=useMemo(()=>collections.filter(item=>item.kind==='recipe').flatMap(recipe=>{
  const prepared=collectionAsFood(recipe,rawSources);
  return prepared?[prepared]:[];
 }),[collections,rawSources]);
 const sources=useMemo(()=>type==='meal'?[...recipeOptions,...rawSources]:rawSources,[type,recipeOptions,rawSources]);
 const results=useMemo(()=>type==='meal'&&!query.trim()? 
  [...recipeOptions,...searchFoods(rawSources,query,40)].slice(0,40):
  searchFoods(sources,query,40),[type,query,recipeOptions,rawSources,sources]);
 const draft:LibraryCollection={id:id??'',name,kind:type,ingredients:parts,
  updatedAt:currentCollection?.updatedAt??0};
 const computed=useMemo(()=>collectionAsFood({
  id:id??'',name,kind:type,ingredients:parts,updatedAt:0
 },rawSources,collections),[name,parts,rawSources,collections,type,id]);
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
 const save=()=>{
  if(!canSave){setError('Enter a name and valid positive portions. Nutrient values must be nonnegative.');return;}
  if(isFood){
   const per100:Food['per100']={};
   const fields:Record<string,string>={calories,protein,carbohydrates:carbs,total_fat:fat};
   for(const [key,value] of Object.entries(fields)){
    per100[key as NutrientKey]=value.trim()?Number(value)*100/amount:null;
   }
   // Revisions keep stable identities; existing unedited nutrients retain provenance.
   const updated:Food={...(currentFood??{id:'personal-food-'+Date.now()+'-'+Math.random().toString(36).slice(2),
    name:'',subtitle:'Custom food',source:'Personal food',sourceUrl:'',barcode:null,per100:{}}),
    name:name.trim(),per100:{...currentFood?.per100,...per100},defaultLogAmount:amount,
    source:'Personal food',subtitle:'Your food',curated:true,updatedAt:Date.now()};
   onSaveFood(updated);
  }else{
   onSaveCollection({...draft,id:id??'personal-'+type+'-'+Date.now()+'-'+Math.random().toString(36).slice(2),
    name:name.trim(),updatedAt:Date.now()});
  }
  onClose();
 };
 const remove=()=>{
  if(!id)return;
  if(isFood&&collections.some(item=>item.ingredients.some(part=>part.foodId===id))){
   setDeleting(false);
   setError('This food is used in a saved recipe or meal. Remove it from those ingredients before deleting.');
   return;
  }
  if(!isFood&&type==='recipe'&&collections.some(item=>item.kind==='meal'&&
   item.ingredients.some(part=>part.recipeId===id))){
   setDeleting(false);setError('This recipe is used in a saved meal. Remove it from that meal before deleting.');
   return;
  }
  if(isFood)onDeleteFood(id);else onDeleteCollection(id);
  onClose();
 };
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete}
  title={(id?'Edit ':'Create ')+(isFood?'Food':kind==='Recipes'?'Recipe':'Meal')}
  onClose={onClose}
  onConfirm={searching||deleting?undefined:save} confirmDisabled={!canSave}
  dirty={dirty}
  confirmLabel={id?'Save changes':'Save to Library'}
  testID="personal-library-editor">
  {deleting?<View testID="library-delete-confirm" style={{...fixedModalCardSurface,padding:spacing.lg,gap:spacing.md}}>
   <Text style={{fontSize:typography.section,fontWeight:'600',color:colors.ink}}>Delete {name}?</Text>
   <Text style={{fontSize:typography.secondary,color:colors.muted,lineHeight:20}}>This removes it from your personal Library. Already logged entries retain their nutrition snapshots.</Text>
   <View style={{flexDirection:'row',gap:spacing.md}}>
    <MatteAction kind="confirmation" feedback="lighten" label="Keep item" onPress={()=>setDeleting(false)}
     style={{flex:1,minHeight:48,borderRadius:18,alignItems:'center',justifyContent:'center'}}>
     <Text style={{color:colors.ink,fontWeight:'600'}}>Keep</Text>
    </MatteAction>
    <MatteAction kind="confirmation" feedback="lighten" label="Confirm delete" onPress={remove}
     style={{flex:1,minHeight:48,borderRadius:18,alignItems:'center',justifyContent:'center'}}>
     <Text style={{color:colors.danger,fontWeight:'600'}}>Delete</Text>
    </MatteAction>
   </View>
  </View>:searching?<View testID="library-inline-ingredient-search" style={{gap:spacing.md}}>
   <MatteAction label="Back to ingredients" immediate onPress={()=>{setSearching(false);setQuery('');}}
    style={{height:44,flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
    <ChevronLeft size={20} color={colors.ink}/><Text style={{color:colors.ink,fontSize:typography.body}}>Ingredients</Text>
   </MatteAction>
   <View style={{backgroundColor:searchFieldFill,borderRadius:18,paddingHorizontal:spacing.md,flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
    <Search size={20} color={colors.muted}/>
    <TextInput testID="library-ingredient-search" accessibilityLabel="Search ingredients"
     placeholder={type==='meal'?'Find recipes or foods':'Find an ingredient'} placeholderTextColor={colors.muted}
     value={query} onChangeText={setQuery} autoCapitalize="none"
     style={{flex:1,height:52,fontSize:typography.body,color:colors.ink}}/>
    {query!==''&&<FlatIconAction label="Clear ingredient search" onPress={()=>setQuery('')}
     style={{width:44,height:44,justifyContent:'center',alignItems:'center'}}><X size={19} color={colors.muted}/></FlatIconAction>}
   </View>
   <View style={{...fixedModalCardSurface,borderRadius:radii.innerCard,paddingHorizontal:14}}>
    {results.slice(0,30).map((food,i)=><MatteAction kind="row" surface="modal-card" feedback="darken"
     key={food.id} label={'Add '+(food.source==='Personal recipe'?'recipe ':'ingredient ')+food.name} testID={'ingredient-result-'+food.id}
     onPress={()=>{
      setParts(old=>[...old,type==='meal'&&food.source==='Personal recipe'?
       {recipeId:food.id,grams:food.defaultLogAmount??100}:
       {foodId:food.id,grams:food.defaultLogAmount??100}]);
      setSearching(false);setQuery('');setError('');
     }}
     style={{minHeight:64,borderTopWidth:i>0?1:0,borderTopColor:colors.line,
      flexDirection:'row',alignItems:'center',gap:10}}>
     <View style={{flex:1}}><Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>{food.name}</Text>
      <Text numberOfLines={1} style={{fontSize:typography.caption,color:colors.muted}}>{food.subtitle}</Text></View>
     <Plus size={20} color={colors.accent}/>
    </MatteAction>)}
    {!results.length&&<Text style={{padding:spacing.base,color:colors.muted}}>No matching ingredients.</Text>}
   </View>
  </View>:<View style={{gap:spacing.md}}>
   <Field label={isFood?'Food name':type==='recipe'?'Recipe name':'Meal name'} value={name}
    onChangeText={setName} placeholder={isFood?'e.g. Homemade granola':type==='recipe'?'e.g. Scrambled eggs':'e.g. Breakfast plate'}/>
   {isFood?<View style={{...fixedModalCardSurface,borderRadius:radii.innerCard,padding:spacing.md,gap:spacing.md}}>
    <Field label="Serving weight (g)" value={grams} onChangeText={setGrams} keyboardType="decimal-pad"/>
    {([['Calories (kcal)',calories,setCalories],['Protein (g)',protein,setProtein],
      ['Carbohydrates (g)',carbs,setCarbs],['Total Fat (g)',fat,setFat]] as const)
      .map(([label,value,change])=><Field key={label} label={label} value={value} onChangeText={change} keyboardType="decimal-pad"/>)}
    <Text style={{fontSize:typography.caption,color:colors.muted,lineHeight:18}}>Leave unknown nutrients blank. Values are entered for the serving weight above and stored per 100 g.</Text>
   </View>:<>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Text style={{color:colors.ink,fontSize:typography.body,fontWeight:'600'}}>{type==='meal'?'Recipes & Foods':'Ingredients'}</Text>
     <MatteAction label={type==='meal'?'Search and add recipes or foods':'Search and add ingredients'} immediate onPress={()=>{setSearching(true);setError('');}}
      testID="library-add-ingredient" style={{minHeight:44,paddingHorizontal:14,borderRadius:22,
       flexDirection:'row',alignItems:'center',gap:6,backgroundColor:colors.paper}}>
      <Plus size={18} color={colors.accent}/><Text style={{color:colors.accent,fontWeight:'600'}}>{type==='meal'?'Add Recipe or Food':'Add Ingredient'}</Text>
     </MatteAction>
    </View>
    <View style={{...fixedModalCardSurface,padding:spacing.md,borderRadius:20,gap:spacing.md}}>
     {parts.length===0&&<Text style={{fontSize:typography.secondary,color:colors.muted}}>{type==='meal'?'Add recipes and individual foods to build a meal.':'Search ingredients and adjust each amount to match your recipe.'}</Text>}
     {parts.map((part,index)=>{
      const ingredient=sources.find(food=>food.id===(part.recipeId??part.foodId));
      return <View key={(part.recipeId??part.foodId)+'-'+index} style={{flexDirection:'row',alignItems:'center',gap:9,minHeight:54}}>
       <View style={{flex:1}}><Text numberOfLines={2} style={{fontSize:typography.secondary,color:colors.ink,fontWeight:'600'}}>{ingredient?.name??'Missing ingredient'}</Text>
        <Text style={{fontSize:typography.caption,color:colors.muted}}>{part.recipeId?'Recipe portion (g)':'Weight (g)'}</Text></View>
       <TextInput accessibilityLabel={'Weight for '+(ingredient?.name??'ingredient')}
        keyboardType="decimal-pad" value={weightInputs[index]??String(part.grams)}
        onChangeText={value=>{
         setWeightInputs(old=>({...old,[index]:value}));
         setParts(old=>old.map((p,i)=>i===index?{...p,grams:value.trim()?Number(value):0}:p));
        }}
        style={{backgroundColor:searchFieldFill,minWidth:74,height:45,borderRadius:12,textAlign:'center',fontSize:typography.body,color:colors.ink}}/>
       <FlatIconAction label={'Remove '+(ingredient?.name??'ingredient')}
        onPress={()=>{setParts(old=>old.filter((_,i)=>i!==index));setWeightInputs({});}}
        style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}><X size={18} color={colors.danger}/></FlatIconAction>
      </View>;
     })}
    </View>
    <View style={{...fixedModalCardSurface,padding:spacing.md,borderRadius:20,gap:6}}>
     <Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>Derived nutrition</Text>
     <Text style={{fontSize:typography.secondary,color:colors.muted}}>Based on {parts.length} ingredients · {parts.reduce((sum,p)=>sum+p.grams,0)} g total</Text>
     <Text style={{fontSize:typography.secondary,color:colors.ink}}>Calories: {text(computed?.per100.calories==null?null:computed.per100.calories*(computed.defaultLogAmount??0)/100,'kcal')}</Text>
     <Text style={{fontSize:typography.secondary,color:colors.ink}}>Protein: {text(computed?.per100.protein==null?null:computed.per100.protein*(computed.defaultLogAmount??0)/100,'g')}</Text>
     <Text style={{fontSize:typography.caption,color:colors.muted}}>Missing source nutrients remain unknown. Changes to ingredient weights recalculate these totals.</Text>
    </View>
   </>}
   {error!==''&&<Text accessibilityRole="alert" style={{fontSize:typography.secondary,color:colors.danger}}>{error}</Text>}
   {id&&<MatteAction kind="confirmation" feedback="lighten" label={'Delete '+name}
    onPress={()=>setDeleting(true)} style={{minHeight:46,alignSelf:'flex-start',paddingHorizontal:14,borderRadius:22,
    flexDirection:'row',alignItems:'center',gap:7}}>
    <Trash2 size={18} color={colors.danger}/><Text style={{color:colors.danger,fontWeight:'600'}}>Delete {isFood?'Food':kind==='Recipes'?'Recipe':'Meal'}</Text>
   </MatteAction>}
  </View>}
 </FixedModal>;
}
