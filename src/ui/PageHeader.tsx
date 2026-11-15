import React from 'react';
import {Stack} from 'expo-router';

/** SDK 58 native secondary UINavigationBar/toolbar.
 * No extra React Native title, glass button or fixed-width ghost slot.
 * onBack retains the existing deep-link and dirty-editor close behavior.
 */
export function PageHeader({title,onBack,action,backPreviewLabel}:{
 title:string;onBack:()=>void;progress?:number;backPreviewLabel?:string;
 action?:{label:string;onPress:()=>void;testID?:string;icon?:'plus'};
}){
 return <>
  <Stack.Screen options={{title,headerShown:true,headerLargeTitle:false,
   headerBackVisible:false}}/>
  <Stack.Toolbar placement="left">
   <Stack.Toolbar.Button icon="chevron.left" onPress={onBack}>
    <Stack.Toolbar.Label>{backPreviewLabel?'Back to '+backPreviewLabel:'Back'}</Stack.Toolbar.Label>
   </Stack.Toolbar.Button>
  </Stack.Toolbar>
  {action&&<Stack.Toolbar placement="right">
   {action.icon==='plus'?
    <Stack.Toolbar.Button testID={action.testID} icon="plus" onPress={action.onPress}/>:
    <Stack.Toolbar.Button testID={action.testID} onPress={action.onPress}>
     {action.label}
    </Stack.Toolbar.Button>}
  </Stack.Toolbar>}
 </>;
}
