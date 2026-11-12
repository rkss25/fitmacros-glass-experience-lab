/** A pure, per-visibility-cycle dismissal guard for shared floating dialogs.
 * The generation prevents an interrupted animation from finishing a later
 * open. Unlike a React ref passed through render-time PanResponder creation,
 * this controller is invoked only from effects and event callbacks.
 */
export function createDismissGate(initialVisible=false){
 let visible=initialVisible,closing=false,cycle=0;
 return {
  sync(nextVisible:boolean){
   if(nextVisible===visible)return;
   visible=nextVisible;
   cycle++;
   closing=false;
  },
  isVisible:()=>visible,
  begin():number|null{
   if(!visible||closing)return null;
   closing=true;
   return cycle;
  },
  shouldComplete:(expectedCycle:number)=>visible&&closing&&cycle===expectedCycle,
  cancel(expectedCycle:number){
   if(cycle===expectedCycle){closing=false;cycle++;}
  }
 };
}
