'use client';
import {useEffect,useRef,type ButtonHTMLAttributes,type HTMLAttributes,type ReactNode} from 'react';
import {Minus,Plus,Search,X} from 'lucide-react';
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
  const oldModalFlag=document.body.dataset.modalOpen;
  document.body.dataset.modalOpen='true';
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
  return()=>{document.removeEventListener('keydown',handle);document.body.style.overflow=saved;
   if(oldModalFlag===undefined)delete document.body.dataset.modalOpen;else document.body.dataset.modalOpen=oldModalFlag;
   prior?.focus()};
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
 return <div className="searchbox">
  <Search className="search-icon" size={21} aria-hidden="true"/>
  <input type="search" enterKeyHint="search" aria-label={label} placeholder={placeholder} value={value} onChange={event=>onChange(event.target.value)}/>
  {value.length>0?<button type="button" className="search-clear" aria-label="Clear search" onClick={()=>onChange('')}><X size={19}/></button>:null}
 </div>;
}
export function ServingStepper({value,onChange,min=0.25,max=100,step=0.25}:{value:number;onChange:(next:number)=>void;min?:number;max?:number;step?:number}){
 const change=(direction:-1|1)=>onChange(Math.min(max,Math.max(min,Math.round((value+direction*step)*100)/100)));
 return <div className="serving-stepper" role="group" aria-label="Serving quantity">
  <button type="button" aria-label="Remove 0.25 servings" disabled={value<=min} onClick={()=>change(-1)}><Minus size={20}/></button>
  <div className="stepper-value"><strong>{Number.isInteger(value)?value.toFixed(0):value.toFixed(2).replace(/0$/,'')}</strong><small>servings</small></div>
  <button type="button" aria-label="Add 0.25 servings" disabled={value>=max} onClick={()=>change(1)}><Plus size={20}/></button>
 </div>;
}
export function SegmentedControl<T extends string>({value,options,onChange,label}:{value:T;options:readonly {value:T;label:string}[];onChange:(next:T)=>void;label:string}){
 return <div className="filter-switch" role="group" aria-label={label}>{options.map(o=><button key={o.value} type="button" className={o.value===value?'active':''} aria-pressed={o.value===value} onClick={()=>onChange(o.value)}>{o.label}</button>)}</div>;
}
export function ProgressRing({value,target,children}:{value:number;target:number;children:ReactNode}){
 const percent=target>0?Math.min(100,Math.max(0,(value/target)*100)):0;
 return <div className="calorie-ring" role="img" aria-label={Math.round(value)+' of '+Math.round(target)+' calories'} style={{background:'conic-gradient(var(--fm-calories) '+percent+'%, var(--fm-raised) 0%)'}}><div className="ring-inner" aria-hidden="true">{children}</div></div>;
}
