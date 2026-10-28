import React from 'react';
import {Text,View} from 'react-native';
import {ChevronRight} from 'lucide-react-native';
import {Shell,useMoreNavigation} from './Shell';
import {useAppearance} from './appearance';
import {PageHeader} from './PageHeader';
import {MatteAction} from './MatteAction';
import {colors,flatCardSurface,spacing,radii,typography} from './tokens';

export function SettingsPage({route,title,children,action}:{
 route:string;title:string;children:React.ReactNode;action?:{label:string;onPress:()=>void};
}){
 useAppearance();
 const {returnToMore}=useMoreNavigation();
 return <Shell active={route} stickyHeader={progress=><PageHeader title={title}
  progress={progress} onBack={returnToMore} backPreviewLabel="More" action={action}/>}>
  <View style={{gap:spacing.lg,paddingBottom:spacing.xl}}>{children}</View>
 </Shell>;
}
export function SettingsCard({title,children}:{
 title?:string;children:React.ReactNode;
}){
 useAppearance();
 return <View style={{...flatCardSurface,padding:spacing.cardInset,borderRadius:radii.panel,gap:spacing.md}}>
  {title&&<Text style={{fontSize:typography.body,fontWeight:'600',color:colors.ink}}>{title}</Text>}
  {children}
 </View>;
}
export function HelperText({children,error=false}:{children:React.ReactNode;error?:boolean}){
 useAppearance();
 return <Text style={{fontSize:typography.secondary,lineHeight:typography.secondaryLine,color:error?colors.danger:colors.muted}}>{children}</Text>;
}

/** Secondary-page destination link. Modal menu rows retain their distinct interaction contract. */
export function SettingsNavigationRow({title,onPress,testID}:{
 title:string;onPress:()=>void;testID?:string;
}){
 useAppearance();
 return <MatteAction kind="row" immediate label={title} onPress={onPress} testID={testID}
  style={{minHeight:48,flexDirection:'row',alignItems:'center',
   paddingHorizontal:spacing.md,paddingVertical:spacing.sm,borderRadius:radii.row,gap:spacing.md}}>
  <Text style={{flex:1,fontSize:typography.body,fontWeight:'600',color:colors.ink}}>{title}</Text>
  <ChevronRight size={18} color={colors.quiet}/>
 </MatteAction>;
}
