'use client';
import {useEffect,useRef,type ButtonHTMLAttributes,type HTMLAttributes,type ReactNode} from 'react';
import {X} from 'lucide-react';
export function Button({variant='primary',className='',children,...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'primary'|'quiet'|'outline'|'ghost';children:ReactNode}){
 return <button {...props} className={'ui-button '+variant+' '+className}>{children}</button>;
}
export function Surface({children,className='',...props}:HTMLAttributes<HTMLElement>&{children:ReactNode}){
 return <section {...props} className={'ui-surface '+className}>{children}</section>;
}
export function Eyebrow({children}:{children:ReactNode}){return <span className="eyebrow">{children}</span>}
export function Tag({children,tone='neutral'}:{children:ReactNode;tone?:'neutral'|'accent'|'warn'}){
 return <span className={'ui-tag '+tone}>{children}</span>;
}
export function Modal({open,onClose,title,children}:{open:boolean;onClose:()=>void;title:string;children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 const closer=useRef<HTMLButtonElement>(null);
 const closeRef=useRef(onClose);
 closeRef.current=onClose;
 useEffect(()=>{
  if(!open)return;
  const prior=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const saved=document.body.style.overflow;
  document.body.style.overflow='hidden';
  closer.current?.focus();
  const handle=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){event.preventDefault();event.stopPropagation();closeRef.current();return;}
   if(event.key!=='Tab'||!root.current)return;
   const eligible=Array.from(root.current.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')).filter(el=>el.getClientRects().length>0);
   if(!eligible.length)return;
   const first=eligible[0],last=eligible[eligible.length-1];
   if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
   else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
  };
  document.addEventListener('keydown',handle);
  return()=>{document.removeEventListener('keydown',handle);document.body.style.overflow=saved;prior?.focus()};
 },[open]);
 if(!open)return null;
 return <div className="ui-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}>
  <div role="dialog" aria-modal="true" aria-label={title} className="ui-dialog" ref={root}>
   <header><div><span className="eyebrow">FITMACROS · EXPERIENCE LAB</span><h2>{title}</h2></div><button type="button" ref={closer} className="icon-button" aria-label="Close" onClick={onClose}><X size={19}/></button></header>
   {children}
  </div>
 </div>;
}
export function FoodArt({id,emoji,background}:{id:string;emoji:string;background:string}){
 return <div className="food-art" style={{background}} role="img" aria-label={id+' illustration'}><span>{emoji}</span></div>;
}
export function MetricTile({name,value,unit,color,progress}:{name:string;value:number;unit:string;color:string;progress?:number}){
 return <div className="metric-tile" style={{borderTopColor:color}}>
  <div className="metric-top"><span className="metric-orb" style={{background:color}}/><span>{name}</span></div>
  <div className="metric-amount">{Math.round(value).toLocaleString()}<small>{unit}</small></div>
  {progress!==undefined?<div className="metric-progress"><span style={{background:color,width:Math.max(0,Math.min(100,progress))+'%'}}/></div>:null}
 </div>;
}

export function SearchField({value,onChange,placeholder='Search...',label='Search'}:{value:string;onChange:(value:string)=>void;placeholder?:string;label?:string}){
 return <div className="searchbox"><span aria-hidden="true" className="search-icon">⌕</span><input type="search" aria-label={label} placeholder={placeholder} value={value} onChange={event=>onChange(event.target.value)} /></div>;
}
export function SegmentedControl<T extends string>({value,options,onChange,label}:{value:T;options:readonly {value:T;label:string}[];onChange:(next:T)=>void;label:string}){
 return <div className="filter-switch" role="group" aria-label={label}>{options.map(o=><button key={o.value} type="button" className={o.value===value?'active':''} aria-pressed={o.value===value} onClick={()=>onChange(o.value)}>{o.label}</button>)}</div>;
}
export function ProgressRing({value,target,children}:{value:number;target:number;children:ReactNode}){
 const percent=target>0?Math.min(100,Math.max(0,(value/target)*100)):0;
 return <div className="calorie-ring" role="img" aria-label={Math.round(value)+' of '+Math.round(target)+' calories'} style={{background:'conic-gradient(var(--fm-calories) '+percent+'%, var(--fm-raised) 0%)'}}><div className="ring-inner" aria-hidden="true">{children}</div></div>;
}
