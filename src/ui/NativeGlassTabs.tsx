import React from 'react';
import type {NotebookPen} from 'lucide-react-native';
export type NativeGlassTabItem={key:string;label:string;Icon?:typeof NotebookPen};
type Props={items:readonly NativeGlassTabItem[];selectedIndex:number;onSelect:(index:number)=>void;
 height:44|62;mode:'bottom'|'period';testID?:string};
/** TypeScript/non-iOS resolution only. Other platforms render their established
 * Shell or metric selector instead of mounting this iOS native-glass owner. */
export function NativeGlassTabs(_props:Props):React.ReactNode{return null;}
