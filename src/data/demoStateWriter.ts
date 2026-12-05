type Change<T>=(current:T)=>T;
type StateWriterIO<T>={
 write:(snapshot:T)=>Promise<void>;
 publish:(snapshot:T)=>void;
 report:(error:boolean)=>void;
};

/** One ordered writer for this provider's stored snapshots. Ordinary updates
 * remain optimistic, except behind an update that requires acknowledgment. */
export function createDemoStateWriter<T>(initial:T,{write,publish,report}:StateWriterIO<T>){
 let current=initial;
 let tail=Promise.resolve();
 let deferred=0;
 const accept=(next:T)=>{current=next;publish(next);};
 const enqueue=(change:Change<T>,durable:boolean)=>{
  const defer=durable||deferred>0;
  // An optimistic snapshot is safe to capture here: every older outstanding
  // job has already published its state and can only write ahead of this one.
  const optimistic=defer?null:{next:change(current)};
  if(defer)deferred++;
  const result=tail.then(async()=>{
   try{
    const next=optimistic?optimistic.next:change(current);
    if(!optimistic&&!durable)accept(next);
    await write(next);
    if(durable)accept(next);
    report(false);
   }catch(error){
    report(true);
    throw error;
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
 return {
  update:(change:Change<T>)=>{void enqueue(change,false);},
  commit:(change:Change<T>)=>enqueue(change,true),
 };
}
