import {useRef,useState} from 'react';
import {createSubmissionGate} from './submissionGate';

/** Shared UI binding for explicit, acknowledged operations. The synchronous
 * gate closes the double-tap window before a React disabled-state render. */
export function useDurableAction(){
 const gate=useRef(createSubmissionGate(true));
 const [pending,setPending]=useState(false);
 const run=async(operation:()=>Promise<void>)=>{
  if(gate.current.locked)return false;
  setPending(true);
  try{return await gate.current.run(operation);}
  finally{setPending(false);}
 };
 return {pending,run,isPending:()=>gate.current.locked};
}
