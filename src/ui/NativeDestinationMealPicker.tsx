import type {Meal} from '../domain/types';
type Props={visible:boolean;open:boolean;onOpenChange:(open:boolean)=>void;
 selectedTitle:string;selectedMeals:Meal[];options:readonly Meal[];
 multiple:boolean;onSelect:(meal:Meal)=>void};
/** Only iOS uses the native popover; other platforms keep anchored FloatingModal. */
export function NativeDestinationMealPicker(props:Props){void props;return null;}
