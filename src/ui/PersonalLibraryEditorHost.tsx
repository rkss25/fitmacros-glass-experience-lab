import React from 'react';
import {useDemo} from '../data/demo';
import {useFixedModalRetention} from './ModalPresentation';
import {PersonalLibraryEditor,type PersonalSelection} from './PersonalLibraryEditor';

/** One editor lifecycle for Library recents and all three secondary category routes.
 * iOS keeps its modal mounted through native dismissal; data remains demo-authoritative.
 */
export function PersonalLibraryEditorHost({selection,onClose}:{
 selection:PersonalSelection|null;onClose:()=>void;
}){
 const {state,saveUserFood,deleteUserFood,saveUserCollection,deleteUserCollection}=useDemo();
 const retained=useFixedModalRetention(selection);
 if(!retained.value)return null;
 return <PersonalLibraryEditor key={retained.value.kind+'-'+(retained.value.id??'new')}
  selection={retained.value} visible={retained.visible} onDismissComplete={retained.onDismissComplete}
  foods={state.userFoods??[]} collections={state.userCollections??[]}
  onClose={onClose} onSaveFood={saveUserFood} onDeleteFood={deleteUserFood}
  onSaveCollection={saveUserCollection} onDeleteCollection={deleteUserCollection}/>;
}
