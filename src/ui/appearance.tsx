import React,{createContext,useCallback,useContext,useEffect,useLayoutEffect,useMemo,useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Appearance,Platform,useColorScheme} from 'react-native';
import {applyAppearancePalette,colors} from './tokens';

export type AppearanceMode='light'|'dark'|'system';
const STORAGE_KEY='fitmacros-lab-appearance-v1';
type AppearanceState={
 mode:AppearanceMode;isDark:boolean;hydrated:boolean;setMode:(mode:AppearanceMode)=>void;
};
const AppearanceContext=createContext<AppearanceState|null>(null);

/** Lab-only, persistent preference. Never writes to the user's demo nutrition domain. */
export function AppearanceProvider({children}:{children:React.ReactNode}){
 const system=useColorScheme();
 const [mode,setPreference]=useState<AppearanceMode>('light');
 const [hydrated,setHydrated]=useState(false);
 const isDark=mode==='dark'||(mode==='system'&&system==='dark');
 useEffect(()=>{
  let live=true;
  AsyncStorage.getItem(STORAGE_KEY).then(value=>{
   if(!live)return;
   if(value==='light'||value==='dark'||value==='system'){
    // Update the shared palette before the restored preference triggers a
    // re-render. Previously the effect applied theme AFTER the first frame.
    applyAppearancePalette(value==='dark'||(value==='system'&&Appearance.getColorScheme()==='dark'));
    setPreference(value);
   }
  }).catch(()=>{}).finally(()=>{if(live)setHydrated(true);});
  return ()=>{live=false;};
 },[]);
 // Synchronize native iOS UIKit traits to the selected appearance after hydration.
 // Browser, PWA and Android appearance implementations are deliberately unchanged.
 useEffect(()=>{
  if(Platform.OS!=='ios'||!hydrated)return;
  Appearance.setColorScheme(mode==='system'?'unspecified':mode);
 },[hydrated,mode]);
 useLayoutEffect(()=>{
  applyAppearancePalette(isDark);
  if(Platform.OS==='web'&&typeof document!=='undefined'){
   document.documentElement.style.backgroundColor=colors.canvas;
   document.body.style.backgroundColor=colors.canvas;
   document.documentElement.style.colorScheme=isDark?'dark':'light';
  }
 },[isDark]);
 const setMode=useCallback((next:AppearanceMode)=>{
  applyAppearancePalette(next==='dark'||(next==='system'&&system==='dark'));
  setPreference(next);
  void AsyncStorage.setItem(STORAGE_KEY,next).catch(()=>{});
 },[system]);
 const value=useMemo(()=>({mode,isDark,hydrated,setMode}),[mode,isDark,hydrated,setMode]);
 return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}
export function useAppearance(){
 const state=useContext(AppearanceContext);
 if(!state)throw new Error('AppearanceProvider is required.');
 return state;
}
