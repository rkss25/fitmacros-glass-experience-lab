/** Keep result delivery tied to one visible native camera presentation. */
export function createCameraDeliveryGate(){
 let active: symbol|null=null;
 return {
  open(token:symbol|null){active=token;},
  accepts(token:symbol|null){return token!==null&&active===token;},
  close(token:symbol|null){
   if(token===null||active!==token)return false;
   active=null;
   return true;
  },
 };
}
