'use client';
import {Activity,CalendarDays,ChevronRight,Clock3,Flame,Home,Layers3,Menu,Plus,Search,Settings2,SlidersHorizontal,Utensils,ChartNoAxesCombined,X,type LucideIcon} from 'lucide-react';
import type {ReactNode} from 'react';
export type Route='today'|'food'|'insights'|'more'|'simulator'|'adjustment'|'auto-log'|'manage-meals'|'settings';
export const NAV_ITEMS:{route:Route;name:string;icon:LucideIcon}[]=[
 {route:'today',name:'Today',icon:Home},{route:'food',name:'Food',icon:Utensils},
 {route:'insights',name:'Insights',icon:ChartNoAxesCombined},{route:'more',name:'More',icon:Menu}
];
export const SECONDARY:{route:Route;name:string;description:string;icon:LucideIcon}[]=[
 {route:'simulator',name:'Simulator',description:'Explore your what-if journey',icon:Activity},
 {route:'adjustment',name:'Adjustment',description:'Correct historical days',icon:CalendarDays},
 {route:'auto-log',name:'Auto-Log',description:'Schedule food automatically',icon:Clock3},
 {route:'manage-meals',name:'Manage Meals',description:'Your saved foods and meals',icon:Layers3},
 {route:'settings',name:'Appearance',description:'Theme and demo settings',icon:Settings2},
];
export function Brand(){return <div className="brand"><span className="brand-symbol" aria-hidden="true"><Flame size={23} strokeWidth={2.7}/></span><span className="brand-text">fit<span>macros</span><small>EXPERIENCE LAB</small></span></div>}
export function Navigation({route,onNavigate,onAdd}:{route:Route;onNavigate:(route:Route)=>void;onAdd:()=>void}){
 return <>
  <aside className="sidebar">
   <Brand/>
   <div className="sidebar-section">YOUR SPACE</div>
   <nav className="sidebar-links" aria-label="Main navigation">
    {NAV_ITEMS.filter(item=>item.route!=='more').map(item=><button type="button" key={item.route} className={'nav-link '+(route===item.route?'active':'')} aria-current={route===item.route?'page':undefined} onClick={()=>onNavigate(item.route)}><item.icon size={19}/>{item.name}{route===item.route?<span className="nav-active-dot"/>:null}</button>)}
    <button type="button" className="nav-link add-side" onClick={onAdd}><Plus size={19}/> Add food</button>
   </nav>
   <div className="sidebar-section secondary-section">PLAN & ORGANIZE</div>
   <nav className="sidebar-links" aria-label="Tools">
    {SECONDARY.map(item=><button type="button" key={item.route} className={'nav-link '+(route===item.route?'active':'')} onClick={()=>onNavigate(item.route)}><item.icon size={19}/>{item.name}</button>)}
   </nav>
   <div className="sidebar-end"><span className="status-pulse"/> Mock data · Private preview</div>
  </aside>
  <nav className="mobile-nav" aria-label="Bottom navigation">
   <button className={route==='today'?'active':''} type="button" onClick={()=>onNavigate('today')} aria-label="Today" aria-current={route==='today'?'page':undefined}><Home size={21}/><span>Today</span></button>
   <button className={route==='food'?'active':''} type="button" onClick={()=>onNavigate('food')} aria-label="Food" aria-current={route==='food'?'page':undefined}><Utensils size={21}/><span>Food</span></button>
   <button type="button" className="mobile-add" onClick={onAdd} aria-label="Open add actions"><Plus size={25}/></button>
   <button className={route==='insights'?'active':''} type="button" onClick={()=>onNavigate('insights')} aria-label="Insights" aria-current={route==='insights'?'page':undefined}><ChartNoAxesCombined size={21}/><span>Insights</span></button>
   <button className={route==='more'||SECONDARY.some(s=>s.route===route)?'active':''} type="button" onClick={()=>onNavigate('more')} aria-label="More"><Menu size={21}/><span>More</span></button>
  </nav>
 </>;
}
export function Topbar({children}:{children:ReactNode}){return <header className="topbar">{children}</header>}
