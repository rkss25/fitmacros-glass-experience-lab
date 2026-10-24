import React from 'react';
import {Pressable,StyleSheet,Text,TextInput,View,type TextInputProps,type ViewStyle} from 'react-native';
import {colors,spacing,flatCardSurface} from './tokens';
import {pressFeedback} from './interactionMotion';
export function Heading({title,eyebrow,subtitle}:{title:string;eyebrow?:string;subtitle?:string}){
 return <View style={{gap:spacing.xs,marginBottom:spacing.lg}}>
  {eyebrow?<Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text>:null}
  <Text style={[styles.title,{color:colors.ink}]}>{title}</Text>
  {subtitle?<Text style={[styles.subtitle,{color:colors.muted}]}>{subtitle}</Text>:null}
 </View>;
}
export function Button({title,onPress,kind='primary',disabled=false,testID}:{title:string;onPress:()=>void;kind?:'primary'|'secondary'|'quiet'|'danger';disabled?:boolean;testID?:string}){
 return <Pressable accessibilityRole="button" accessibilityLabel={title} testID={testID} disabled={disabled}
  onPress={onPress} style={({pressed})=>[styles.button,kind==='primary'?{backgroundColor:colors.forest}:kind==='secondary'?{backgroundColor:colors.forestLight}:kind==='danger'?styles.danger:styles.quiet,pressFeedback(pressed,'control'),disabled&&{opacity:.45}]}>
  <Text style={[styles.buttonText,(kind==='secondary'||kind==='quiet')&&{color:colors.ink},kind==='danger'&&{color:colors.danger}]}>{title}</Text>
 </Pressable>;
}
export function Field({label,...props}:TextInputProps&{label:string}){
 return <View style={{gap:spacing.sm}}>
  <Text style={[styles.fieldLabel,{color:colors.ink}]}>{label}</Text>
  <TextInput {...props} accessibilityLabel={label} placeholderTextColor={colors.quiet}
   style={[styles.field,{backgroundColor:colors.paper,borderColor:colors.line,color:colors.ink},props.style]} selectionColor={colors.forest}/>
 </View>;
}
export function Chip({label,selected,onPress}:{label:string;selected:boolean;onPress:()=>void}){
 return <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{selected}}
  style={({pressed})=>[styles.chip,{backgroundColor:colors.paper,borderColor:colors.line},selected&&{backgroundColor:colors.forestLight,borderColor:colors.forest},pressFeedback(pressed,'selection')]}>
  <Text style={[styles.chipText,{color:colors.ink},selected&&{color:colors.forestDeep,fontWeight:'700'}]}>{label}</Text></Pressable>;
}
export function Panel({children,style}:{children:React.ReactNode;style?:ViewStyle}){
 return <View style={[styles.panel,{backgroundColor:colors.paper},style]}>{children}</View>;
}
export const styles=StyleSheet.create({
 eyebrow:{fontSize:11,letterSpacing:1.7,color:colors.forest,fontWeight:'700'},
 title:{fontSize:31,letterSpacing:-1.1,color:colors.ink,fontWeight:'700'},
 subtitle:{fontSize:14,lineHeight:21,color:colors.muted,maxWidth:600},
 button:{minHeight:46,paddingHorizontal:spacing.lg,borderRadius:13,alignItems:'center',justifyContent:'center',alignSelf:'stretch'},
 primary:{backgroundColor:colors.forest},secondary:{backgroundColor:colors.forestLight},
 quiet:{backgroundColor:'transparent'},danger:{backgroundColor:'#F9ECEB'},
 buttonText:{fontSize:15,color:'#FFFFFF',fontWeight:'700'},
 field:{minHeight:49,borderWidth:1,borderColor:colors.line,borderRadius:12,
   backgroundColor:colors.paper,fontSize:16,paddingHorizontal:spacing.md,color:colors.ink},
 fieldLabel:{fontSize:13,fontWeight:'600',color:colors.ink},
 chip:{borderWidth:1,borderColor:colors.line,backgroundColor:colors.paper,
  borderRadius:25,paddingHorizontal:14,paddingVertical:10,minHeight:41,justifyContent:'center'},
 chipActive:{backgroundColor:colors.forestLight,borderColor:colors.forestLight},
 chipText:{fontSize:13,color:colors.muted},
 panel:{...flatCardSurface,padding:spacing.lg},
});
