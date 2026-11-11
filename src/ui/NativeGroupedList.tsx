import type {NativeGroupSection} from './NativeGroupedList.types';
/** Only iOS mounts this renderer; non-iOS keeps its established grouped pages. */
export function NativeGroupedList(_props:{sections:readonly NativeGroupSection[]}){return null;}
