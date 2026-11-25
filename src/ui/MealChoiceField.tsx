import {useRef,useState} from 'react';
import {Platform,Text,View} from 'react-native';
import {Check} from 'lucide-react-native';
import {DisclosureChevron} from './Disclosure';
import type {Meal} from '../domain/types';
import {SelectionField} from './SelectionField';
import {NativeValueMenu} from './NativeValueMenu';
import {FloatingModal} from './ModalPresentation';
import {MatteAction} from './MatteAction';
import {managerMenuRow} from './SharedList';
import {colors,controlSizes,textRoles} from './tokens';
import {GroupedMenu,sharedMenuRowStyle,sharedMenuEstimatedHeight} from './ContextualMenu';

type Props={
 label:string;options:readonly Meal[];selected:readonly Meal[];
 multiple:boolean;visible:boolean;
 onSelect:(value:Meal,nextSelected:boolean)=>void;testID?:string;groupIndex?:number;
};
/** One menu renderer for Copy/Move/Copy Day. Only real meal categories
 * appear as options; Copy Day defaults to all available source categories.
 */
export function MealChoiceField({label,options,selected,multiple,
 visible,onSelect,testID,groupIndex}:Props){
 const anchor=useRef<View>(null);
 const [open,setOpen]=useState(false);
 const [fieldContentWidth,setFieldContentWidth]=useState<number|undefined>();
 const valueLabel=selected.length===0?'Select meals':
  selected.length===1?(selected[0]??'Select meals'):selected.length+' selected';
 const choices=options.map(value=>({value,label:value}));
 const pick=(value:Meal,nextSelected:boolean)=>{
  onSelect(value,multiple?nextSelected:true);
  if(!multiple)setOpen(false);
 };
 return <>
  <SelectionField label={label} variant="outline" testID={testID} groupIndex={groupIndex}>
   {Platform.OS==='ios'?
    <View onLayout={event=>{
     const inner=event.nativeEvent.layout.width;
     if(inner>0)setFieldContentWidth(previous=>previous!==undefined&&Math.abs(previous-inner)<1?previous:inner);
    }}>
     <NativeValueMenu<Meal> valueLabel={valueLabel} groupedValue={groupIndex!==undefined}
      fieldContentWidth={fieldContentWidth}
      selected={selected} options={choices} multiple={multiple} onSelect={pick}
      accessibilityName={label==='Source Meals'?'Select source meals':'Select destination meals'}/>
    </View>:
    <View ref={anchor} collapsable={false}>
     <MatteAction kind="row" immediate label={'Choose '+label.toLowerCase()}
      accessibilityState={{expanded:open}} onPress={()=>setOpen(true)}
      style={{minWidth:148,minHeight:controlSizes.icon,flexDirection:'row',gap:6,
       alignItems:'center',justifyContent:'flex-end'}}>
      <Text numberOfLines={1} style={{maxWidth:115,...textRoles.contextualLabel,
       ...(groupIndex!==undefined?managerMenuRow.value:{}),color:groupIndex!==undefined?colors.muted:colors.ink}}>{valueLabel}</Text>
      <DisclosureChevron expanded={open} size={17} color={groupIndex!==undefined?colors.muted:undefined}/>
     </MatteAction>
    </View>}
   </SelectionField>
  {Platform.OS!=='ios'&&<FloatingModal visible={visible&&open}
   onClose={()=>setOpen(false)} placement="anchored" anchorRef={anchor}
   estimatedHeight={Math.min(320,sharedMenuEstimatedHeight(choices.length,46))}
   scrollContent={choices.length>5} testID="meal-choice-floating-picker">
   <GroupedMenu>
    {choices.map((item,index)=>{
     const isSelected=selected.includes(item.value);
     return <MatteAction grouped key={item.value} kind="selection" surface="floating"
      feedback="darken" pressMode="tap"
      label={item.label} accessibilityState={{selected:isSelected}}
      testID={'meal-choice-'+item.value} onPress={()=>pick(item.value,multiple?!isSelected:true)}
      style={{...sharedMenuRowStyle(index,46),justifyContent:'space-between'}}>
      <Text style={{fontSize:14,color:colors.ink}}>{item.label}</Text>
      {isSelected&&<Check size={16} color={colors.accent}/>}
     </MatteAction>;
    })}
   </GroupedMenu>
  </FloatingModal>}
 </>;
}
