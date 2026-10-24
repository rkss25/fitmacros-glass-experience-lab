import React from 'react';
import {Pressable,Text,View} from 'react-native';
import {Check,Moon,Monitor,Sun} from 'lucide-react-native';
import {useAppearance,type AppearanceMode} from '../src/ui/appearance';
import {SettingsCard,SettingsPage,HelperText} from '../src/ui/SettingsPage';
import {colors,flatSelectionColor,spacing} from '../src/ui/tokens';

const choices:{mode:AppearanceMode;title:string;subtitle:string;Icon:typeof Moon}[]=[
 {mode:'light',title:'Light',subtitle:'The Original Porcelain & Glass Experience',Icon:Sun},
 {mode:'dark',title:'Dark',subtitle:'Deep Charcoal Surfaces & Clear Contrast',Icon:Moon},
 {mode:'system',title:'System',subtitle:'Follow Your Device Appearance',Icon:Monitor},
];
export default function Appearance(){
 const {mode,setMode,isDark}=useAppearance();
 return <SettingsPage route="/appearance" title="Appearance">
  <SettingsCard title="Theme">
   <HelperText>Select a theme to apply it immediately throughout the Lab.</HelperText>
   {choices.map(({mode:value,title,subtitle,Icon})=>{
    const selected=mode===value;
    return <Pressable key={value} testID={'theme-option-'+value}
     accessibilityRole="radio" accessibilityState={{checked:selected}}
     accessibilityLabel={title+' Theme'} onPress={()=>setMode(value)}
     style={{flexDirection:'row',alignItems:'center',minHeight:75,gap:12,
      borderRadius:16,paddingHorizontal:13,backgroundColor:selected?flatSelectionColor:'transparent'}}>
     <Icon size={23} color={colors.ink}/>
     <View style={{flex:1,gap:5}}>
      <Text style={{fontSize:16,fontWeight:selected?'600':'500',color:colors.ink}}>{title}</Text>
      <Text style={{fontSize:12.5,color:colors.muted}}>{subtitle}</Text>
     </View>
     {selected&&<Check size={20} color={colors.accent}/>}
    </Pressable>;
   })}
  </SettingsCard>
  <SettingsCard title="Current Experience">
   <View style={{backgroundColor:colors.canvas,borderRadius:19,padding:spacing.md,gap:10}}>
    <View style={{backgroundColor:colors.paper,borderRadius:15,padding:spacing.md,gap:5}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Glass Experience Lab</Text>
     <Text style={{fontSize:12.5,color:colors.muted}}>
      {isDark?'Dark surfaces are active.':'Light surfaces are active.'}
     </Text>
    </View>
    <Text style={{fontSize:12,color:colors.muted}}>This preview uses the same theme tokens as the application.</Text>
   </View>
  </SettingsCard>
  <HelperText>Appearance is saved on this device and remains independent of the demo Food Log.</HelperText>
 </SettingsPage>;
}
