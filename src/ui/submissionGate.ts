/** A single dialog operation per opening, with a retry only after failure.
 * Acquired synchronously before calling the effectful handler, independent of
 * React's render/disabled state. A new dialog instance gets a new gate.
 */
export function createSubmissionGate(){
 let status:'idle'|'pending'|'completed'='idle';
 return {
  get locked(){return status!=='idle';},
  async run(operation:()=>void|Promise<void>):Promise<boolean>{
   if(status!=='idle')return false;
   status='pending';
   try{await operation();status='completed';return true;}
   catch(error){status='idle';throw error;}
  }
 };
}
