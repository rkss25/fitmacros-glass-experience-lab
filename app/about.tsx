import React from 'react';
import {useRouter} from 'expo-router';
import {Text} from 'react-native';
import {SettingsCard,SettingsPage,SettingsNavigationRow,HelperText} from '../src/ui/SettingsPage';
import {colors} from '../src/ui/tokens';
import {useAppearance} from '../src/ui/appearance';

/** Describe the real local-demo boundary, not a fictitious production service. */
export default function About(){
 useAppearance();
 const router=useRouter();
 return <SettingsPage route="/about" title="About fitmacros">
  <SettingsCard title="Glass Experience Lab">
   <Text style={{fontSize:20,fontWeight:'600',color:colors.ink}}>fitmacros</Text>
   <HelperText>A cross-platform preview of food tracking, insights, personal food libraries and nutrition planning.</HelperText>
  </SettingsCard>
  <SettingsCard title="What this Lab includes">
   <HelperText>Logs, Insights, Outlook scenarios, custom foods/recipes/meals, onboarding, profile and goals, and light/dark appearance preferences. Changes to demo food logs and preferences are saved locally.</HelperText>
  </SettingsCard>
  <SettingsCard title="Account and privacy boundaries">
   <HelperText>This is not a production fitmacros account. The Lab does not sign you in, synchronize to a cloud account, process payments or connect health records. Voice recognition uses the supported device or browser speech service when available; no AI nutrition estimation service is connected.</HelperText>
   <SettingsNavigationRow title="Demo Tools & Reset" testID="about-demo-tools" onPress={()=>router.push('/settings')}/>
  </SettingsCard>
  <SettingsCard title="Using the preview">
   <HelperText>Find guidance for logging, nutrition coverage, your personal library, Outlook scenarios and PDF export in Help & Resources.</HelperText>
   <SettingsNavigationRow title="Help & Resources" testID="about-help-resources" onPress={()=>router.push('/resources')}/>
  </SettingsCard>
 </SettingsPage>;
}
