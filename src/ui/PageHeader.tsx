import React from 'react';
import {Text,View} from 'react-native';
import {ArrowLeft,Plus} from 'lucide-react-native';
import {GlassControl} from './GlassSurface';
import {MatteAction} from './MatteAction';
import {colors,spacing} from './tokens';
import {HeaderActionGlyph} from './HeaderActionGlyph';
import {HEADER_ACTION_SIZE} from './headerMaterialMath';

/** Secondary-page title chrome; sticky placement and graduated blur owned by Shell. */
export function PageHeader({title,onBack,progress=0,action,backPreviewLabel}:{
 title:string;onBack:()=>void;progress?:number;backPreviewLabel?:string;
 action?:{label:string;onPress:()=>void;testID?:string;icon?:'plus'};
}){
 const p=Math.max(0,Math.min(1,progress));
 return <View testID="secondary-page-header"
  style={{height:62,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
  <GlassControl label="Back to previous screen" holdLabel={backPreviewLabel} onPress={onBack} style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
   <HeaderActionGlyph Icon={ArrowLeft}/>
  </GlassControl>
  <View pointerEvents="none" style={{position:'absolute',left:57,right:57,
   top:0,bottom:0,justifyContent:'center',alignItems:'center'}}>
   <Text accessibilityRole="header" numberOfLines={1} style={{
    fontSize:23-5*p,fontWeight:'600',color:colors.ink,textAlign:'center',
    transform:[{translateY:-5*p}]}}>{title}</Text>
  </View>
  {action?.icon==='plus'?<GlassControl label={action.label} testID={action.testID}
   onPress={action.onPress} holdPreview={false} style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
   <HeaderActionGlyph Icon={Plus}/>
  </GlassControl>:action?<MatteAction kind="text" testID={action.testID}
   immediate label={action.label} onPress={action.onPress}
   style={{minWidth:44,minHeight:44,paddingHorizontal:spacing.xs,
    alignItems:'center',justifyContent:'center'}}>
   <Text style={{fontSize:14,fontWeight:'600',color:colors.accent}}>{action.label}</Text>
  </MatteAction>:<View style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}/>}
 </View>;
}
