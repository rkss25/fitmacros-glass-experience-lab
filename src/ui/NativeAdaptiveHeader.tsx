import type {LucideIcon} from 'lucide-react-native';
import type {HeaderMenuAction} from './Shell';
export type NativeHeaderItem={id:string;label:string;Icon:LucideIcon};
/** Non-iOS header uses the unchanged React Native fallback in Shell. */
export function NativeAdaptiveHeader(_props:{items:NativeHeaderItem[];
 menuItems:readonly HeaderMenuAction[];onAction:(id:string)=>void;standalone?:boolean;testID?:string}){return null;}
/** TypeScript/resolver companion; active iOS actions use SwiftUI. */
export function NativeHeaderTextAction(_props:{label:string;onPress:()=>void;testID?:string}){return null;}
