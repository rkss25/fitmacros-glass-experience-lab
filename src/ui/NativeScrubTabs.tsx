import React from 'react';
import type {NotebookPen} from 'lucide-react-native';
export type ScrubItem={key:string;label:string;Icon?:typeof NotebookPen};
type Props={items:readonly ScrubItem[];selectedIndex:number;onSelect:(index:number)=>void;
 height:number;mode:'bottom'|'period';testID?:string;material?:'regular'|'clear';contrastBackdrop?:boolean};
/** Non-iOS stub. Protected platforms continue to use their existing selector owners. */
export function NativeScrubTabs(_props:Props):React.ReactNode{return null;}
