import React,{useState} from 'react';
import {Platform,Share,Text,View} from 'react-native';
import {nutrientKeys,type NutrientKey,type Nutrients} from '../domain/types';
import {nutrientDisplayLabel} from '../domain/nutrientLabels';
import {displayNumber,metricUnit} from './metricMath';
import {FixedModal} from './ModalPresentation';
import {SelectDropdown} from './FormDropdowns';
import {MatteAction} from './MatteAction';
import {DisclosureChevron,CollapsibleContent} from './Disclosure';
import {colors,fixedModalCardSurface,spacing,typography} from './tokens';

const groups:[string,number,number][]=[
 ['Core Nutrition',0,4],['Carbohydrates',4,9],['Fats',9,14],
 ['Other Nutrients',14,17],['Vitamins',17,28],['Minerals',28,37]
];
export const nutrientLabel=(key:NutrientKey)=>nutrientDisplayLabel(key,'full');
export const dailyValues:Partial<Record<NutrientKey,number>>={
 calories:2000,protein:50,carbohydrates:275,total_fat:78,fiber:28,added_sugars:50,
 saturated_fat:20,cholesterol:300,sodium:2300,potassium:4700,calcium:1300,iron:18,
 vitamin_a:900,vitamin_c:90,vitamin_d:20,vitamin_e:15,vitamin_k:120,
 vitamin_b1:1.2,vitamin_b2:1.3,vitamin_b3:16,vitamin_b6:1.7,vitamin_b9:400,
 vitamin_b12:2.4,magnesium:420,zinc:11,phosphorus:1250,selenium:55,copper:.9,
};
function calorieContribution(key:NutrientKey,quantity:number):number|null{
 if(key==='calories')return quantity;
 if(key==='protein')return quantity*4;
 if(key==='carbohydrates')return quantity*4;
 if(key==='total_fat')return quantity*9;
 if(key==='alcohol')return quantity*7;
 return null;
}
export type PercentMode='dv'|'consumed'|'goal';
const MODE_OPTIONS:{value:PercentMode;label:string}[]=[
 {value:'dv',label:'% Daily Value'},{value:'consumed',label:'% Calories Consumed'},
 {value:'goal',label:'% Calorie Goal'}
];
function nutrientPercent(key:NutrientKey,value:number|null,mode:PercentMode|undefined,
 calories:number|null,calorieGoal:number|null|undefined):number|null{
 if(!mode||value===null)return null;
 if(mode==='dv'){
  const ref=dailyValues[key];
  return ref?100*value/ref:null;
 }
 const contribution=calorieContribution(key,value);
 const denominator=mode==='consumed'?calories:calorieGoal;
 return contribution!==null&&denominator!=null&&denominator>0?contribution/denominator*100:null;
}
const explanation=(mode?:PercentMode)=>mode==='dv'?
 'Daily Values use standard adult reference amounts, not your personal goals.':
 mode==='consumed'?'Only nutrients with a meaningful calorie conversion show an energy percentage.':
 mode==='goal'?'Energy percentage uses the selected day’s calorie goal.':'';
const NOTE='fitmacros tracks 37 nutrients. Some values may be unavailable depending on the data source. A dash (—) means a value wasn’t reported or doesn’t apply; it doesn’t mean zero.';

