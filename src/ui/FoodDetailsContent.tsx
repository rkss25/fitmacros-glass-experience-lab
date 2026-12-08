import {showToast} from './ToastMaster';
import React,{useRef,useState} from 'react';
import {Keyboard,Linking,Platform,Text,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../data/demo';
import {useCatalog} from '../data/catalogAccess';
import {DishIngredientsPanel} from './DishIngredientsPanel';
import type {EditableDish} from '../domain/dishRecipe';
import {savedEntryCatalogId} from '../domain/catalogReference';
import {foodNutrientGroups} from '../domain/nutrientGroups';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {reviewFood,confirmationNutrients} from '../domain/confirmationDraft';
import {parsePortion,type PortionDraft} from '../domain/servingAmount';
import type {Food,FoodCompositionItem,LogEntry,Meal,Nutrients} from '../domain/types';
import {FoodEntryContent,FoodEntryTotal,foodEntryMetricColumnWidth} from './FoodEntryContent';
import {DatePickerField,SelectDropdown} from './FormDropdowns';
import {ListGroup,ListValueRow,ManagerSectionHeading,ListEmptyRow,ListContentRow} from './SharedList';
import {PortionFields} from './PortionFields';
import {MetricGlyph} from './MetricGlyph';
import {NativeActionMenu,MoreActionLabel} from './NativeActionMenu';
import {FloatingModal} from './ModalPresentation';
import {ConfirmationActions} from './ConfirmationActions';
import {MatteAction} from './MatteAction';
import {useDurableAction} from './useDurableAction';
import {displayNumber,metricUnit} from './metricMath';
import {colors,fixedModalCardFill,spacing,sectionStackGap,textRoles} from './tokens';

const categories:{value:Meal;label:string}[]=['Breakfast','Lunch','Dinner','Snack'].map(value=>({value:value as Meal,label:value}));
const displayUnit=(unit:string)=>unit==='mL'?'ml':unit;
const valueText=(amount:number|null|undefined,unit:string)=>amount==null||!Number.isFinite(amount)?'—':displayNumber(amount)+' '+displayUnit(unit);
type Context={day:string;meal:Meal;onDayChange:(day:string)=>void;onMealChange:(meal:Meal)=>void};
export type ConfirmationItem={
 key:string;food:Food;portion:PortionDraft;reference:number;original?:LogEntry;
 onPortionChange:(portion:PortionDraft)=>void;onRemove:()=>void;onDishChange?:(dish:EditableDish)=>void;
 favoriteId?:string;favorite?:{selected:boolean;onToggle:()=>void};amountTestID?:string;
};

/** Reference composition is read-only, recursively visible and not counted
 * as additional diary entries. The top-level portion scales its children. */
export function Ingredients({items,depth=0}:{items:FoodCompositionItem[];depth?:number}){
 return <>{items.map((item,index)=><React.Fragment key={item.id+'-'+index}>
  <View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm,
   paddingLeft:Math.min(depth+1,5)*spacing.sm,paddingVertical:spacing.xs}}>
   <Text style={{...textRoles.pageRowSubtitle,color:colors.ink,flex:1}}>{item.name}</Text>
   <Text style={{...textRoles.pageRowSubtitle,color:colors.muted}}>{valueText(item.grams,'g')}</Text>
  </View>
  {!!item.items?.length&&<Ingredients items={item.items} depth={depth+1}/>}
 </React.Fragment>)}</>;
}

/** The only individual editor. Its local draft is isolated from the
 * confirmation until Apply; outside dismissal and Cancel never mutate it. */
function IndividualPortionEditor({item,visible,onClose,onDismissComplete}:{item:ConfirmationItem;visible:boolean;onClose:()=>void;onDismissComplete:()=>void}){
 const [draft,setDraft]=useState<PortionDraft>(()=>({...item.portion}));
 const completed=useRef(false);
 const review=reviewFood(item.food,draft,item.reference,item.original);
 const close=()=>{if(completed.current)return;completed.current=true;Keyboard.dismiss();onClose();};
 return <FloatingModal visible={visible} title="Edit Portion" titleAlign="left"
  testID="individual-portion-floating-modal" maxWidth={390} scrollContent
  onClose={close} onDismissComplete={onDismissComplete}>
  <ConfirmationActions visible={visible} confirmLabel="Apply"
   cancelLabel="Cancel" confirmTone="accent" confirmDisabled={!review.valid} onCancel={close}
   onConfirm={()=>{if(completed.current||!review.valid)return;item.onPortionChange(draft);close();}}
   confirmTestID="individual-portion-apply">
   <FoodEntryContent name={item.food.name} grams={review.grams} serving={parsePortion(draft.serving)}
    measureUnit={review.unit} gramsPerMl={item.food.gramsPerMl} nutrients={review.nutrients}/>
   <View style={{gap:spacing.xs}}>
    <PortionFields portion={draft} onChange={setDraft} unit={review.unit} gramsPerMl={item.food.gramsPerMl}
     amountTestID={item.amountTestID??"individual-portion-amount"} servingTestID="individual-portion-serving"/>
   </View>
   <Text style={{...textRoles.pageRowSubtitle,color:review.valid?colors.muted:colors.danger}}>
    {review.valid?(review.unit==='mL'?'Set the volume per serving and the number of servings consumed.':'Set the weight per serving and the number of servings consumed.'):'Enter a valid portion up to 5000 g equivalent.'}
   </Text>
  </ConfirmationActions>
 </FloatingModal>;
}

