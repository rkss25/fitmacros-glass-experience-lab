import {useEffect,useRef} from 'react';
import {Stack} from 'expo-router';
import type {SearchBarCommands} from 'react-native-screens';
import {LoggingPage,useLogging} from '../../../src/ui/LoggingModal';

/** The native UISearchTab owns input activation and tab selection; the single
 * LoggingProvider still owns results, Ask, photo, voice, barcode, and saving.
 */
export default function FoodSearchTab(){
 const {searchQuery,setSearchQuery,savePage,pageTitle}=useLogging();
 const searchRef=useRef<SearchBarCommands|null>(null);
 const lastNativeText=useRef('');
 // Voice or other non-typing search methods should also update the system
 // search field. Never feed the same native typing event back into setText.
 useEffect(()=>{
  if(savePage||lastNativeText.current===searchQuery)return;
  lastNativeText.current=searchQuery;
  searchRef.current?.setText(searchQuery);
 },[searchQuery,savePage]);
 return <>
  <Stack.Title>{pageTitle==='Confirm Food'?'Confirm Food':'Search Food'}</Stack.Title>
  <Stack.SearchBar ref={searchRef} placement="automatic"
   placeholder="Search food or ask" autoCapitalize="none"
   onChangeText={event=>{
    const value=event.nativeEvent.text??'';
    lastNativeText.current=value;
    setSearchQuery(value);
   }}/>
  {savePage?<Stack.Toolbar placement="right">
   <Stack.Toolbar.Button icon="checkmark" onPress={savePage}>
    <Stack.Toolbar.Label>Save food</Stack.Toolbar.Label>
   </Stack.Toolbar.Button>
  </Stack.Toolbar>:null}
  <LoggingPage/>
 </>;
}
