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

/** Time belongs to the toast id, not its current presentation host. A host
 * transfer resumes the original phase instead of starting another entrance. */
export function toastMotionFrame(phase:'visible'|'exiting',elapsedMs:number,durationMs:number,reduced=false){
 const progress=reduced||durationMs<=0?1:Math.min(1,Math.max(0,elapsedMs/durationMs));
 const eased=phase==='exiting'?progress**3:1-(1-progress)**3;
 return {offsetFraction:phase==='exiting'?-eased:eased-1,
  remainingMs:Math.max(0,Math.round(durationMs*(1-progress)))};
}

export type ToastPresentation={visible:boolean;session:number;active:boolean};
export function syncToastPresentation(current:ToastPresentation,visible:boolean):ToastPresentation{
 if(current.visible===visible)return current;
 return {visible,session:current.session+(visible?1:0),active:visible||current.active};
}
export function completeToastPresentation(current:ToastPresentation,session:number):ToastPresentation{
 return current.session===session&&current.active?{...current,active:false}:current;
}
