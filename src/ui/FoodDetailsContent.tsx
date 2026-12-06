import React,{useRef,useState} from 'react';
import {Keyboard,Platform,Text,View} from 'react-native';
import {foodNutrientGroups} from '../domain/nutrientGroups';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {reviewFood,confirmationNutrients} from '../domain/confirmationDraft';
import {parsePortion,type PortionDraft} from '../domain/servingAmount';
import type {Food,FoodCompositionItem,LogEntry,Meal,Nutrients} from '../domain/types';
import {FoodEntryContent} from './FoodEntryContent';
import {NutrientStrip} from './NutrientIcons';
import {DatePickerField,SelectDropdown} from './FormDropdowns';
import {ListGroup,ListValueRow,ManagerSectionHeading,ListEmptyRow,managerMenuRow} from './SharedList';
import {PortionFields} from './PortionFields';
import {MetricGlyph} from './MetricGlyph';
import {NativeActionMenu,MoreActionLabel} from './NativeActionMenu';
import {FloatingModal} from './ModalPresentation';
import type {OverallPortion} from './useConfirmationPortion';
import {displayNumber,metricUnit} from './metricMath';
import {colors,fixedModalCardFill,groupedMenuRow,spacing,sectionStackGap,textRoles} from './tokens';

const categories:{value:Meal;label:string}[]=['Breakfast','Lunch','Dinner','Snack'].map(value=>({value:value as Meal,label:value}));
const displayUnit=(unit:string)=>unit==='mL'?'ml':unit;
const valueText=(amount:number|null|undefined,unit:string)=>amount==null||!Number.isFinite(amount)?'—':displayNumber(amount)+' '+displayUnit(unit);
type Context={day:string;meal:Meal;onDayChange:(day:string)=>void;onMealChange:(meal:Meal)=>void};
export type ConfirmationItem={
 key:string;food:Food;portion:PortionDraft;reference:number;original?:LogEntry;
 onPortionChange:(portion:PortionDraft)=>void;onRemove:()=>void;
 accessory?:React.ReactNode;showSource?:boolean;amountTestID?:string;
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
 * confirmation until Check; X, outside dismissal and Cancel never mutate it. */
function IndividualPortionEditor({item,visible,onClose,onDismissComplete}:{item:ConfirmationItem;visible:boolean;onClose:()=>void;onDismissComplete:()=>void}){
 const [draft,setDraft]=useState<PortionDraft>(()=>({...item.portion}));
 const completed=useRef(false);
 const review=reviewFood(item.food,draft,item.reference,item.original);
 const amount=parsePortion(draft.serving)*parsePortion(draft.weight);
 const close=()=>{if(completed.current)return;completed.current=true;Keyboard.dismiss();onClose();};
 return <FloatingModal visible={visible} title="Edit Portion" testID="individual-portion-floating-modal"
  maxWidth={390} spotlight onClose={close} onDismissComplete={onDismissComplete} onConfirm={()=>{
   if(completed.current||!review.valid)return;
   item.onPortionChange(draft);close();
  }} confirmDisabled={!review.valid} confirmLabel="Apply portion" dismissLabel="Cancel portion edit">
  <View style={{gap:spacing.sm}}>
   <Text style={{...textRoles.pageRowLabel,color:colors.ink,textAlign:'center'}}>{item.food.name}</Text>
   <ListGroup>
    <PortionFields portion={draft} onChange={setDraft} unit={review.unit} gramsPerMl={item.food.gramsPerMl}
     amountTestID="individual-portion-amount" servingTestID="individual-portion-serving"/>
   </ListGroup>
   <Text style={{...textRoles.pageRowSubtitle,color:review.valid?colors.muted:colors.danger,textAlign:'center'}}>
    {review.valid?'Total portion: '+valueText(amount,review.unit):'Enter a valid portion up to 5000 g equivalent.'}
   </Text>
  </View>
 </FloatingModal>;
}

/** One first-card owner for every entry point. Individual actions never
 * insert portion fields inline. The separate confirmation controls own the
 * whole selected set (or the one food when there is only one). */
export function ConfirmationContent({items,overall,context,children,feedback,summaryTestID,removedMessage,groupByMeal=false}:{
 items:ConfirmationItem[];overall?:OverallPortion;context?:Context;children?:React.ReactNode;feedback?:React.ReactNode;
 summaryTestID?:string;removedMessage?:string;groupByMeal?:boolean;
}){
 const [editing,setEditing]=useState<{key:string;visible:boolean}|null>(null);
 const reviewed=items.map(item=>({item,...reviewFood(item.food,item.portion,item.reference,item.original)}));
 const nutrients=confirmationNutrients(reviewed);
 const single=reviewed.length===1?reviewed[0]:undefined;
 const editor=items.find(item=>item.key===editing?.key);
 const portionControl=overall??(single?{
  portion:single.item.portion,unit:single.unit,gramsPerMl:single.item.food.gramsPerMl,
  grouped:false,valid:single.valid,onChange:single.item.onPortionChange,
  validate:(draft:PortionDraft)=>reviewFood(single.item.food,draft,single.item.reference,single.item.original).valid
 }:undefined);
 return <View style={{gap:sectionStackGap,width:'100%'}}>
  <ListGroup>
   {!reviewed.length?<ListEmptyRow message={removedMessage??'No entries selected.'}/>:null}
   {reviewed.length>1&&<View style={{paddingHorizontal:groupedMenuRow.horizontalInset,paddingTop:spacing.md,paddingBottom:spacing.sm,gap:spacing.xs}}>
    <Text style={{fontSize:15,fontWeight:'500',color:colors.ink}}>Total · {reviewed.length} entries</Text>
    <NutrientStrip nutrients={nutrients}/>
   </View>}
   {reviewed.map((row,index)=>{
    const {item}=row;
    const group=groupByMeal&&item.original?.meal!==reviewed[index-1]?.item.original?.meal?item.original?.meal:undefined;
    return <View key={item.key} testID={index===0?summaryTestID:undefined}
     style={{paddingHorizontal:groupedMenuRow.horizontalInset,paddingTop:spacing.md,paddingBottom:spacing.sm,
      gap:spacing.xs,borderTopWidth:index||reviewed.length>1?1:0,borderTopColor:colors.line}}>
     {group&&<Text accessibilityRole="header" style={{color:colors.muted,fontSize:13}}>{group}</Text>}
     <FoodEntryContent name={item.food.name} grams={row.grams} serving={parsePortion(item.portion.serving)}
      measureUnit={row.unit} gramsPerMl={item.food.gramsPerMl} nutrients={row.nutrients}
      trailingAction={<NativeActionMenu items={[
       {id:'portion',title:'Edit Portion',image:'pencil',onPress:()=>{if(editing)return;Keyboard.dismiss();setEditing({key:item.key,visible:true});}},
       {id:'remove',title:'Remove',image:'trash',destructive:true,onPress:()=>{if(editing?.key===item.key)setEditing(null);item.onRemove();}}
      ]}><MoreActionLabel testID={'confirmation-more-'+item.key} label={'More actions for '+item.food.name}/></NativeActionMenu>}/>
     {(item.showSource&&!!item.food.source?.trim()||item.accessory)&&
      <View style={{flexDirection:'row',alignItems:'center',gap:managerMenuRow.contentGap}}>
       <View style={{flex:1,minWidth:0}}>
        {item.showSource&&!!item.food.source?.trim()&&<Text style={{...textRoles.pageRowSubtitle,color:colors.muted}}>Source: {item.food.source}</Text>}
       </View>
       {item.accessory}
      </View>}
     {!!row.composition.length&&<Ingredients items={row.composition}/>}
    </View>;
   })}
  </ListGroup>
  {(context||children||portionControl&&items.length>0)&&<View style={{gap:spacing.xs}}>
   <ListGroup>
    {context&&<>
     <DatePickerField value={context.day} onChange={context.onDayChange} groupIndex={0}/>
     <SelectDropdown label="Category" options={categories} value={context.meal}
      onChange={context.onMealChange} groupIndex={1} testID="food-details-meal"/>
    </>}
    {children}
    {portionControl&&items.length>0&&<PortionFields index={context||children?2:0}
     portion={portionControl.portion} onChange={portionControl.onChange} unit={portionControl.unit}
     gramsPerMl={portionControl.gramsPerMl} validateDraft={portionControl.validate}
     amountTestID={portionControl.grouped?'combined-portion-amount':single?.item.amountTestID??'confirmation-amount'}/>}
   </ListGroup>
   {portionControl&&items.length>0&&<Text style={{...textRoles.pageRowSubtitle,
    color:portionControl.valid?colors.muted:colors.danger,paddingHorizontal:spacing.md}}>
    {!portionControl.valid?'Enter a valid portion for every included entry.':
     portionControl.grouped?'Combined portion: serving × weight per serving scales all included entries proportionally.':
     (portionControl.unit==='mL'?'Serving × volume per serving':'Serving × weight per serving')+' = total portion.'}
   </Text>}
  </View>}
  {feedback}
  <FoodNutrientSections nutrients={nutrients}/>
  {editor&&<IndividualPortionEditor key={editor.key} item={editor} visible={!!editing?.visible}
   onClose={()=>setEditing(current=>current&&Platform.OS==='ios'?{...current,visible:false}:null)}
   onDismissComplete={()=>setEditing(null)}/>}
 </View>;
}

/** Thin single-entry adapter: no separate summary/card implementation. */
export function FoodDetailsContent({food,portion,reference,onPortionChange,context,accessory,showSource=false,summaryTestID,amountTestID,original,onRemove,removed=false}:{
 food:Food;portion:PortionDraft;reference:number;onPortionChange:(portion:PortionDraft)=>void;
 context?:Context;accessory?:React.ReactNode;showSource?:boolean;summaryTestID?:string;amountTestID?:string;
 original?:LogEntry;onRemove:()=>void;removed?:boolean;
}){
 return <ConfirmationContent key={original?.id??food.id} items={removed?[]:[{key:original?.id??food.id,food,portion,reference,onPortionChange,accessory,showSource,amountTestID,original,onRemove}]}
  context={removed?undefined:context} summaryTestID={summaryTestID} removedMessage={original?'Entry will be removed when confirmed.':'No entries selected.'}/>;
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
