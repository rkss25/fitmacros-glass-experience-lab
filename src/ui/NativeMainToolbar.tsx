import React,{useState} from 'react';
import {Stack} from 'expo-router';
import {Share,Text,View} from 'react-native';
import {Bell} from 'lucide-react-native';
import {FixedModal} from './ModalPresentation';
import {colors,fixedModalCardFill,radii,spacing,textRoles} from './tokens';
import type {HeaderAction,HeaderMenuAction} from './Shell';

type Notice={id:string;title:string;body:string;when:string};
const demoNotifications:Notice[]=[
 {id:'summary',title:'Your Daily Summary Is Ready',body:'Review your Food Log and nutrition progress.',when:'Today'},
 {id:'streak',title:'Keep Your Logging Streak Going',body:'Your next meal log is only a few taps away.',when:'Yesterday'},
 {id:'welcome',title:'Welcome to fitmacros',body:'Explore your goals, Insights and Food Log.',when:'Earlier'}
];

/** SDK 58 Stack.Toolbar is the ONLY main-screen action surface.
 * Adjacent controls receive UIKit/iOS Liquid Glass grouping and motion;
 * no React Native capsule, calculated hitbox or overlay sits on top of it.
 */
export function NativeMainToolbar({title,actions,shareText,onEdit,onClose,menuActions}:{
 title:string;actions:readonly HeaderAction[];shareText?:string;
 onEdit?:()=>void;onClose?:()=>void;menuActions:readonly HeaderMenuAction[];
}){
 const [notice,setNotice]=useState(false);
 const [notifications,setNotifications]=useState<Notice[]>(demoNotifications);
 const share=()=>{void Share.share({message:shareText??'fitmacros'}).catch(()=>{});};
 const has=(action:HeaderAction)=>actions.includes(action);
 return <>
  <Stack.Screen options={{title,headerShown:true,headerLargeTitle:true}}/>
  <Stack.Toolbar placement="right">
   {has('share')&&<Stack.Toolbar.Button icon="square.and.arrow.up" onPress={share}><Stack.Toolbar.Label>Share</Stack.Toolbar.Label></Stack.Toolbar.Button>}
   {has('notifications')&&<Stack.Toolbar.Button icon="bell" onPress={()=>setNotice(true)}><Stack.Toolbar.Label>Notifications</Stack.Toolbar.Label></Stack.Toolbar.Button>}
   {has('settings')&&<Stack.Toolbar.Button icon="gearshape" onPress={onEdit??(()=>{})}><Stack.Toolbar.Label>Settings</Stack.Toolbar.Label></Stack.Toolbar.Button>}
   {has('edit')&&<Stack.Toolbar.Button icon="square.and.pencil" onPress={onEdit??(()=>{})}><Stack.Toolbar.Label>Edit widgets</Stack.Toolbar.Label></Stack.Toolbar.Button>}
   {has('configure')&&<Stack.Toolbar.Button icon="slider.horizontal.3" onPress={onEdit??(()=>{})}><Stack.Toolbar.Label>Configure Simulator</Stack.Toolbar.Label></Stack.Toolbar.Button>}
   {has('close')&&<Stack.Toolbar.Button icon="xmark" onPress={onClose??(()=>{})}><Stack.Toolbar.Label>Close</Stack.Toolbar.Label></Stack.Toolbar.Button>}
   {(has('more')||has('create'))&&<Stack.Toolbar.Menu icon={has('create')?'plus':'ellipsis'}>
    {menuActions.map((action,index)=><Stack.Toolbar.MenuAction
     key={action.label+index}
     icon={action.systemImage}
     destructive={action.destructive}
     onPress={action.onPress}>{action.label}</Stack.Toolbar.MenuAction>)}
   </Stack.Toolbar.Menu>}
  </Stack.Toolbar>
  <FixedModal visible={notice} title="Notifications" rightAction="erase"
   contentHeightHint={notifications.length===0?180:
    notifications.reduce((sum,item)=>sum+(item.title.length>30?110:88),28)}
   onErase={()=>setNotifications([])} eraseDisabled={notifications.length===0}
   onClose={()=>setNotice(false)} testID="notifications-fixed-modal">
   {notifications.length?<View style={{backgroundColor:fixedModalCardFill,
    borderRadius:radii.row,overflow:'hidden',marginBottom:spacing.md}}>
    {notifications.map((item,index)=><View key={item.id}>
     {index>0?<View style={{height:1,backgroundColor:colors.line,marginHorizontal:spacing.md}}/>:null}
     <View style={{paddingHorizontal:spacing.base,paddingVertical:spacing.md,gap:5}}>
      <View style={{flexDirection:'row',alignItems:'flex-start',gap:spacing.sm}}>
       <Text style={{flex:1,...textRoles.pageRowLabel,fontWeight:'500',color:colors.ink}}>{item.title}</Text>
       <Text style={{fontSize:12,color:colors.quiet,marginTop:2,flexShrink:0}}>{item.when}</Text>
      </View>
      <Text style={{...textRoles.pageRowSubtitle,lineHeight:19,color:colors.muted}}>{item.body}</Text>
     </View>
    </View>)}
   </View>:<View testID="notifications-empty" style={{alignItems:'center',
    justifyContent:'center',minHeight:180,gap:10}}>
    <Bell size={32} color={colors.muted}/>
    <Text style={{fontSize:17,fontWeight:'500',color:colors.ink}}>All Caught Up</Text>
    <Text style={{fontSize:13,color:colors.muted}}>You have no notifications.</Text>
   </View>}
  </FixedModal>
 </>;
}
