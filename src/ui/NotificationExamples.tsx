import React,{useEffect,useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Bell,Trash2} from 'lucide-react-native';
import {Text,View} from 'react-native';
import {MatteAction} from './MatteAction';
import {colors,fixedModalCardFill,spacing,radii,textRoles} from './tokens';

/** Local-only illustrative alert list, explicitly separate from real notification settings.
 * The existing Lab demo announcements are preserved here; only iOS itself
 * can grant/revoke real notification permission. We do not fake a push toggle.
 */
const sampleAlerts=[
 {id:'summary',title:'Your Daily Summary Is Ready',body:'Review your Food Log and nutrition progress.',when:'Today'},
 {id:'streak',title:'Keep Your Logging Streak Going',body:'Your next meal log is only a few taps away.',when:'Yesterday'},
 {id:'welcome',title:'Welcome to fitmacros',body:'Explore your goals, Insights and Food Log.',when:'Earlier'}
];
const STORAGE_KEY='fitmacros-glass-lab-dismissed-notifications-v1';

export function NotificationExamples(){
 const [dismissed,setDismissed]=useState<string[]>([]);
 useEffect(()=>{
  let active=true;
  void AsyncStorage.getItem(STORAGE_KEY).then(value=>{
   if(!active||!value)return;
   const parsed:unknown=JSON.parse(value);
   if(Array.isArray(parsed))setDismissed(parsed.filter((v):v is string=>typeof v==='string'));
  }).catch(()=>{});
  return ()=>{active=false;};
 },[]);
 const notifications=sampleAlerts.filter(item=>!dismissed.includes(item.id));
 const clear=()=>{
  const ids=sampleAlerts.map(item=>item.id);
  setDismissed(ids);
  void AsyncStorage.setItem(STORAGE_KEY,JSON.stringify(ids)).catch(()=>{});
 };
 return <View testID="notification-lab-examples" style={{gap:spacing.md}}>
   <Text style={{fontSize:12.5,lineHeight:18,color:colors.muted}}>
    These are local example messages, not scheduled, delivered, or push notifications.
   </Text>
   <MatteAction label="Clear Lab example notifications" kind="accentTint" immediate
    disabled={!notifications.length} onPress={clear}
    style={{minHeight:50,borderRadius:25,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:8}}>
    <Trash2 size={18} color={colors.accent}/>
    <Text style={{fontSize:15,fontWeight:'600',color:colors.accent}}>Clear Examples</Text>
   </MatteAction>
   {notifications.length?<View style={{backgroundColor:fixedModalCardFill,
    borderRadius:radii.row,overflow:'hidden'}}>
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
    justifyContent:'center',minHeight:126,gap:9}}>
    <Bell size={29} color={colors.muted}/>
    <Text style={{fontSize:17,fontWeight:'500',color:colors.ink}}>All Caught Up</Text>
    <Text style={{fontSize:13,color:colors.muted}}>You have no notifications.</Text>
   </View>}
 </View>;
}
