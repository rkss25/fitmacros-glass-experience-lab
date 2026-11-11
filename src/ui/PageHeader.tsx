import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {ArrowLeft,Plus} from 'lucide-react-native';
import {GlassControl} from './GlassSurface';
import {SystemGlassAction} from './SystemGlassAction';
import {colors,spacing} from './tokens';
import {pressFeedback} from './interactionMotion';

/** Secondary-page title chrome; sticky placement and graduated blur owned by Shell. */
export function PageHeader({title,onBack,progress=0,action,backPreviewLabel}:{
 title:string;onBack:()=>void;progress?:number;backPreviewLabel?:string;
 action?:{label:string;onPress:()=>void;testID?:string;icon?:'plus'};
}){
 const p=Math.max(0,Math.min(1,progress));
 return <View testID="secondary-page-header"
  style={{height:62,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
  <GlassControl label="Back to previous screen" holdLabel={backPreviewLabel} onPress={onBack} style={{width:44,height:44}}>
   <ArrowLeft size={22} color={colors.ink}/>
  </GlassControl>
  <View pointerEvents="none" style={{position:'absolute',left:57,right:57,
   top:0,bottom:0,justifyContent:'center',alignItems:'center'}}>
   <Text accessibilityRole="header" numberOfLines={1} style={{
    fontSize:23-5*p,fontWeight:'600',color:colors.ink,textAlign:'center',
    transform:[{translateY:-5*p}]}}>{title}</Text>
  </View>
  {action?.icon==='plus'?<SystemGlassAction label={action.label} testID={action.testID}
   onPress={action.onPress} size={44}>
   <Plus size={23} color={colors.ink}/>
  </SystemGlassAction>:action?<Pressable testID={action.testID} accessibilityRole="button" accessibilityLabel={action.label}
   onPress={action.onPress} style={({pressed})=>[{minWidth:44,minHeight:44,
    paddingHorizontal:spacing.xs,alignItems:'center',justifyContent:'center'},
    pressFeedback(pressed,'control')]}>
   <Text style={{fontSize:14,fontWeight:'600',color:colors.accent}}>{action.label}</Text>
  </Pressable>:<View style={{width:44,height:44}}/>}
 </View>;
}
