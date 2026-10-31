import React from 'react';
import {FixedModal} from './ModalPresentation';
import {MoreSheetContent,type MoreDestination} from './MoreSheetContent';
export type {MoreDestination} from './MoreSheetContent';

/** Existing shared FixedModal remains the non-iOS presentation authority. */
export function MoreSheet({visible,onClose,onDismissComplete,onNavigate}:{visible:boolean;onClose:()=>void;onDismissComplete?:()=>void;onNavigate:(route:MoreDestination)=>void}){
 return <FixedModal visible={visible} title="More" rightAction="none" onClose={onClose} onDismissComplete={onDismissComplete} testID="more-fixed-modal">
  <MoreSheetContent onNavigate={onNavigate}/>
 </FixedModal>;
}
