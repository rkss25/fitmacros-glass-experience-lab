import React from 'react';
import {Platform,Text,View} from 'react-native';
import {ArrowDownUp,ArrowLeft,Plus} from 'lucide-react-native';
import {NativeAdaptiveHeader} from './NativeAdaptiveHeader';
import {GlassControl} from './GlassSurface';
import {MatteAction} from './MatteAction';
import {colors,spacing} from './tokens';
import {HeaderActionGlyph,ConfirmActionGlyph} from './HeaderActionGlyph';
import {HEADER_ACTION_SIZE,MAIN_SCREEN_HEADER_HEIGHT,SECONDARY_SCREEN_HEADER_HEIGHT} from './headerMaterialMath';

/** Secondary-page title chrome; sticky placement and graduated blur owned by Shell. */
export function PageHeader({title,onBack,progress=0,action,actionGroup,backPreviewLabel,mainShellChrome=false}:{
 title:string;onBack:()=>void;progress?:number;backPreviewLabel?:string;
 /** Full-screen Plus is one of the four main experiences and must use the
  * same 74pt header row and native optical alignment as Logs/Insights.
  * Other secondary detail pages keep their established compact header.
  */
 mainShellChrome?:boolean;
 action?:{label:string;onPress:()=>void;testID?:string;icon?:'plus'|'check';disabled?:boolean};
 actionGroup?:{sortOptions:{label:string;onPress:()=>void}[];onCreate:()=>void};
}){
 const p=Math.max(0,Math.min(1,progress));
 return <View testID="secondary-page-header"
  style={{height:mainShellChrome?MAIN_SCREEN_HEADER_HEIGHT:SECONDARY_SCREEN_HEADER_HEIGHT,
   flexDirection:'row',alignItems:'center',justifyContent:'space-between',
   transform:mainShellChrome&&Platform.OS==='ios'?[{translateY:-6}]:undefined}}>
  <GlassControl label="Back to previous screen" holdLabel={backPreviewLabel} onPress={onBack} style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
   <HeaderActionGlyph Icon={ArrowLeft}/>
  </GlassControl>
  <View pointerEvents="none" style={{position:'absolute',left:57,right:57,
   top:0,bottom:0,justifyContent:'center',alignItems:'center'}}>
   <Text accessibilityRole="header" numberOfLines={1} style={{
    fontSize:23-5*p,fontWeight:'600',color:colors.ink,textAlign:'center',
    transform:[{translateY:-5*p}]}}>{title}</Text>
  </View>
  {actionGroup?(Platform.OS==='ios'?<NativeAdaptiveHeader fixedHostWidth={false}
   items={[{id:'sort',label:'Sort library items',Icon:ArrowDownUp,menuItems:actionGroup.sortOptions},
    {id:'plus',label:'Create library item',Icon:Plus}]} menuItems={[]}
   onAction={id=>{if(id==='plus')actionGroup.onCreate();}}/>:
   <View style={{flexDirection:'row',alignItems:'center',gap:4}}>
    <GlassControl label="Sort library items" onPress={actionGroup.sortOptions[0]?.onPress??(()=>{})}
     style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}><HeaderActionGlyph Icon={ArrowDownUp}/></GlassControl>
    <GlassControl label="Create library item" onPress={actionGroup.onCreate}
     style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}><HeaderActionGlyph Icon={Plus}/></GlassControl>
   </View>):action?.icon==='plus'?<GlassControl label={action.label} testID={action.testID}
   onPress={action.onPress} holdPreview={false} style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
   <HeaderActionGlyph Icon={Plus}/>
  </GlassControl>:action?.icon==='check'?<GlassControl variant="solidAccent" label={action.label} testID={action.testID}
   onPress={action.onPress} disabled={action.disabled} holdPreview={false} style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}>
   <ConfirmActionGlyph/>
  </GlassControl>:action?<MatteAction kind="text" testID={action.testID}
   immediate label={action.label} onPress={action.onPress}
   style={{minWidth:44,minHeight:44,paddingHorizontal:spacing.xs,
    alignItems:'center',justifyContent:'center'}}>
   <Text style={{fontSize:14,fontWeight:'600',color:colors.accent}}>{action.label}</Text>
  </MatteAction>:<View style={{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE}}/>}
 </View>;
}
