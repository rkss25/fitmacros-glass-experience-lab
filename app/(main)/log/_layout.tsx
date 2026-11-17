import {Slot} from 'expo-router';

/** Stable native Search-role tab route boundary with no additional navigator,
 * header or search field. The approved Log Food screen owns its own header,
 * and all search input remains in the single LoggingProvider quick-search dock.
 */
export default function LogFoodTabLayout(){
 return <Slot/>;
}
