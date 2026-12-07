type Change<T>=(current:T)=>T;
type StateWriterIO<T>={
 write:(snapshot:T)=>Promise<void>;
 publish:(snapshot:T)=>void;
 report:(error:boolean)=>void;
 initiallyBlocked?:boolean;
};

/** One ordered writer for this provider's stored snapshots. Ordinary updates
 * remain optimistic, except behind an update that requires acknowledgment. */
export function createDemoStateWriter<T>(initial:T,{write,publish,report,initiallyBlocked=false}:StateWriterIO<T>){
 let current=initial;
 let ready=!initiallyBlocked;
 let recovery:Promise<void>|null=null;
 let tail=Promise.resolve();
 let deferred=0;
 const accept=(next:T)=>{current=next;publish(next);};
 const enqueue=(change:Change<T>,durable:boolean)=>{
  if(!ready)return Promise.reject(new Error('Saved data must be recovered before making changes.'));
  const defer=durable||deferred>0;
  // An optimistic snapshot is safe to capture here: every older outstanding
  // job has already published its state and can only write ahead of this one.
  const optimistic=defer?null:{next:change(current)};
  if(defer)deferred++;
  const result=tail.then(async()=>{
   try{
    const next=optimistic?optimistic.next:change(current);
    if(!optimistic&&!durable)accept(next);
    try{await write(next);}catch(error){report(true);throw error;}
    if(durable)accept(next);
    report(false);
   }finally{
    if(defer)deferred--;
   }
  });
  // Report ordinary failures without unhandled rejections, but preserve the
  // rejected promise for callers that must not dismiss on failure.
  tail=result.catch(()=>{});
  if(optimistic)accept(optimistic.next);
  return result;
 };
 // Recovery and explicit reset share the same storage authority. Ordinary
 // mutations cannot queue while a read/validation/reset is unresolved.
 const recover=(load:()=>Promise<{snapshot:T;persist:boolean}>)=>{
  if(recovery)return recovery;
  const result=tail.then(async()=>{
   const {snapshot,persist}=await load();
   if(persist)await write(snapshot);
   ready=true;
   accept(snapshot);
   report(false);
  });
  recovery=result;
  tail=result.catch(()=>{});
  void result.then(()=>{recovery=null;},()=>{recovery=null;});
  return result;
 };
 return {
  update:(change:Change<T>)=>{const result=enqueue(change,false);void result.catch(()=>{});return result;},
  commit:(change:Change<T>)=>enqueue(change,true),
  restore:(load:()=>Promise<{snapshot:T;persist:boolean}>)=>ready?Promise.resolve():recover(load),
  retryPending:()=>enqueue(snapshot=>snapshot,true),
  reset:(change:Change<T>)=>ready?enqueue(change,true):recovery?
   Promise.reject(new Error('Wait for the current recovery attempt to finish.')):
   recover(async()=>({snapshot:change(current),persist:true})),
 };
}
