import {ArrowRightLeft,Copy,History,Trash2,type LucideIcon} from 'lucide-react-native';
import type {LogEntry,Meal} from '../domain/types';

/** Shared semantic action contract for BOTH native iOS and fallback menus.
 * Platform adapters own appearance/press physics, never business callbacks.
 */
export type NativeMealAction={
 id:'copy'|'move'|'delete'|'history';title:string;
 image:'doc.on.doc'|'arrow.left.arrow.right'|'trash'|'clock.arrow.circlepath';
 destructive?:boolean;sectionStart?:boolean;onPress:()=>void;
};
export type MealAction=NativeMealAction&{Icon:LucideIcon;accessibilityLabel:string};
export type MealActionHandlers={
 onCopy:()=>void;onMove:()=>void;onDeleteAll:()=>void;
 onCopyEntry:(entry:LogEntry)=>void;onMoveEntry:(entry:LogEntry)=>void;
 onDelete:(entry:LogEntry)=>void;
};
/** One shared definition of labels, icons and Copy/Move/Delete semantics.
 * The entry is the same selected log record on every platform.
 */
export const pastMealTitle=(meal:Meal)=>({Breakfast:'Past Breakfasts',Lunch:'Past Lunches',Dinner:'Past Dinners',Snack:'Past Snacks'})[meal];
export function buildMealActions(meal:Meal,entry:LogEntry|null,handlers:MealActionHandlers,
 history?:{hasEntries:boolean;onHistory:()=>void}):MealAction[]{
 const actions:MealAction[]=[
  {id:'copy',title:entry?'Copy':'Copy All',image:'doc.on.doc',Icon:Copy,sectionStart:!entry,
   accessibilityLabel:entry?'Copy selected food entry':'Copy '+meal+' entries',
   onPress:()=>{if(entry)handlers.onCopyEntry(entry);else handlers.onCopy();}},
  {id:'move',title:entry?'Move':'Move All',image:'arrow.left.arrow.right',Icon:ArrowRightLeft,
   accessibilityLabel:entry?'Move selected food entry':'Move all '+meal+' entries',
   onPress:()=>{if(entry)handlers.onMoveEntry(entry);else handlers.onMove();}},
  {id:'delete',title:entry?'Delete':'Delete All',image:'trash',Icon:Trash2,destructive:true,sectionStart:true,
   accessibilityLabel:entry?'Delete selected food entry':'Delete all '+meal+' entries',
   onPress:()=>{if(entry)handlers.onDelete(entry);else handlers.onDeleteAll();}}
 ];
 if(entry||!history)return actions;
 const past:MealAction={id:'history',title:pastMealTitle(meal),image:'clock.arrow.circlepath',Icon:History,
  accessibilityLabel:pastMealTitle(meal),onPress:history.onHistory};
 return history.hasEntries?[past,...actions]:[past];
}
