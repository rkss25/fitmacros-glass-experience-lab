'use client';
import {createContext,useCallback,useContext,useEffect,useMemo,useReducer,useState,type ReactNode} from 'react';
import {seedLedger,isLedgerShape,transitionLedger,todayLocal,type Ledger,type LedgerAction,type ThemeMode,type Persona} from '@fitmacros/mock-data';
const STORAGE='fitmacros.lab.v1';
type DemoContextType={ledger:Ledger;dispatch:React.Dispatch<LedgerAction>;loaded:boolean;mode:'light'|'dark';setTheme:(theme:ThemeMode)=>void;reset:(persona:Persona)=>void};
const DemoContext=createContext<DemoContextType|null>(null);
export function DemoProvider({children}:{children:ReactNode}){
 const [ledger,dispatch]=useReducer(transitionLedger,undefined,()=>seedLedger('2026-10-18','active'));
 const [loaded,setLoaded]=useState(false);
 const [systemDark,setSystemDark]=useState(false);
 useEffect(()=>{
  try{
   const raw=window.localStorage.getItem(STORAGE);
   if(raw){
    const obj:unknown=JSON.parse(raw);
    if(isLedgerShape(obj)){dispatch({type:'RESET',anchor:obj.anchor,persona:obj.persona}); /* overwritten via next action below */}
   }
  }catch{ /* recover from corrupt local demo state */ }
  const raw=window.localStorage.getItem(STORAGE);
  try{
   const parsed:unknown=raw?JSON.parse(raw):null;
   if(isLedgerShape(parsed))dispatch({type:'RESTORE',ledger:parsed} as LedgerAction);
   else dispatch({type:'RESET',anchor:todayLocal(),persona:'active'});
  }catch{dispatch({type:'RESET',anchor:todayLocal(),persona:'active'});}
  setLoaded(true);
 },[]);
 useEffect(()=>{if(loaded)try{window.localStorage.setItem(STORAGE,JSON.stringify(ledger))}catch{/* Storage may be blocked; demo still works in memory */}},[ledger,loaded]);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-color-scheme: dark)');
  const update=()=>setSystemDark(media.matches);
  update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update);
 },[]);
 const mode=ledger.preferences.theme==='system'?(systemDark?'dark':'light'):ledger.preferences.theme;
 const setTheme=useCallback((theme:ThemeMode)=>dispatch({type:'SET_THEME',theme}),[]);
 const reset=useCallback((persona:Persona)=>dispatch({type:'RESET',anchor:todayLocal(),persona}),[]);
 const value=useMemo(()=>({ledger,dispatch,loaded,mode,setTheme,reset}),[ledger,loaded,mode,setTheme,reset]);
 return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}
export function useDemo(){const ctx=useContext(DemoContext);if(!ctx)throw new Error('DemoProvider required');return ctx;}