/** One first-card owner for every entry point. All portion editing is
 * individual and modal-only. An explicit existing-entry edit may delete. */
export function ConfirmationContent({items,context,children,feedback,summaryTestID,removedMessage,groupByMeal=false,allowLastRemoval=false}:{
 items:ConfirmationItem[];context?:Context;children?:React.ReactNode;feedback?:React.ReactNode;allowLastRemoval?:boolean;
 summaryTestID?:string;removedMessage?:string;groupByMeal?:boolean;
}){
 const {state,toggleFavoriteFood,storageError,retryStorageWrite}=useDemo();
 const [favoriteFailure,setFavoriteFailure]=useState(false);
 const favoriteRetry=useDurableAction();
 const catalog=useCatalog();
 const [editing,setEditing]=useState<{key:string;kind:'portion'|'source';visible:boolean}|null>(null);
 const reviewed=items.map(item=>({item,...reviewFood(item.food,item.portion,item.reference,item.original)}));
 const nutrients=confirmationNutrients(reviewed);
 const {fontScale}=useWindowDimensions();
 const metricColumnWidth=foodEntryMetricColumnWidth(fontScale,reviewed.map(row=>({grams:row.grams,
  measureUnit:row.unit,gramsPerMl:row.item.food.gramsPerMl,nutrients:row.nutrients})),nutrients);
 const canRemove=items.length>1||allowLastRemoval;
 const editor=items.find(item=>item.key===editing?.key);
 const closeEditor=()=>setEditing(current=>current&&Platform.OS==='ios'?{...current,visible:false}:null);
 const finishEditor=()=>setEditing(null);
 const favoriteKey=(item:ConfirmationItem)=>item.favoriteId??(item.original?savedEntryCatalogId(item.original,catalog.curated):item.food.id);
 const isFavorite=(item:ConfirmationItem)=>item.favorite?.selected??(state.favoriteFoodIds??[]).includes(favoriteKey(item));
 const toggleFavorite=(item:ConfirmationItem)=>{
  if(item.favorite){item.favorite.onToggle();return;}
  void toggleFavoriteFood(favoriteKey(item)).then(()=>showToast('success','Favorites updated')).catch(()=>setFavoriteFailure(true));
 };
 const showEditor=(key:string,kind:'portion'|'source')=>{if(editing)return;Keyboard.dismiss();setEditing({key,kind,visible:true});};
 // Old snapshots do not retain original source metadata. Show the matching
 // current reference explicitly as such; never use it to recalculate nutrition.
 let sourceLabel='',sourceUrl='',sourceNote='';
 if(editor&&editing?.kind==='source'){
  if(editor.original){
   const id=savedEntryCatalogId(editor.original,catalog.curated);
   const personal=state.userFoods?.find(f=>f.id===id);
   const collection=state.userCollections?.find(c=>c.id===id);
   let reference:Food|null=null;
   if(!personal&&!collection){try{reference=catalog.detail(id);}catch{/* unavailable reference */}}
   sourceLabel=personal?.source?.trim()||(collection?(collection.kind==='recipe'?'Personal recipe':'Personal meal'):reference?.source?.trim())||'Original source unavailable';
   sourceUrl=personal?.sourceUrl??reference?.sourceUrl??'';
   sourceNote=personal||collection||reference?'Current library reference. Nutrition in this entry remains the saved diary snapshot.':'The original source was not retained with this saved diary entry.';
  }else{
   sourceLabel=editor.food.source?.trim()||'Source not reported';
   sourceUrl=editor.food.sourceUrl??'';
  }
 }
 const sourceLink=/^https?:\/\//i.test(sourceUrl)?sourceUrl:'';

 return <View style={{gap:sectionStackGap,width:'100%'}}>
  <ListGroup>
   <ListContentRow index={0} label="Total">
    <FoodEntryTotal count={reviewed.length} nutrients={nutrients} metricColumnWidth={metricColumnWidth}/>
   </ListContentRow>
   {!reviewed.length?<ListEmptyRow message={removedMessage??'No entries selected.'}/>:null}
   {reviewed.map((row,index)=>{
    const {item}=row;
    const group=groupByMeal&&item.original?.meal!==reviewed[index-1]?.item.original?.meal?item.original?.meal:undefined;
    const favorited=isFavorite(item);
    return <ListContentRow key={item.key} index={index+1} label={item.food.name}
     testID={index===0?summaryTestID:undefined}>
     <View style={{gap:spacing.xs}}>
      {group&&<Text accessibilityRole="header" style={{color:colors.muted,fontSize:13}}>{group}</Text>}
      <FoodEntryContent name={item.food.name} grams={row.grams} serving={parsePortion(item.portion.serving)}
       measureUnit={row.unit} gramsPerMl={item.food.gramsPerMl} nutrients={row.nutrients} metricColumnWidth={metricColumnWidth}
       trailingAction={<NativeActionMenu items={[
        {id:'favorite',title:favorited?'Unfavorite':'Favorite',image:favorited?'star.fill':'star',onPress:()=>toggleFavorite(item)},
        {id:'source',title:'Source',image:'info.circle',onPress:()=>showEditor(item.key,'source')},
        {id:'portion',title:'Edit Portion',image:'pencil',sectionStart:true,onPress:()=>showEditor(item.key,'portion')},
        {id:'remove',title:'Remove',image:'trash',destructive:true,sectionStart:true,disabled:!canRemove,
         onPress:()=>{if(!canRemove)return;if(editing?.key===item.key)setEditing(null);item.onRemove();}}
       ]}><MoreActionLabel testID={'confirmation-more-'+item.key} label={'More actions for '+item.food.name}/></NativeActionMenu>}/>
      {row.dish?<DishIngredientsPanel dish={row.dish} onChange={item.onDishChange}/>:!!row.composition.length&&<Ingredients items={row.composition}/>}
     </View>
    </ListContentRow>;
   })}
  </ListGroup>
  {(context||children)&&<View style={{gap:spacing.xs}}>
   <ListGroup>
    {context&&<>
     <DatePickerField value={context.day} onChange={context.onDayChange} groupIndex={0}/>
     <SelectDropdown label="Category" options={categories} value={context.meal}
      onChange={context.onMealChange} groupIndex={1} testID="food-details-meal"/>
    </>}
    {children}
   </ListGroup>
  </View>}
  {favoriteFailure&&storageError?<View style={{gap:spacing.xs}}>
   <Text accessibilityRole="alert" style={{color:colors.danger,fontSize:13}}>The favorite change is not saved yet.</Text>
   <MatteAction kind="text" label="Retry favorite changes" immediate disabled={favoriteRetry.pending}
    onPress={()=>{void favoriteRetry.run(retryStorageWrite).catch(()=>{});}} style={{minHeight:44,justifyContent:'center'}}>
    <Text style={{fontSize:13,color:colors.accent}}>Retry</Text>
   </MatteAction>
  </View>:null}
  {feedback}
  <FoodNutrientSections nutrients={nutrients}/>
  {editor&&editing?.kind==='portion'&&<IndividualPortionEditor key={editor.key} item={editor} visible={editing.visible}
   onClose={closeEditor} onDismissComplete={finishEditor}/>}
  {editor&&editing?.kind==='source'&&<FloatingModal visible={editing.visible} title="Source" titleAlign="left"
   maxWidth={390} scrollContent testID="food-source-floating-modal" onClose={closeEditor} onDismissComplete={finishEditor}>
   <ConfirmationActions visible={editing.visible} message={editor.food.name} cancelLabel="Close"
    confirmLabel="Open" repeatable confirmTone="accent" showConfirm={!!sourceLink} onCancel={closeEditor}
    onConfirm={async()=>{if(sourceLink)await Linking.openURL(sourceLink);}}>
    <Text style={{...textRoles.confirmationBody,fontWeight:'500',color:colors.ink}}>{sourceLabel}</Text>
    {!!sourceNote&&<Text style={{...textRoles.pageRowSubtitle,color:colors.muted}}>{sourceNote}</Text>}
   </ConfirmationActions>
  </FloatingModal>}
 </View>;
}

