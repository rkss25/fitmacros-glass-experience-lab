import type {LucideIcon} from 'lucide-react-native';
import type {HeaderMenuAction} from './Shell';
export type NativeHeaderItem={id:string;label:string;Icon:LucideIcon;menuItems?:readonly HeaderMenuAction[]};
/** Non-iOS header uses the unchanged React Native fallback in Shell. */
export function NativeAdaptiveHeader(_props:{items:NativeHeaderItem[];
 menuItems:readonly HeaderMenuAction[];onAction:(id:string)=>void;fixedHostWidth?:boolean;persistentGroupItems?:NativeHeaderItem[]}){return null;}
