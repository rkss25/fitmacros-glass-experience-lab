import React from 'react';
import {StyleSheet,Text,TextInput,View,type TextInputProps,type ViewStyle} from 'react-native';
import {colors,spacing,flatCardSurface} from './tokens';
import {MatteAction} from './MatteAction';
import {useAppearance} from './appearance';
export function Heading({title,eyebrow,subtitle}:{title:string;eyebrow?:string;subtitle?:string}){
 useAppearance();
 return <View style={{gap:spacing.xs,marginBottom:spacing.lg}}>
  {eyebrow?<Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text>:null}
  <Text style={[styles.title,{color:colors.ink}]}>{title}</Text>
  {subtitle?<Text style={[styles.subtitle,{color:colors.muted}]}>{subtitle}</Text>:null}
 </View>;
}
export function Button({title,onPress,kind='primary',disabled=false,testID}:{title:string;onPress:()=>void;kind?:'primary'|'secondary'|'quiet'|'danger';disabled?:boolean;testID?:string}){
 useAppearance();
 return <MatteAction label={title} testID={testID} onPress={onPress} immediate disabled={disabled}
  kind={kind==='primary'?'accent':kind==='secondary'?'neutral':kind==='danger'?'danger':'row'}
  style={styles.button}>
  <Text style={[styles.buttonText,(kind==='secondary'||kind==='quiet')&&{color:colors.ink},
   kind==='danger'&&{color:colors.danger}]}>{title}</Text>
 </MatteAction>;
}
/**
 * Role-specific text-only actions. These must not acquire a matte pressed
 * surface; preserve the original inline-edit and quiet-navigation hit areas.
 * Solid legacy buttons have a separate, deferred design decision.
 */
export type TextActionRole='inline-edit'|'quiet-navigation';
export function TextAction({role,title,label=title,onPress,testID}:{
 role:TextActionRole;title:string;label?:string;onPress:()=>void;testID?:string;
}){
 useAppearance();
 const inline=role==='inline-edit';
 return <MatteAction kind="row" immediate label={label} onPress={onPress} testID={testID}
  style={inline?styles.inlineTextAction:styles.quietTextAction}>
  <Text style={inline?[styles.inlineTextActionLabel,{color:colors.accent}]:
   [styles.quietTextActionLabel,{color:colors.muted}]}>{title}</Text>
 </MatteAction>;
}
/** Canonical shared typography for field labels and related selection-group headings. */
export function FormGroupLabel({children}:{children:React.ReactNode}){
 useAppearance();
 return <Text style={[styles.fieldLabel,{color:colors.ink}]}>{children}</Text>;
}
export function Field({label,...props}:TextInputProps&{label:string}){
 useAppearance();
 return <View style={{gap:spacing.sm}}>
  <FormGroupLabel>{label}</FormGroupLabel>
  <TextInput {...props} accessibilityLabel={label} placeholderTextColor={colors.quiet}
   style={[styles.field,{backgroundColor:colors.paper,borderColor:colors.line,color:colors.ink},props.style]} selectionColor={colors.accent}/>
 </View>;
}
export function Chip({label,selected,onPress}:{label:string;selected:boolean;onPress:()=>void}){
 useAppearance();
 return <MatteAction label={label} onPress={onPress} immediate kind="chip"
  accessibilityState={{selected}} style={{...styles.chip,borderColor:colors.line}}>
  <Text style={[styles.chipText,{color:colors.ink},selected&&{color:colors.accent,fontWeight:'700'}]}>{label}</Text>
 </MatteAction>;
}
/**
 * Single-select chip row for the Lab's form pages.
 * Keep selection and press behavior inside the existing Chip/MatteAction owner.
 * Text, order, selection state and onChange remain screen-controlled.
 */
export type ChoiceOption<T extends string|number>={value:T;label:string};
export function ChoiceOptions<T extends string|number>({options,selected,onChange,wrap=true}:{
 options:readonly ChoiceOption<T>[];selected:T;onChange:(value:T)=>void;wrap?:boolean;
}){
 return <View style={{flexDirection:'row',flexWrap:wrap?'wrap':undefined,gap:8}}>
  {options.map(option=><Chip key={String(option.value)} label={option.label}
   selected={selected===option.value} onPress={()=>onChange(option.value)}/>)}
 </View>;
}
export function Panel({children,style}:{children:React.ReactNode;style?:ViewStyle}){
 useAppearance();
 return <View style={[styles.panel,{backgroundColor:colors.paper},style]}>{children}</View>;
}
export const styles=StyleSheet.create({
 eyebrow:{fontSize:11,letterSpacing:1.7,color:colors.accent,fontWeight:'700'},
 title:{fontSize:31,letterSpacing:-1.1,color:colors.ink,fontWeight:'700'},
 subtitle:{fontSize:14,lineHeight:21,color:colors.muted,maxWidth:600},
 button:{minHeight:46,paddingHorizontal:spacing.lg,borderRadius:13,alignItems:'center',justifyContent:'center',alignSelf:'stretch'},
 quiet:{backgroundColor:'transparent'},danger:{backgroundColor:'#F9ECEB'},
 buttonText:{fontSize:15,color:'#FFFFFF',fontWeight:'700'},
 inlineTextAction:{minWidth:44,minHeight:44,borderRadius:12,paddingHorizontal:8,
  alignItems:'center',justifyContent:'center'},
 quietTextAction:{padding:10},
 inlineTextActionLabel:{fontSize:14,fontWeight:'500'},
 quietTextActionLabel:{fontWeight:'600'},
 field:{minHeight:49,borderWidth:1,borderColor:colors.line,borderRadius:12,
   backgroundColor:colors.paper,fontSize:16,paddingHorizontal:spacing.md,color:colors.ink},
 fieldLabel:{fontSize:13,fontWeight:'600',color:colors.ink},
 chip:{borderWidth:1,borderColor:colors.line,backgroundColor:colors.paper,
  borderRadius:25,paddingHorizontal:14,paddingVertical:10,minHeight:41,justifyContent:'center'},
 chipText:{fontSize:13,color:colors.muted},
 panel:{...flatCardSurface,padding:spacing.lg},
});
