import React,{useMemo,useState} from 'react';
import {Keyboard,Platform,Text,TextInput,View} from 'react-native';
import {ChevronDown,ChevronUp,Plus} from 'lucide-react-native';
import {useCatalog} from '../data/catalogAccess';
import {calculateDish,editDishIngredient,isIngredientPortion,type EditableDish,type IngredientPortion} from '../domain/dishRecipe';
import type {CatalogFood} from '../domain/catalogReference';
import {makeNutrients} from '../domain/logic';
import {FoodResultContent} from './FoodResultContent';
import {nutrientKeys,type Food,type Nutrients} from '../domain/types';
import {defaultLogAmount,foodMeasureUnit,measuredToGrams,parsePortion} from '../domain/servingAmount';
import {ConfirmationActions} from './ConfirmationActions';
import {MatteAction} from './MatteAction';
import {FloatingModal} from './ModalPresentation';
import {MoreActionLabel,NativeActionMenu,moreActionPlacement,moreActionTitleHeight} from './NativeActionMenu';
import {NutrientStrip} from './NutrientIcons';
import {SearchField} from './SearchField';
import {ListGroup,ListContentRow} from './SharedList';
import {MetricGlyph} from './MetricGlyph';
import {displayNumber} from './metricMath';
import {colors,spacing,textRoles} from './tokens';

