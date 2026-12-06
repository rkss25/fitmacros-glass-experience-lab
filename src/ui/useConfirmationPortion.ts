import {useState} from 'react';
import {combinedPortionBasis,reviewFood,scaleCombinedPortions,type CombinedPortionBasis,type ConfirmationPortionSubject} from '../domain/confirmationDraft';
import {MIN_SERVING,newPortion,numberText,parsePortion,samePortion,type MeasureUnit,type PortionDraft} from '../domain/servingAmount';

export type OverallPortion={portion:PortionDraft;unit:MeasureUnit;gramsPerMl?:number;grouped:boolean;
 valid:boolean;dirty:boolean;onChange:(draft:PortionDraft)=>void;validate:(draft:PortionDraft)=>boolean};
type Subject=ConfirmationPortionSubject&{onPortionChange:(draft:PortionDraft)=>void};
type GroupState={session:string;signature:string;basis:CombinedPortionBasis;portion:PortionDraft;
 lastServing:string;grouped:boolean;valid:boolean;dirty:boolean};
const signature=(items:readonly ConfirmationPortionSubject[])=>JSON.stringify(items.map(i=>[i.key,i.portion.serving,i.portion.weight]));
function rebase(items:Subject[],session:string,previous?:GroupState):GroupState{
 const basis=combinedPortionBasis(items);
 const sameSession=previous?.session===session;
 const serving=sameSession?previous.lastServing:'1';
 const count=parsePortion(serving);
 const weight=numberText(basis.total/(Number.isFinite(count)&&count>=MIN_SERVING?count:1));
 const portion={serving,weight};
 return {session,signature:signature(items),basis,portion,lastServing:serving,
  grouped:items.length>1||!!(sameSession&&previous.grouped&&items.length),
  valid:items.length>0&&Number.isFinite(basis.total)&&basis.total>0,dirty:false};
}
/** Controlled effective item drafts belong to the existing save owner.
 * A stable basis prevents repeated rounding while editing the whole portion.
 * Any individual edit/removal/filter change rebases from the actual effective
 * set, retaining the last valid combined serving and never multiplying twice. */
export function useConfirmationPortion(items:Subject[],applyBatch:(changes:Record<string,PortionDraft>)=>void,session='confirmation'):OverallPortion{
 const [stored,setStored]=useState(()=>rebase(items,session));
 const synced=stored.session===session&&stored.signature===signature(items);
 const state=synced?stored:rebase(items,session,stored);
 if(!synced)setStored(state);
 if(!state.grouped&&items.length===1){
  const item=items[0]!;
  const review=reviewFood(item.food,item.portion,item.reference,item.original);
  return {portion:item.portion,unit:review.unit,gramsPerMl:item.food.gramsPerMl,grouped:false,
   valid:review.valid,dirty:false,onChange:item.onPortionChange,
   validate:draft=>reviewFood(item.food,draft,item.reference,item.original).valid};
 }
 const validate=(draft:PortionDraft)=>scaleCombinedPortions(state.basis,draft)!==null;
 const onChange=(draft:PortionDraft)=>{
  const next=scaleCombinedPortions(state.basis,draft);
  if(!next){setStored({...state,portion:draft,valid:false,dirty:true});return;}
  const changed=items.map(item=>({...item,portion:next[item.key]??item.portion}));
  setStored({...state,portion:draft,lastServing:draft.serving,signature:signature(changed),valid:true,
   dirty:state.dirty||!samePortion(state.portion,draft)});
  applyBatch(next);
 };
 return {portion:items.length?state.portion:newPortion(0),unit:state.basis.unit,grouped:state.grouped,
  valid:state.valid&&items.length>0,dirty:state.dirty,onChange,validate};
}
