/** One semantic contract for non-actionable, transient status feedback. */
export type ToastKind='success'|'failure'|'warning';
export const toastDimensions={width:280,height:54,iconSize:32,fontSize:15} as const;
export const toastDurationMs:Record<ToastKind,number>={success:2000,failure:3000,warning:3000};
export const toastColors:Record<ToastKind,{fill:string;ink:string}>={
 success:{fill:'#248A3D',ink:'#FFFFFF'},
 failure:{fill:'#D70015',ink:'#FFFFFF'},
 warning:{fill:'#F2C94C',ink:'#241B00'}
};
export function toastMessage(message:string):string{
 return message.replace(/\s+/g,' ').trim();
}
export function toastLifetime(kind:ToastKind,screenReader=false):number{
 return screenReader?Math.max(5000,toastDurationMs[kind]):toastDurationMs[kind];
}
