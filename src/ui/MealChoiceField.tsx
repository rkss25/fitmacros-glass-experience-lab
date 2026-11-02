import {useRef,useState} from 'react';
import {Platform,Text,View} from 'react-native';
import {Check,ChevronsUpDown} from 'lucide-react-native';
import type {Meal} from '../domain/types';
import {SelectionField} from './SelectionField';
import {NativeValueMenu} from './NativeValueMenu';
import {FloatingModal} from './ModalPresentation';
import {MatteAction} from './MatteAction';
import {colors,radii} from './tokens';

type Props={
 label:string;options:readonly Meal[];selected:readonly Meal[];
 multiple:boolean;visible:boolean;
 onSelect:(value:Meal,nextSelected:boolean)=>void;testID?:string;
};
/** One menu renderer for Copy/Move/Copy Day. Only real meal categories
 * appear as options; Copy Day defaults to all available source categories.
 */
export function MealChoiceField({label,options,selected,multiple,
 visible,onSelect,testID}:Props){
 const anchor=useRef<View>(null);
 const [open,setOpen]=useState(false);
 const valueLabel=selected.length===0?'Select meals':
  selected.length===1?(selected[0]??'Select meals'):selected.length+' selected';
 const choices=options.map(value=>({value,label:value}));
 const pick=(value:Meal,nextSelected:boolean)=>{
  onSelect(value,multiple?nextSelected:true);
  if(!multiple)setOpen(false);
 };
 return <>
  <SelectionField label={label} variant="outline" compact testID={testID}>
   {Platform.OS==='ios'?
    <NativeValueMenu<Meal> valueLabel={valueLabel} selected={selected}
     options={choices} multiple={multiple} onSelect={pick}
     accessibilityName={label==='Source Meals'?'Select source meals':'Select destination meals'}/>:
    <View ref={anchor} collapsable={false}>
     <MatteAction kind="row" immediate label={'Choose '+label.toLowerCase()}
      accessibilityState={{expanded:open}} onPress={()=>setOpen(true)}
      style={{minWidth:148,height:44,flexDirection:'row',gap:6,
       alignItems:'center',justifyContent:'flex-end'}}>
      <Text numberOfLines={1} style={{maxWidth:115,fontSize:14,
       fontWeight:'500',color:colors.ink}}>{valueLabel}</Text>
      <ChevronsUpDown size={16} color={colors.muted}/>
     </MatteAction>
    </View>}
  </SelectionField>
  {Platform.OS!=='ios'&&<FloatingModal visible={visible&&open}
   onClose={()=>setOpen(false)} placement="anchored" anchorRef={anchor}
   estimatedHeight={Math.min(320,24+choices.length*46)}
   scrollContent={choices.length>5} testID="meal-choice-floating-picker">
   <View style={{gap:2}}>
    {choices.map(item=>{
     const isSelected=selected.includes(item.value);
     return <MatteAction key={item.value} kind="selection" surface="floating"
      feedback="darken" pressMode={multiple?'selection':'tap'}
      label={item.label} accessibilityState={{selected:isSelected}}
      testID={'meal-choice-'+item.value} onPress={()=>pick(item.value,multiple?!isSelected:true)}
      style={{minHeight:46,borderRadius:radii.floatingOption,
       paddingHorizontal:11,flexDirection:'row',alignItems:'center',
       justifyContent:'space-between',gap:8}}>
      <Text style={{fontSize:14,color:colors.ink}}>{item.label}</Text>
      {isSelected&&<Check size={16} color={colors.accent}/>}
     </MatteAction>;
    })}
   </View>
  </FloatingModal>}
 </>;
}
