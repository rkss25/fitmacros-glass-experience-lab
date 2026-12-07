import React,{forwardRef} from 'react';
import {TextInput,type TextInputProps} from 'react-native';
import {colors} from './tokens';
import {quickSearchEditorMetrics} from './taskDockGeometry';

/** The native search text renderer used by both compact glass search roles.
 * On iOS multiline selects UITextView rather than UITextField. Its baseline,
 * placeholder layout and typography must stay identical across both screens.
 * Consumers own query behavior, height, side insets and scrolling policy.
 */
export const GlassSearchInput=forwardRef<TextInput,TextInputProps>(function GlassSearchInput({style,...props},ref){
 return <TextInput {...props} ref={ref} multiline submitBehavior="blurAndSubmit"
  autoCapitalize="none" returnKeyType="search" textAlignVertical="top"
  placeholderTextColor={colors.muted}
  style={[{width:'100%',minWidth:0,color:colors.ink,fontSize:quickSearchEditorMetrics.fontSize,
   lineHeight:quickSearchEditorMetrics.lineHeight,paddingVertical:0},style]}/>;
});
