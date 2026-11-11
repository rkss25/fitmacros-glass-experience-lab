import type {ReactNode} from 'react';
/** Only native iOS mounts the system sheet; fallback keeps FixedModal. */
export function NativeNotificationsSheet(_props:{
 visible:boolean;onClose:()=>void;onDismissComplete?:()=>void;
 onErase:()=>void;eraseDisabled:boolean;notificationCount:number;children:ReactNode;
}){return null;}
