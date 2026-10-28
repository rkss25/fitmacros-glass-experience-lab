import React from 'react';
import {useAppearance} from '../src/ui/appearance';
import {Text} from 'react-native';
import {SettingsCard,SettingsPage,HelperText} from '../src/ui/SettingsPage';
import {colors,typography} from '../src/ui/tokens';
export default function Resources(){
 useAppearance();
 return <SettingsPage route="/resources" title="Help & Resources">
  <SettingsCard title="Resources">
   <Text style={{color:colors.ink,fontSize:typography.body}}>More resources are coming to the Lab.</Text>
   <HelperText>This page is a clearly identified placeholder. No support service or documentation link is implied.</HelperText>
  </SettingsCard>
 </SettingsPage>;
}