const basisLabel={raw:'Raw',dry:'Dry',cooked:'Cooked','as-sold':'As sold',drained:'Drained',prepared:'Prepared'} as const;
function candidate(food:Food,key:string):IngredientPortion|null{
 const ref=(food as CatalogFood).ingredientReference;
 const basis=ref?.basis??food.preparation;
 if(!basis||ref?.ingredientId==='ph-input-lye-water-food-grade')return null;
 const grams=measuredToGrams(defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl);
 const line:IngredientPortion={key,ingredientId:ref?.ingredientId??food.id,name:food.name,basis,
  grams,edibleGrams:grams,nutritionGrams:grams,profile:{
   id:ref?.profileId??food.id,source:food.source,url:food.sourceUrl,basis,
   per100:Object.fromEntries(nutrientKeys.map(k=>[k,food.per100[k]??null])) as Nutrients}};
 return isIngredientPortion(line)?line:null;
}
export function DishIngredientsPanel({dish,onChange}:{dish:EditableDish;onChange?:(next:EditableDish)=>void}){
 const catalog=useCatalog();
 const [expanded,setExpanded]=useState(false);
 const [editor,setEditor]=useState<{mode:'add'|'amount';key?:string;visible:boolean}|null>(null);
 const [text,setText]=useState('');
 const [query,setQuery]=useState('');
 const [error,setError]=useState('');
 const close=()=>{
  Keyboard.dismiss();
  setEditor(old=>old&&Platform.OS==='ios'?{...old,visible:false}:null);
 };
 const results=useMemo(()=>editor?.mode==='add'&&query.trim()?
  catalog.search(query,{kind:'food',limit:35}).filter(food=>candidate(food,'check')).slice(0,10):[],
 [catalog,editor?.mode,query]);
 const openWeight=(line:IngredientPortion)=>{
  if(editor||!onChange)return;
  setError('');setText(String(line.grams));setEditor({mode:'amount',key:line.key,visible:true});
 };
 const openAdd=()=>{
  if(editor||!onChange)return;
  setQuery('');setError('');setEditor({mode:'add',visible:true});
 };
 const apply=(next:EditableDish|null,shouldClose=false)=>{
  if(!onChange)return;
  if(!next){setError('Enter a valid amount or choose a verified ingredient.');return;}
  onChange(next);setError('');if(shouldClose)close();
 };
 const rows=calculateDish(dish).lines;
 return <View style={{paddingTop:spacing.xs}}>
  <MatteAction kind="text" label={(expanded?'Hide':'Show')+' ingredients, '+rows.length} immediate
   onPress={()=>setExpanded(v=>!v)} style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{...textRoles.pageRowLabel,color:colors.ink}}>Ingredients</Text>
   <View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
    <Text style={{fontSize:13,color:colors.muted}}>{rows.length}</Text>
    {expanded?<ChevronUp size={17} color={colors.muted}/>:<ChevronDown size={17} color={colors.muted}/>}
   </View>
  </MatteAction>
  {expanded?<View style={{paddingLeft:spacing.sm}}>
   {rows.map(({line,nutrients})=><View key={line.key} style={{borderTopColor:colors.line,borderTopWidth:1,paddingVertical:spacing.sm,gap:spacing.xs}}>
    <View style={{minHeight:moreActionTitleHeight,justifyContent:'center',paddingRight:onChange?44:0}}>
     <Text style={{...textRoles.pageRowLabel,color:colors.ink}}>{line.name}</Text>
     {onChange?<View style={moreActionPlacement}>
      <NativeActionMenu items={[
       {id:'portion',title:'Edit Portion',image:'pencil',onPress:()=>openWeight(line)},
       {id:'remove',title:'Remove',image:'trash',destructive:true,sectionStart:true,disabled:rows.length<=1,
        onPress:()=>apply(editDishIngredient(dish,{type:'remove',key:line.key}))}
      ]}><MoreActionLabel label={'More actions for '+line.name}/></NativeActionMenu>
     </View>:null}
    </View>
    <View style={{flexDirection:'row',gap:spacing.xs,alignItems:'center'}}>
     <MetricGlyph metric="weight" size={19} badge/>
     <Text style={{...textRoles.pageRowSubtitle,color:colors.muted}}>{displayNumber(line.grams)} g · {basisLabel[line.basis]}{line.ingredientId==='ph-input-lye-water-food-grade'?' · nutrition model only, not a cooking dose':''}
      {line.profile.basis&&line.profile.basis!==line.basis?' · '+displayNumber(line.nutritionGrams)+' g '+basisLabel[line.profile.basis].toLowerCase():''}
     </Text>
    </View>
    <NutrientStrip compact singleLine nutrients={nutrients}/>
   </View>)}
   {onChange?<MatteAction label="Add Ingredient" kind="text" immediate onPress={openAdd}
    style={{minHeight:44,flexDirection:'row',gap:spacing.sm,alignItems:'center',borderTopWidth:1,borderTopColor:colors.line}}>
    <Plus size={17} color={colors.accent}/><Text style={{color:colors.accent}}>Add Ingredient</Text>
   </MatteAction>:null}
  </View>:null}
  {!editor&&!!error&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>}
  {editor?.mode==='amount'?<FloatingModal visible={editor.visible} title="Edit Portion" scrollContent
    onClose={close} onDismissComplete={()=>setEditor(null)}>
   <ConfirmationActions visible={editor.visible} cancelLabel="Cancel" confirmLabel="Apply"
    confirmDisabled={!(parsePortion(text)>0)} onCancel={close} onConfirm={()=>{
      if(editor.key)apply(editDishIngredient(dish,{type:'setWeight',key:editor.key,grams:parsePortion(text)}),true);
    }}>
    <TextInput accessibilityLabel="Ingredient weight in grams" keyboardType="decimal-pad" value={text}
      onChangeText={setText} style={{color:colors.ink,minHeight:44,fontSize:16,paddingHorizontal:spacing.md}}/>
    {!!error&&<Text accessibilityRole="alert" style={{color:colors.danger}}>{error}</Text>}
   </ConfirmationActions>
  </FloatingModal>:null}
  {editor?.mode==='add'?<FloatingModal visible={editor.visible} title="Add Ingredient" scrollContent
    onClose={close} onDismissComplete={()=>setEditor(null)}>
   <ConfirmationActions visible={editor.visible} cancelLabel="Close" confirmLabel="Add" showConfirm={false} onCancel={close} onConfirm={close}>
    <SearchField value={query} onChangeText={setQuery} placeholder="Find a verified ingredient"/>
    <ListGroup>{results.map((food,index)=><ListContentRow index={index} key={food.id} label={food.name} onPress={()=>{
       let seq=1;while(dish.ingredients.some(x=>x.key===food.id+':'+seq))seq++;
       const line=candidate(food,food.id+':'+seq);
       apply(line?editDishIngredient(dish,{type:'add',ingredient:line}):null,true);
      }}><FoodResultContent presentation="choose" food={food} nutrients={makeNutrients(food,measuredToGrams(defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl))}/></ListContentRow>)}</ListGroup>
    {!!query.trim()&&!results.length&&<Text style={{color:colors.muted}}>No ingredient with a verified preparation and weight profile was found.</Text>}
    {!!error&&<Text accessibilityRole="alert" style={{color:colors.danger}}>{error}</Text>}
   </ConfirmationActions>
  </FloatingModal>:null}
 </View>;
}
