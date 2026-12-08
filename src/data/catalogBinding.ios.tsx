import React,{useEffect,useState} from 'react';
import {ActivityIndicator,Text,View} from 'react-native';
import {requireNativeModule} from 'expo-modules-core';
import {CatalogContext,type CatalogAccess} from './catalogAccess';
import {legacyCatalog,withUsdaFallback} from './legacyCatalogAccess';
import {createEmbeddedCatalog} from './embeddedCatalog.mjs';

type CatalogModule={loadIndex():Promise<string>;readFoods(ids:string[]):string};
let pending:Promise<CatalogAccess>|undefined;
function load(){
 if(!pending)pending=Promise.resolve().then(async()=>{
  const native=requireNativeModule<CatalogModule>('FitmacrosCatalog');
  const data:unknown=JSON.parse(await native.loadIndex());
  return withUsdaFallback(createEmbeddedCatalog(data,legacyCatalog.historical,ids=>JSON.parse(native.readFoods(ids))));
 }).catch(error=>{pending=undefined;throw error;});
 return pending;
}
export function CatalogProvider({children}:{children:React.ReactNode}){
 const [access,setAccess]=useState<CatalogAccess|null>(null),[error,setError]=useState(false);
 useEffect(()=>{let alive=true;load().then(value=>{if(alive)setAccess(value);},()=>{if(alive)setError(true);});return()=>{alive=false;};},[]);
 if(error)return <View style={{flex:1,justifyContent:'center',padding:24}}><Text accessibilityRole="alert">The offline catalog could not open. No saved data was changed.</Text></View>;
 if(!access)return <ActivityIndicator accessibilityLabel="Loading food library"/>;
 return <CatalogContext.Provider value={access}>{children}</CatalogContext.Provider>;
}
