import React,{useRef,useState} from 'react';
import {Keyboard,Platform,View} from 'react-native';
import {calculateIngredient,editDishIngredient,ingredientPortionFromFood,type EditableDish} from '../domain/dishRecipe';
import {foodDescriptor} from '../domain/catalogReference';
import {defaultLogAmount,foodMeasureUnit,newPortion,portionMass,type PortionDraft} from '../domain/servingAmount';
import type {Food} from '../domain/types';
import {FoodSearchResults,useFoodSearchResults,useFoodSearchSources} from './FoodSearchResults';
import {FoodPortionEditor} from './FoodPortionEditor';
import {FixedModal} from './ModalPresentation';
import {QuickSearch,type QuickSearchHandle} from './QuickSearch';
import {taskDockScrollClearance} from './taskDockGeometry';
import {spacing} from './tokens';

/** Ingredient context of the shared food search. This adapter only owns the
 * transient selection and returns an edited dish; it never writes a log. */
export function AddIngredientSearch({dish,visible,onApply,onClose,onDismissComplete}:{
 dish:EditableDish;visible:boolean;onApply:(next:EditableDish)=>void;onClose:()=>void;onDismissComplete:()=>void;
}){
 const sources=useFoodSearchSources();
 const [query,setQuery]=useState('');
 const model=useFoodSearchResults({query,active:visible,sources,context:'ingredient'});
 const [clearance,setClearance]=useState(taskDockScrollClearance);
 const search=useRef<QuickSearchHandle>(null);
 const [selection,setSelection]=useState<{food:Food;key:string;visible:boolean}|null>(null);
 const added=useRef(false);
 const changeQuery=(value:string)=>{setQuery(value);model.updateResultQuery(value);};
 const closeSearch=()=>{search.current?.cancelSpeech();Keyboard.dismiss();onClose();};
 const closePortion=()=>{
  if(Platform.OS==='ios'){setSelection(old=>old?{...old,visible:false}:null);return;}
  setSelection(null);if(added.current)closeSearch();
 };
 const finishPortion=()=>{setSelection(null);if(added.current)closeSearch();};
 const choose=(food:Food)=>{
  if(selection)return;
  let seq=1;while(dish.ingredients.some(x=>x.key===food.id+':'+seq))seq++;
  const key=food.id+':'+seq;
  if(!ingredientPortionFromFood(food,key))return;
  search.current?.cancelSpeech();Keyboard.dismiss();added.current=false;
  setSelection({food,key,visible:true});
 };
 const preview=(draft:PortionDraft)=>{
  if(!selection)return {next:null,line:null,grams:NaN,unit:'g' as const};
  const {food,key}=selection,unit=foodMeasureUnit(food);
  const grams=portionMass(draft,unit,food.gramsPerMl);
  const line=ingredientPortionFromFood(food,key,grams);
  return {line,grams,unit,next:line?editDishIngredient(dish,{type:'add',ingredient:line}):null};
 };
 return <FixedModal visible={visible} title="Add Ingredient" onClose={closeSearch}
  onDismissComplete={onDismissComplete} nativeScrollBody={geometry=><View style={{flex:1,paddingHorizontal:spacing.md}}>
   <FoodSearchResults model={model} geometry={geometry} searchDockClearance={clearance}
    context="ingredient" onSelect={item=>choose(item.food)}/>
   <QuickSearch ref={search} mode="search" placement="overlay" value={query} onChangeText={changeQuery}
    sessionOpen={true} onActivate={()=>{}} onClose={()=>{changeQuery('');model.resetResults();}}
    enabled={visible&&!selection} rootBottomInset={geometry.safeAreaBottom}
    onContentClearanceChange={setClearance} placeholder="Find an ingredient" label="Search ingredients" testID="ingredient-quick-search"/>
   {selection?<FoodPortionEditor key={selection.key} name={selection.food.name} descriptor={foodDescriptor(selection.food)}
    initial={newPortion(defaultLogAmount(selection.food))} gramsPerMl={selection.food.gramsPerMl}
    visible={selection.visible} title="Ingredient Portion" confirmLabel="Add"
    review={draft=>{const r=preview(draft);return {valid:!!r.next,grams:r.grams,unit:r.unit,nutrients:r.line?calculateIngredient(r.line):{}};}}
    onApply={draft=>{const r=preview(draft);if(r.next){added.current=true;onApply(r.next);}}}
    onClose={closePortion} onDismissComplete={finishPortion}/>:null}
  </View>}>{null}</FixedModal>;
}