/** Thin single-entry adapter: no separate summary/card implementation. */
export function FoodDetailsContent({food,portion,reference,onPortionChange,context,favorite,summaryTestID,amountTestID,original,onRemove,onDishChange,removed=false}:{
 food:Food;portion:PortionDraft;reference:number;onPortionChange:(portion:PortionDraft)=>void;
 context?:Context;favorite?:ConfirmationItem['favorite'];summaryTestID?:string;amountTestID?:string;
 original?:LogEntry;onRemove:()=>void;onDishChange?:ConfirmationItem['onDishChange'];removed?:boolean;
}){
 return <ConfirmationContent key={original?.id??food.id} items={removed?[]:[{key:original?.id??food.id,food,portion,reference,onPortionChange,favorite,amountTestID,original,onRemove,onDishChange}]}
  context={removed?undefined:context} allowLastRemoval={!!original} summaryTestID={summaryTestID} removedMessage={original?'Entry will be removed when confirmed.':'No entries selected.'}/>;
}

/** Shared, read-only nutrient review for logging, editing, and copy/move. */
export function FoodNutrientSections({nutrients}:{nutrients:Nutrients}){
 return <>
  {foodNutrientGroups.map((group,groupIndex)=><View key={group.title}>
   <ManagerSectionHeading label={group.title}/>
   <ListGroup style={{backgroundColor:fixedModalCardFill}}>
    {group.metrics.map((key,index)=><ListValueRow manager key={key} index={index}
     label={nutrientDisplayLabel(key,'full')} value={valueText(nutrients[key],metricUnit(key))}
     leading={groupIndex===0?<MetricGlyph metric={key} badge size={32}/>:undefined}/>)}
   </ListGroup>
  </View>)}
 </>;
}