export function NutrientCategoryCards({nutrients,percentMode,calorieGoal}:{
 nutrients:Nutrients;percentMode?:PercentMode;calorieGoal?:number|null;
}){
 const [expanded,setExpanded]=useState<Record<string,boolean>>(()=>
  Object.fromEntries(groups.map(([title])=>[title,true])));
 return <View style={{gap:spacing.sm}}>
  {groups.map(([title,first,last])=>{
   const open=expanded[title]!==false;
   const keys=nutrientKeys.slice(first,last);
   const reported=keys.filter(key=>nutrients[key]!=null);
   const preview=reported.map(key=>nutrientLabel(key)).join(', ');
   return <View key={title} style={{...fixedModalCardSurface,borderRadius:18,overflow:'hidden'}}>
    <MatteAction kind="row" surface="modal-card" immediate testID={'nutrient-section-'+title.replace(/\s/g,'-')}
     label={(open?'Collapse ':'Expand ')+title+', '+reported.length+' reported'}
     accessibilityState={{expanded:open}} onPress={()=>setExpanded(old=>({...old,[title]:!open}))}
     style={{minHeight:54,flexDirection:'row',justifyContent:'space-between',
      alignItems:'center',paddingHorizontal:spacing.md,gap:spacing.sm}}>
     <View style={{flex:1,gap:3}}>
      <Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>{title}</Text>
      <Text style={{fontSize:typography.micro,color:colors.muted}}>{reported.length} of {keys.length} reported</Text>
     </View>
     <DisclosureChevron expanded={open}/>
    </MatteAction>
    {!open&&<Text testID={'nutrient-preview-'+title.replace(/\s/g,'-')}
     numberOfLines={1} ellipsizeMode="tail"
     style={{paddingHorizontal:spacing.md,paddingBottom:11,color:colors.muted,fontSize:typography.caption}}>
     {preview||'No reported nutrient values'}
    </Text>}
    <CollapsibleContent expanded={open}>
     <View style={{paddingHorizontal:spacing.md,paddingBottom:spacing.xs}}>
      {keys.map(key=>{
       const amount=nutrients[key];
       const percent=nutrientPercent(key,amount,percentMode,nutrients.calories,calorieGoal);
       return <View key={key} style={{minHeight:41,paddingVertical:spacing.sm,flexDirection:'row',
        alignItems:'center',gap:spacing.sm,borderTopWidth:1,borderTopColor:colors.line}}>
        <Text style={{fontSize:typography.secondary,color:colors.muted,flex:1}}>{nutrientLabel(key)}</Text>
        <Text style={{fontSize:typography.secondary,fontWeight:'600',color:colors.ink,fontVariant:['tabular-nums']}}>
         {amount===null?'—':displayNumber(amount)+' '+metricUnit(key)}
        </Text>
        {percentMode&&<Text style={{fontSize:typography.caption,color:colors.accent,
         textAlign:'right',minWidth:54,fontVariant:['tabular-nums']}}>
         {percent===null?'—':displayNumber(percent)+'%'}
        </Text>}
       </View>;
      })}
     </View>
    </CollapsibleContent>
   </View>;
  })}
 </View>;
}
export function NutritionFacts({nutrients,source,percentMode,calorieGoal,showExplanation=true}:{
 nutrients:Nutrients;source:string;percentMode?:PercentMode;calorieGoal?:number|null;
 showExplanation?:boolean;
}){
 return <View style={{gap:spacing.md}}>
  <NutrientCategoryCards nutrients={nutrients} percentMode={percentMode} calorieGoal={calorieGoal}/>
  {showExplanation&&<Text style={{fontSize:typography.caption,color:colors.muted,lineHeight:19,marginBottom:spacing.xs}}>
   {NOTE} {explanation(percentMode)} Source: {source}.
  </Text>}
 </View>;
}
export function NutrientTotalsSheet({visible,onClose,nutrients,day,calorieGoal,incomplete}:{
 visible:boolean;onClose:()=>void;nutrients:Nutrients;day:string;calorieGoal:number;incomplete:boolean;
}){
 const [mode,setMode]=useState<PercentMode>('dv');
 const source='Selected day’s logged food snapshots';
 const share=async()=>{
  const label=new Date(day+'T12:00:00Z').toLocaleDateString(undefined,{
   weekday:'long',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
  const lines=['fitmacros Nutrient Totals — '+label,
   'Calories: '+displayNumber(nutrients.calories)+' kcal',
   ...nutrientKeys.filter(key=>key!=='calories').map(key=>nutrientLabel(key)+': '+
    (nutrients[key]===null?'—':displayNumber(nutrients[key])+' '+metricUnit(key))),
   NOTE,source];
  const message=lines.join('\n');
  try{
   if(Platform.OS!=='web'){await Share.share({message});return;}
   if(typeof navigator!=='undefined'&&navigator.share){await navigator.share({title:'fitmacros Nutrient Totals',text:message});return;}
   if(typeof navigator!=='undefined'&&navigator.clipboard){await navigator.clipboard.writeText(message);return;}
   // Graceful browser fallback for browsers without Web Share or clipboard.
   if(typeof window!=='undefined'&&typeof window.prompt==='function')window.prompt('Copy Nutrient Totals',message);
  }catch{
   if(Platform.OS==='web'&&typeof window!=='undefined'&&typeof window.prompt==='function')
    window.prompt('Copy Nutrient Totals',message);
  }
 };
 return <FixedModal visible={visible} title="Nutrient Totals" onClose={onClose}
  rightAction="share" onShare={()=>{void share();}} testID="nutrient-totals-fixed-modal">
  <View style={{gap:spacing.base,paddingTop:spacing.xs}}>
   <Text style={{fontSize:typography.secondary,color:colors.muted}}>{new Date(day+'T12:00:00Z')
    .toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric',
     year:'numeric',timeZone:'UTC'})}</Text>
   <View style={{...fixedModalCardSurface,padding:spacing.base,flexDirection:'row',
    alignItems:'center',justifyContent:'space-between'}}>
    <Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>Calories</Text>
    <Text style={{fontSize:typography.sectionLarge,fontWeight:'700',color:colors.ink}}>
     {displayNumber(nutrients.calories)} kcal
    </Text>
   </View>
   <SelectDropdown value={mode} options={MODE_OPTIONS} onChange={setMode}
    label="Percentage reference" testID="nutrient-percentage-mode"/>
   <NutrientCategoryCards nutrients={nutrients} percentMode={mode} calorieGoal={calorieGoal}/>
   <Text style={{fontSize:typography.caption,color:colors.muted,lineHeight:19,marginBottom:6}}>
    {NOTE} {explanation(mode)} Source: {source}.{incomplete?' Some logged foods have unreported nutrients.':''}
   </Text>
  </View>
 </FixedModal>;
}
