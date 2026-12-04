import React,{useState} from 'react';
import {Text,View} from 'react-native';
import {ChevronDown,ChevronRight} from 'lucide-react-native';
import {makeNutrients} from '../domain/logic';
import {foodNutrientGroups} from '../domain/nutrientGroups';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {scaleComposition} from '../domain/personalLibrary';
import {foodMeasureUnit,measuredToGrams,portionMass,type PortionDraft} from '../domain/servingAmount';
import {nutrientKeys,type Food,type FoodCompositionItem,type Meal,type Nutrients} from '../domain/types';
import {FoodEntryContent} from './FoodEntryContent';
import {DatePickerField,SelectDropdown} from './FormDropdowns';
import {ListGroup,ListRow,ListValueRow,ManagerSectionHeading,managerListRowStyle,managerMenuRow} from './SharedList';
import {PortionFields} from './PortionFields';
import {MetricGlyph} from './MetricGlyph';
import {MatteAction} from './MatteAction';
import {displayNumber,metricUnit} from './metricMath';
import {colors,fixedModalCardFill,groupedMenuRow,spacing,sectionStackGap,textRoles} from './tokens';

const categories:{value:Meal;label:string}[]=['Breakfast','Lunch','Dinner','Snack'].map(value=>({value:value as Meal,label:value}));
const unknownNutrients=Object.fromEntries(nutrientKeys.map(key=>[key,null])) as Nutrients;
const displayUnit=(unit:string)=>unit==='mL'?'ml':unit;
const valueText=(amount:number|null|undefined,unit:string)=>amount==null||!Number.isFinite(amount)?'—':displayNumber(amount)+' '+displayUnit(unit);
type Context={day:string;meal:Meal;onDayChange:(day:string)=>void;onMealChange:(meal:Meal)=>void};

export function Ingredients({items}:{items:FoodCompositionItem[]}){
 const [expanded,setExpanded]=useState<Record<string,boolean>>({});
 const [showAll,setShowAll]=useState(false);
 if(!items.length)return null;
 return <View>
  <ManagerSectionHeading label="Ingredients"/>
  <ListGroup style={{backgroundColor:fixedModalCardFill}}>
   {(showAll?items:items.slice(0,3)).map((item,index)=>{
    const key=item.id+'-'+index;
    const open=!!expanded[key],hasChildren=!!item.items?.length;
    return <React.Fragment key={key}>
     {hasChildren?<ListRow manager index={index} label={item.name}
      onPress={()=>setExpanded(old=>({...old,[key]:!open}))}
      trailing={<View style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
       <Text style={{...managerMenuRow.value,color:colors.muted}}>{valueText(item.grams,'g')}</Text>
       {open?<ChevronDown color={colors.muted} size={17}/>:<ChevronRight color={colors.muted} size={17}/>}
      </View>}/>:<ListValueRow manager index={index} label={item.name} value={valueText(item.grams,'g')}/>}
     {open&&item.items?.map((child,i)=><ListValueRow manager key={child.id+'-'+i} index={1}
      leading={<View style={{width:spacing.md}}/>} label={child.name} value={valueText(child.grams,'g')}/>)}
    </React.Fragment>;
   })}
   {items.length>3&&<MatteAction grouped kind="row" immediate label={showAll?'Show Less':'Show All'}
    onPress={()=>setShowAll(old=>!old)} style={{...managerListRowStyle(1),justifyContent:'center'}}>
    <Text style={{color:colors.accent,fontSize:14}}>{showAll?'Show Less':'Show All'}</Text>
   </MatteAction>}
  </ListGroup>
 </View>;
}
/** Canonical confirmation/edit body. Route and modal owners retain their
 * individual lifecycle, save gates and navigation. Composition is read-only. */
export function FoodDetailsContent({food,portion,reference,onPortionChange,context,accessory,showSource=false,summaryTestID,amountTestID}:{
 food:Food;portion:PortionDraft;reference:number;onPortionChange:(portion:PortionDraft)=>void;
 context?:Context;accessory?:React.ReactNode;showSource?:boolean;summaryTestID?:string;amountTestID?:string;
}){
 const unit=foodMeasureUnit(food);
 const mass=portionMass(portion,unit,food.gramsPerMl);
 const valid=Number.isFinite(mass)&&mass>0&&mass<=5000;
 const nutrients=valid?makeNutrients(food,mass):unknownNutrients;
 const referenceMass=measuredToGrams(reference,unit,food.gramsPerMl);
 const composition=valid&&food.composition?.length&&Number.isFinite(referenceMass)&&referenceMass>0?
  scaleComposition(food.composition,mass/referenceMass):[];
 const hasSource=showSource&&!!food.source?.trim();
 const hasMetadata=!!accessory||hasSource;
 const summary=<View testID={summaryTestID} style={hasMetadata?undefined:managerListRowStyle(0)}>
  <View style={hasMetadata?{minWidth:0}:{flex:1,minWidth:0}}>
   <FoodEntryContent name={food.name} grams={valid?mass:NaN}
    measureUnit={unit} gramsPerMl={food.gramsPerMl} nutrients={nutrients}/>
  </View>
 </View>;
 return <View style={{gap:sectionStackGap}}>
  <ListGroup style={{backgroundColor:fixedModalCardFill}}>
   {hasMetadata?<View style={{paddingHorizontal:groupedMenuRow.horizontalInset,paddingTop:spacing.md,gap:spacing.xs}}>
    {summary}
    <View style={{minHeight:44,flexDirection:'row',alignItems:'center',gap:managerMenuRow.contentGap}}>
     <View style={{flex:1,minWidth:0}}>
      {hasSource&&<Text style={{...textRoles.pageRowSubtitle,color:colors.muted}}>Source: {food.source}</Text>}
     </View>
     {accessory}
    </View>
   </View>:summary}
  </ListGroup>
  <View style={{gap:spacing.xs}}>
  <ListGroup style={{backgroundColor:fixedModalCardFill}}>
   {context&&<>
    <DatePickerField value={context.day} onChange={context.onDayChange} groupIndex={0}/>
    <SelectDropdown label="Category" options={categories} value={context.meal}
     onChange={context.onMealChange} groupIndex={1} testID="food-details-meal"/>
   </>}
   <PortionFields index={context?2:0} portion={portion} onChange={onPortionChange}
    unit={unit} gramsPerMl={food.gramsPerMl} amountTestID={amountTestID}/>
  </ListGroup>
   <Text style={{...textRoles.pageRowSubtitle,color:colors.muted,paddingHorizontal:spacing.md}}>
    {unit==='mL'?'Serving × volume per serving':'Serving × weight per serving'} = total portion.
   </Text>
  </View>
  <Ingredients items={composition}/>
  <FoodNutrientSections nutrients={nutrients}/>
 </View>;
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
