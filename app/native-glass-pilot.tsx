import React from 'react';
import {Platform} from 'react-native';
import NativeGlassPilot from '../src/ui/native/NativeGlassPilot';

/** Test surface only. The real navigation, selection and app data remain untouched. */
export default function NativeGlassPilotRoute(){
 return Platform.OS==='ios'?<NativeGlassPilot/>:null;
}
