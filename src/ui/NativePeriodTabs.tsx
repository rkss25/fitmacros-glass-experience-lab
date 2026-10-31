import React from 'react';

/** Only iOS imports NativePeriodTabs. Other platforms retain their existing
 * period selection UI in MetricDetail.
 */
export function NativePeriodTabs(_props:{
 items:readonly string[];selectedIndex:number;onSelect:(index:number)=>void;testID?:string
}){return null;}
