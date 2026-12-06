import React,{useState} from 'react';
import {Text,View} from 'react-native';
import {Ellipsis} from 'lucide-react-native';
import {foodNutrientGroups} from '../domain/nutrientGroups';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {reviewFood,confirmationNutrients} from '../domain/confirmationDraft';
import type {PortionDraft} from '../domain/servingAmount';
import type {Food,FoodCompositionItem,LogEntry,Meal,Nutrients} from '../domain/types';
import {FoodEntryContent} from './FoodEntryContent';
import {NutrientStrip} from './NutrientIcons';
import {DatePickerField,SelectDropdown} from './FormDropdowns';
import {ListGroup,ListValueRow,ManagerSectionHeading,ListEmptyRow,managerMenuRow} from './SharedList';
import {PortionFields} from './PortionFields';
import {MetricGlyph} from './MetricGlyph';
import {NativeActionMenu} from './NativeActionMenu';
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

/** Read-only recursive reference composition. No additional food rows/actions,
 * collapse, truncation or second nutrition calculation for nested ingredients. */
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

/** One confirmation first-card owner for every entry point. Exactly one row
 * per log entry; all nested components stay read-only in that same card. */
export function ConfirmationContent({items,context,children,feedback,summaryTestID,removedMessage,groupByMeal=false}:{
 items:ConfirmationItem[];context?:Context;children?:React.ReactNode;feedback?:React.ReactNode;
 summaryTestID?:string;removedMessage?:string;groupByMeal?:boolean;
}){
 const [editing,setEditing]=useState<string|null>(()=>items.length===1?items[0]!.key:null);
 const reviewed=items.map(item=>({item,...reviewFood(item.food,item.portion,item.reference,item.original)}));
 const nutrients=confirmationNutrients(reviewed);
 const single=reviewed.length===1?reviewed[0]:undefined;
 const singleEditor=single&&editing===single.item.key;
 const portionFields=(row:typeof reviewed[number],index:number)=><PortionFields index={index}
  portion={row.item.portion} onChange={row.item.onPortionChange} unit={row.unit}
  gramsPerMl={row.item.food.gramsPerMl} amountTestID={row.item.amountTestID??('confirmation-amount-'+row.item.key)}/>;
 return <View style={{gap:sectionStackGap,width:'100%'}}>
  <ListGroup style={{backgroundColor:fixedModalCardFill}}>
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
     <FoodEntryContent name={item.food.name} grams={row.grams}
      measureUnit={row.unit} gramsPerMl={item.food.gramsPerMl} nutrients={row.nutrients}/>
     <View style={{minHeight:44,flexDirection:'row',alignItems:'center',gap:managerMenuRow.contentGap}}>
      <View style={{flex:1,minWidth:0}}>
       {item.showSource&&!!item.food.source?.trim()&&<Text style={{...textRoles.pageRowSubtitle,color:colors.muted}}>Source: {item.food.source}</Text>}
      </View>
      {item.accessory}
      <NativeActionMenu items={[
       {id:'portion',title:'Edit Portion',onPress:()=>setEditing(item.key)},
       {id:'remove',title:'Remove',image:'trash',destructive:true,onPress:()=>{if(editing===item.key)setEditing(null);item.onRemove();}}
      ]}>
       <View accessible accessibilityRole="button" accessibilityLabel={'More actions for '+item.food.name}
        style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
        <Ellipsis size={21} color={colors.ink}/>
       </View>
      </NativeActionMenu>
     </View>
     {!!row.composition.length&&<Ingredients items={row.composition}/>}
     {!single&&editing===item.key&&<View style={{marginHorizontal:-groupedMenuRow.horizontalInset}}>
      {portionFields(row,1)}
     </View>}
    </View>;
   })}
  </ListGroup>
  {(context||children||singleEditor)&&<View style={{gap:spacing.xs}}>
   <ListGroup style={{backgroundColor:fixedModalCardFill}}>
    {context&&<>
     <DatePickerField value={context.day} onChange={context.onDayChange} groupIndex={0}/>
     <SelectDropdown label="Category" options={categories} value={context.meal}
      onChange={context.onMealChange} groupIndex={1} testID="food-details-meal"/>
    </>}
    {children}
    {singleEditor&&portionFields(single,context||children?2:0)}
   </ListGroup>
   {singleEditor&&<Text style={{...textRoles.pageRowSubtitle,color:colors.muted,paddingHorizontal:spacing.md}}>
    {single.unit==='mL'?'Serving × volume per serving':'Serving × weight per serving'} = total portion.
   </Text>}
  </View>}
  {feedback}
  <FoodNutrientSections nutrients={nutrients}/>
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
