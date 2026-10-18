'use client';
import type {ButtonHTMLAttributes,HTMLAttributes,ReactNode} from 'react';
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
 if(!open)return null;
 return <div className="ui-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}>
  <div role="dialog" aria-modal="true" aria-label={title} className="ui-dialog">
   <header><div><span className="eyebrow">FITMACROS · EXPERIENCE LAB</span><h2>{title}</h2></div><button type="button" className="icon-button" aria-label="Close" onClick={onClose}><X size={19}/></button></header>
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
