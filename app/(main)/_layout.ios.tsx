import React from 'react';
import {Slot} from 'expo-router';

/** Main route URLs stay unchanged. Persistent Shell controls own the approved
 * capsule and adjacent Plus; their material is true native iOS GlassView.
 * NativeTabs cannot guarantee the product's side-by-side 65/62pt geometry.
 */
export default function NativeMainTabLayout(){
 return <Slot/>;
}
