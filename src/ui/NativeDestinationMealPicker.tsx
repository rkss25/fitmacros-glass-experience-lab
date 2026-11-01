import type {Meal} from '../domain/types';
type Props={selectedTitle:string;selectedMeals:Meal[];options:readonly Meal[];
 multiple:boolean;onSelect:(meal:Meal)=>void};
/** Web/PWA/Android keep their established anchored React Native selector. */
export function NativeDestinationMealPicker(props:Props){void props;return null;}
