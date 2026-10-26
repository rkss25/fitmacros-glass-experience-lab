import React from 'react';
import {Text,View} from 'react-native';
import {Shell,useMoreNavigation} from './Shell';
import {useAppearance} from './appearance';
import {PageHeader} from './PageHeader';
import {colors,flatCardSurface,spacing} from './tokens';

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
 return <View style={{...flatCardSurface,padding:spacing.lg,borderRadius:24,gap:spacing.md}}>
  {title&&<Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>{title}</Text>}
  {children}
 </View>;
}
export function HelperText({children,error=false}:{children:React.ReactNode;error?:boolean}){
 useAppearance();
 return <Text style={{fontSize:13,lineHeight:19,color:error?colors.danger:colors.muted}}>{children}</Text>;
}
