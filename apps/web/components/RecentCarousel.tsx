'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Plus} from 'lucide-react';
import type {FoodDefinition} from '@fitmacros/domain/nutrition';
import {foodArt} from '@fitmacros/mock-data';
import {FoodArt} from './Primitives';
import {NutritionFacts} from './NutritionUI';

/** Discoverable, keyboard-operable recent food scroller. Actual ledger history only. */
export function RecentCarousel({foods,onPick}:{foods:FoodDefinition[];onPick:(id:string)=>void}){
 const track=useRef<HTMLDivElement>(null);
 const [edges,setEdges]=useState({start:true,end:false});
 const update=useCallback(()=>{
  const el=track.current;if(!el)return;
  setEdges({start:el.scrollLeft<=3,end:el.scrollLeft+el.clientWidth>=el.scrollWidth-3});
 },[]);
 useEffect(()=>{
  update();
  const el=track.current;
  if(!el)return;
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(update):null;
  observer?.observe(el);
  window.addEventListener('resize',update);
  return()=>{observer?.disconnect();window.removeEventListener('resize',update)};
 },[update,foods]);
 const move=(direction:-1|1)=>{
  const el=track.current;if(!el)return;
  const card=el.querySelector<HTMLElement>('.recent-card');
  el.scrollBy({left:direction*((card?.offsetWidth||258)+14),behavior:'smooth'});
 };
 return <section className="recent-section" aria-label="Recently logged foods">
  <div className="recent-heading"><h2>Recent</h2><div className="carousel-controls">
   <button type="button" aria-label="Previous recent foods" disabled={edges.start} onClick={()=>move(-1)}><ChevronLeft size={19}/></button>
   <button type="button" aria-label="Next recent foods" disabled={edges.end} onClick={()=>move(1)}><ChevronRight size={19}/></button>
  </div></div>
  <div className="recent-carousel" ref={track} role="region" tabIndex={0} aria-label="Recent foods, scroll horizontally" onScroll={update} onKeyDown={event=>{if(event.target!==event.currentTarget)return;if(event.key==='ArrowRight'){event.preventDefault();move(1)}if(event.key==='ArrowLeft'){event.preventDefault();move(-1)}}}>
   {foods.map(food=>{const art=foodArt[food.id]||{emoji:'🍽️',background:'#EEEDE6'};
    return <button className="recent-card" type="button" key={food.id} onClick={()=>onPick(food.id)} aria-label={'Quick log '+food.name}>
     <div className="recent-art"><FoodArt id={food.name} emoji={art.emoji} background={art.background}/></div>
     <div className="recent-copy"><strong>{food.name}</strong><NutritionFacts nutrition={food}/></div>
     <span className="recent-plus" aria-hidden="true"><Plus size={17}/></span>
    </button>})}
  </div>
 </section>;
}
