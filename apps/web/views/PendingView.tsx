'use client';
import {ArrowLeft,ArrowUpRight,CalendarDays,Clock3,Layers3,Settings2,TrendingUp} from 'lucide-react';
import {Button,Eyebrow,Surface,Tag} from '../components/Primitives';
import type {Route} from '../components/Navigation';
const map={
 'simulator':{name:'Simulator',tag:'Phase 8',desc:'Explore what-if scenarios, adjust your goals, and export matching reports.',icon:TrendingUp},
 'adjustment':{name:'Adjustment',tag:'Phase 7',desc:'Fine-tune historical food records and daily totals in one dedicated place.',icon:CalendarDays},
 'auto-log':{name:'Auto-Log',tag:'Phase 7',desc:'Schedule repeat foods with their own times, quantities and meal categories.',icon:Clock3},
 'manage-meals':{name:'Manage Meals',tag:'Phase 5',desc:'Organize saved foods, reusable meals, favorites and food definitions.',icon:Layers3},
 'settings':{name:'Settings',tag:'Phase 9',desc:'Your profile, targets, preferences, notifications and subscriptions.',icon:Settings2}
} as const;
export function PendingView({route,onBack}:{route:Exclude<Route,'today'|'food'|'insights'|'more'>;onBack:()=>void}){
 const item=map[route];return <><Button variant="ghost" onClick={onBack}><ArrowLeft size={18}/> Back to More</Button><div className="pending-hero"><div className="pending-icon"><item.icon size={34}/></div><h1>{item.name}<span className="title-spark">.</span></h1><p>{item.desc}</p><Tag>Preview only · not available yet</Tag></div></>;
}
