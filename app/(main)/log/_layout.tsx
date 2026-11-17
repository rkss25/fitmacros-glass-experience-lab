import {Stack} from 'expo-router';
import {useAppearance} from '../../../src/ui/appearance';

/** Apple native search tab has a nested stack to host the native search bar.
 * Keep opaque header layout here: the existing RN composer is not a root
 * ScrollView and should not be rendered beneath a translucent header.
 */
export default function FoodSearchTabLayout(){
 const {isDark}=useAppearance();
 return <Stack screenOptions={{
  headerShown:true,headerTransparent:false,headerShadowVisible:false,
  contentStyle:{backgroundColor:isDark?'#000000':'#F2F2F6'}
 }}>
  <Stack.Screen name="index" options={{title:'Search Food'}}/>
 </Stack>;
}
