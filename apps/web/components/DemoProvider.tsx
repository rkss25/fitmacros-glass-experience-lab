'use client';
import {createContext,useCallback,useContext,useEffect,useMemo,useReducer,useState,type ReactNode,type Dispatch} from 'react';
import {seedLedger,isLedgerShape,transitionLedger,todayLocal,type Ledger,type LedgerAction,type ThemeMode,type Persona,type AccentMode} from '@fitmacros/mock-data';
const STORAGE='fitmacros.lab.v1';
type DemoContextType={ledger:Ledger;dispatch:Dispatch<LedgerAction>;loaded:boolean;mode:'light'|'dark';setTheme:(theme:ThemeMode)=>void;setAccent:(accent:AccentMode)=>void;reset:(persona:Persona)=>void};
const DemoContext=createContext<DemoContextType|null>(null);
export function DemoProvider({children}:{children:ReactNode}){
 const [ledger,dispatch]=useReducer(transitionLedger,undefined,()=>seedLedger('2026-10-18','active'));
 const [loaded,setLoaded]=useState(false);
 const [systemDark,setSystemDark]=useState(false);
 useEffect(()=>{
  try{
   const raw=window.localStorage.getItem(STORAGE);
   const parsed:unknown=raw?JSON.parse(raw):null;
   if(isLedgerShape(parsed))dispatch({type:'RESTORE',ledger:parsed});
   else dispatch({type:'RESET',anchor:todayLocal(),persona:'active'});
  }catch{dispatch({type:'RESET',anchor:todayLocal(),persona:'active'});}
  setLoaded(true);
 },[]);
 useEffect(()=>{if(loaded)try{window.localStorage.setItem(STORAGE,JSON.stringify(ledger))}catch{/* Storage blocked; continue in memory */}},[ledger,loaded]);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-color-scheme: dark)');
  const update=()=>setSystemDark(media.matches);
  update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update);
 },[]);
 const mode=ledger.preferences.theme==='system'?(systemDark?'dark':'light'):ledger.preferences.theme;
 const setTheme=useCallback((theme:ThemeMode)=>dispatch({type:'SET_THEME',theme}),[]);
 const setAccent=useCallback((accent:AccentMode)=>dispatch({type:'SET_ACCENT',accent}),[]);
 const reset=useCallback((persona:Persona)=>dispatch({type:'RESET',anchor:todayLocal(),persona}),[]);
 const value=useMemo(()=>({ledger,dispatch,loaded,mode,setTheme,setAccent,reset}),[ledger,loaded,mode,setTheme,setAccent,reset]);
 return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}
export function useDemo(){const ctx=useContext(DemoContext);if(!ctx)throw new Error('DemoProvider required');return ctx;}
