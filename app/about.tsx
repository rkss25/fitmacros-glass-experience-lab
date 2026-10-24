import React from 'react';
import {Text} from 'react-native';
import {SettingsCard,SettingsPage,HelperText} from '../src/ui/SettingsPage';
import {colors} from '../src/ui/tokens';
export default function About(){
 return <SettingsPage route="/about" title="About fitmacros">
  <SettingsCard title="Glass Experience Lab">
   <Text style={{fontSize:17,color:colors.ink,fontWeight:'600'}}>fitmacros</Text>
   <HelperText>This is an isolated design and functionality demonstration, not your production account.</HelperText>
   <HelperText>More product and legal resources will be added later.</HelperText>
  </SettingsCard>
 </SettingsPage>;
}
