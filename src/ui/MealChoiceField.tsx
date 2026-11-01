import {useRef,useState} from 'react';
import {Platform,Text,View} from 'react-native';
import {Check,ChevronsUpDown} from 'lucide-react-native';
import type {Meal} from '../domain/types';
import {SelectionField} from './SelectionField';
import {NativeValueMenu} from './NativeValueMenu';
import {FloatingModal} from './ModalPresentation';
import {MatteAction} from './MatteAction';
import {colors,radii} from './tokens';

type Choice=Meal|'__all';
type Props={
 label:string;options:readonly Meal[];selected:readonly Meal[];
 multiple:boolean;allowAll?:boolean;visible:boolean;
 onSelect:(value:Choice)=>void;testID?:string;
};
/** Canonical meal chooser for Copy Food/Meal, Move Food/Meal and Copy Day.
 * One SelectionField, one option list, one iOS NativeValueMenu renderer,
 * and one web/Android anchored FloatingModal renderer. Only the caller's
 * options and selection mode differ. All Meals is a source-filter shortcut,
 * never a destination or stored meal category.
 */
export function MealChoiceField({label,options,selected,multiple,
 allowAll=false,visible,onSelect,testID}:Props){
 const anchor=useRef<View>(null);
 const [open,setOpen]=useState(false);
 const allSelected=options.length>0&&options.every(meal=>selected.includes(meal));
 const valueLabel=selected.length===0?'Choose Meals':
  allowAll&&allSelected?'All Meals':selected.length===1?(selected[0]??'Choose Meals'):
  selected.length+' meals';
 const choices:{value:Choice;label:string}[]=[
  ...(allowAll&&options.length>0?[{value:'__all' as const,label:'All Meals'}]:[]),
  ...options.map(value=>({value,label:value}))
 ];
 const chosen:Choice[]=[...selected,...(allowAll&&allSelected?['__all' as const]:[])];
 const pick=(value:Choice)=>{onSelect(value);if(!multiple)setOpen(false);};
 return <>
  <SelectionField label={label} variant="outline" compact testID={testID}>
   {Platform.OS==='ios'?
    <NativeValueMenu<Choice> valueLabel={valueLabel} selected={chosen}
     options={choices} multiple={multiple} onSelect={pick}
     accessibilityName={allowAll?'Select source meals':'Select destination meals'}/>:
    <View ref={anchor} collapsable={false}>
     <MatteAction kind="row" immediate label={'Choose '+label.toLowerCase()}
      accessibilityState={{expanded:open}} onPress={()=>setOpen(true)}
      style={{minWidth:148,height:44,flexDirection:'row',gap:6,
       alignItems:'center',justifyContent:'flex-end'}}>
      <Text numberOfLines={1} style={{maxWidth:115,fontSize:15.5,
       fontWeight:'500',color:colors.ink}}>{valueLabel}</Text>
      <ChevronsUpDown size={17} color={colors.muted}/>
     </MatteAction>
    </View>}
  </SelectionField>
  {Platform.OS!=='ios'&&<FloatingModal visible={visible&&open}
   onClose={()=>setOpen(false)} placement="anchored" anchorRef={anchor}
   estimatedHeight={Math.min(350,65+choices.length*46)}
   scrollContent={choices.length>5} testID="meal-choice-floating-picker">
   <View style={{gap:2}}>
    {choices.map(item=>{
     const isSelected=chosen.includes(item.value);
     return <MatteAction key={item.value} kind="selection" surface="floating"
      feedback="darken" pressMode={multiple?'selection':'tap'}
      label={item.label} accessibilityState={{selected:isSelected}}
      testID={'meal-choice-'+item.value} onPress={()=>pick(item.value)}
      style={{minHeight:46,borderRadius:radii.floatingOption,
       paddingHorizontal:11,flexDirection:'row',alignItems:'center',
       justifyContent:'space-between',gap:8}}>
      <Text style={{fontSize:14.5,color:colors.ink}}>{item.label}</Text>
      {isSelected&&<Check size={18} color={colors.accent}/>}
     </MatteAction>;
    })}
   </View>
  </FloatingModal>}
 </>;
}
