import React from 'react';
import {useRouter} from 'expo-router';
import {SettingsCard,SettingsPage,SettingsNavigationRow,HelperText} from '../src/ui/SettingsPage';

/** In-app help for implemented Lab behavior; no invented support links. */
export default function Resources(){
 const router=useRouter();
 return <SettingsPage route="/resources" title="Help & Resources">
  <HelperText>Guides for the features currently available in this demonstration. No external support account or service is connected.</HelperText>
  <SettingsCard title="Log a meal">
   <HelperText>Open Logs and use the center + action. Search the food catalog or your saved foods, select an item, review its quantity, and confirm the entry. You can also create a custom item with Manual Log.</HelperText>
   <SettingsNavigationRow title="Open Logs" testID="help-open-logs" onPress={()=>router.push('/today')}/>
  </SettingsCard>
  <SettingsCard title="Copy, move or clear entries">
   <HelperText>Open the actions for a meal to copy foods to other dates or meals, or move them while preserving their logged nutrition. The More actions in the Logs header include Copy Day, Go to Date and Clear Day. Destructive actions require confirmation.</HelperText>
  </SettingsCard>
  <SettingsCard title="Understand nutrition totals">
   <HelperText>Calories and macronutrients are summed from saved food entries. Some foods do not contain every nutrient value: an unknown value is not automatically zero. Open Nutrient Totals or the details for a food to review coverage.</HelperText>
  </SettingsCard>
  <SettingsCard title="Create your own foods, recipes and meals">
   <HelperText>Library keeps custom foods and combinations in separate categories. Open a category to create, edit or delete your saved items.</HelperText>
   <SettingsNavigationRow title="Open Library" testID="help-open-library" onPress={()=>router.push('/library')}/>
  </SettingsCard>
  <SettingsCard title="Explore a scenario">
   <HelperText>Simulator estimates a potential weight trend from your selected scenario. Its projections are illustrative, not guaranteed outcomes. You can edit the scenario without changing your saved profile and export the same report through the PDF action.</HelperText>
   <SettingsNavigationRow title="Open Simulator" testID="help-open-outlook" onPress={()=>router.push('/outlook')}/>
  </SettingsCard>
  <SettingsCard title="Your demonstration data">
   <HelperText>This Lab stores sample data on your device. It does not provide a live account, production synchronization or AI nutrition estimation. To start again, use Demo Tools and confirm Reset Demo Data.</HelperText>
   <SettingsNavigationRow title="Open Demo Tools" testID="help-open-demo-tools" onPress={()=>router.push('/settings')}/>
  </SettingsCard>
 </SettingsPage>;
}
