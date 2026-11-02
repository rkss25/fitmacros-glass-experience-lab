import type {Meal} from '../domain/types';

/** Apply the state requested by a native Toggle instead of blindly reversing
 * the last React value. Duplicate or delayed native events remain idempotent.
 * A single-choice menu must always retain one selected option.
 */
export function updateMealSelection(current:readonly Meal[],options:readonly Meal[],meal:Meal,
 nextSelected:boolean,multiple:boolean):Meal[]{
 if(!options.includes(meal))return [...current];
 if(!multiple)return [meal];
 if(nextSelected)return options.filter(value=>current.includes(value)||value===meal);
 return current.filter(value=>value!==meal);
}
