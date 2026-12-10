import React,{useState} from 'react';
import {Keyboard,Platform,Text,View,useWindowDimensions} from 'react-native';
import {Plus} from 'lucide-react-native';
import {calculateDish,calculateIngredient,editDishIngredient,type EditableDish,type IngredientPortion} from '../domain/dishRecipe';
import {newPortion,portionMass,type PortionDraft} from '../domain/servingAmount';
import {FoodPortionEditor} from './FoodPortionEditor';
import {AddIngredientSearch} from './AddIngredientSearch';
import {MatteAction} from './MatteAction';
import {MoreActionLabel,NativeActionMenu,moreActionPlacement,moreActionTitleHeight} from './NativeActionMenu';
import {DisclosureChevron,CollapsibleContent} from './Disclosure';
import {foodEntryMetricColumnWidth} from './FoodEntryContent';
import {NutrientStrip} from './NutrientIcons';
import {MetricGlyph} from './MetricGlyph';
import {displayNumber} from './metricMath';
import {colors,spacing,textRoles} from './tokens';

const basisLabel={raw:'Raw',dry:'Dry',cooked:'Cooked','as-sold':'As sold',drained:'Drained',prepared:'Prepared'} as const;
export function DishIngredientsPanel({dish,onChange}:{dish:EditableDish;onChange?:(next:EditableDish)=>void}){
 const [expanded,setExpanded]=useState(false);
 const [editor,setEditor]=useState<{mode:'add'|'amount';key?:string;visible:boolean}|null>(null);
 const [error,setError]=useState('');
 const close=()=>{
  Keyboard.dismiss();
  setEditor(old=>old&&Platform.OS==='ios'?{...old,visible:false}:null);
 };
 const openWeight=(line:IngredientPortion)=>{
  if(editor||!onChange)return;
  setError('');setEditor({mode:'amount',key:line.key,visible:true});
 };
 const openAdd=()=>{
  if(editor||!onChange)return;
  setError('');setEditor({mode:'add',visible:true});
 };
 const apply=(next:EditableDish|null,shouldClose=false)=>{
  if(!onChange)return;
  if(!next){setError('Enter a valid amount or choose a verified ingredient.');return;}
  onChange(next);setError('');if(shouldClose)close();
 };
 const rows=calculateDish(dish).lines;
 const editingLine=editor?.mode==='amount'?dish.ingredients.find(line=>line.key===editor.key):undefined;
 const previewEdit=(line:IngredientPortion,draft:PortionDraft)=>editDishIngredient(dish,{type:'setWeight',key:line.key,grams:portionMass(draft,'g')});
 const {fontScale}=useWindowDimensions();
 const columnWidth=foodEntryMetricColumnWidth(fontScale,rows.map(({line,nutrients})=>({grams:line.grams,nutrients})));
 return <View style={{paddingTop:spacing.xs}}>
  <MatteAction kind="text" label={(expanded?'Hide':'Show')+' ingredients, '+rows.length} immediate
   onPress={()=>setExpanded(v=>!v)} style={{minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
   <Text style={{...textRoles.pageRowSubtitle,color:colors.muted}}>Ingredients ({rows.length})</Text>
   <DisclosureChevron expanded={expanded} size={17} color={colors.muted}/>
  </MatteAction>
  <CollapsibleContent expanded={expanded} style={{paddingLeft:spacing.sm}}>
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
    <NutrientStrip compact singleLine nutrients={nutrients} columnWidth={columnWidth}/>
   </View>)}
   {onChange?<MatteAction label="Add Ingredient" kind="text" immediate onPress={openAdd}
    style={{minHeight:44,flexDirection:'row',gap:spacing.sm,alignItems:'center',borderTopWidth:1,borderTopColor:colors.line}}>
    <Plus size={17} color={colors.accent}/><Text style={{color:colors.accent}}>Add Ingredient</Text>
   </MatteAction>:null}
  </CollapsibleContent>
  {!editor&&!!error&&<Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>{error}</Text>}
  {editor?.mode==='amount'&&editingLine?<FoodPortionEditor key={editingLine.key} name={editingLine.name}
    descriptor={basisLabel[editingLine.basis]} visible={editor.visible} initial={newPortion(editingLine.grams)}
    review={draft=>{const next=previewEdit(editingLine,draft);const line=next?.ingredients.find(x=>x.key===editingLine.key);
     return {valid:!!line,grams:line?.grams??NaN,unit:'g',nutrients:line?calculateIngredient(line):{}};}}
    onApply={draft=>apply(previewEdit(editingLine,draft))} onClose={close} onDismissComplete={()=>setEditor(null)}/>:null}
  {editor?.mode==='add'?<AddIngredientSearch dish={dish} visible={editor.visible} onApply={next=>apply(next)} onClose={close} onDismissComplete={()=>setEditor(null)}/>:null}
 </View>;
}
