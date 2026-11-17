import React from 'react';
import {TextInput,View} from 'react-native';
import {Search,X} from 'lucide-react-native';
import {FlatIconAction} from './FlatIconAction';
import {colors,controlSizes,searchFieldFill,radii} from './tokens';

/** Canonical field for local catalog and personal Library queries.
 * Search matching and filtering stay with each screen's existing data owner.
 * The Quick Add conversational dock has a different semantic role.
 */
export function SearchField({value,onChangeText,placeholder,label='Search',testID}:{
 value:string;onChangeText:(value:string)=>void;placeholder:string;label?:string;testID?:string;
}){
 return <View style={{backgroundColor:searchFieldFill,borderRadius:controlSizes.field/2,
  paddingHorizontal:12,minHeight:controlSizes.field,flexDirection:'row',alignItems:'center',gap:9}}>
  <Search size={20} color={colors.muted}/>
  <TextInput accessibilityLabel={label} testID={testID} value={value}
   onChangeText={onChangeText} placeholder={placeholder}
   placeholderTextColor={colors.muted} autoCapitalize="none" returnKeyType="search"
   style={{minHeight:52,flex:1,minWidth:0,color:colors.ink,fontSize:16}}/>
  {value.length>0?<FlatIconAction label="Clear search" onPress={()=>onChangeText('')}
   style={{width:44,height:44,alignItems:'center',justifyContent:'center',borderRadius:radii.button}}>
   <X color={colors.muted} size={19}/>
  </FlatIconAction>:null}
 </View>;
}
