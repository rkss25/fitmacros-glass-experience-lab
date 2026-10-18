'use client';
import {useMemo,useState} from 'react';
import {ArrowRight,Clock3,Heart,Plus,Search,SlidersHorizontal} from 'lucide-react';
import {foodArt} from '@fitmacros/mock-data';
import {useDemo} from '../components/DemoProvider';
import {Button,Eyebrow,FoodArt,Modal,Surface,Tag} from '../components/Primitives';
import type {Category} from '@fitmacros/domain/nutrition';
export function FoodView({date,onNavigate,onAdd}:{date:string;onNavigate:(route:'manage-meals'|'auto-log')=>void;onAdd:()=>void}){
 const {ledger,dispatch}=useDemo();
 const [query,setQuery]=useState('');
 const [filter,setFilter]=useState<'all'|'recent'>('all');
 const [selected,setSelected]=useState<string|null>(null);
 const [servings,setServings]=useState(1);
 const [category,setCategory]=useState<Category>('Lunch');
 const [confirmed,setConfirmed]=useState('');
 const list=useMemo(()=>{
  const term=query.trim().toLowerCase();let foods=ledger.foods.filter(f=>f.name.toLowerCase().includes(term)||f.description.toLowerCase().includes(term));
  if(filter==='recent'){const ids=[...new Set([...ledger.logs].reverse().map(l=>l.foodId))];foods=foods.filter(f=>ids.includes(f.id)).sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));}
  return foods;
 },[ledger,query,filter]);
 const food=ledger.foods.find(f=>f.id===selected);
 const log=()=>{if(!food||!Number.isFinite(servings)||servings<=0)return;
  try{dispatch({type:'LOG_FOOD',foodId:food.id,date,category,servings,time:'12:30'});setConfirmed(food.name+' logged for '+date);setSelected(null);}catch{setConfirmed('Could not log food. Please review the amount.');}
 };
 return <>
  <div className="title-row"><div><Eyebrow>YOUR FOOD SPACE</Eyebrow><h1>Eat well, effortlessly<span className="title-spark">.</span></h1><p className="page-subtitle">Find something familiar or capture something new.</p></div><Button onClick={onAdd} className="desktop-inline"><Plus size={17}/> AI logging</Button></div>
  <Surface className="capture-promo"><div><span className="capture-label">FAST. FLEXIBLE. YOUR WAY.</span><h2>More ways to log.</h2><p>Photo, barcode, voice or text—four ways to describe your food. The new editable AI Review experience is coming in Phase 6.</p><Button onClick={onAdd} variant="outline">Explore capture methods <ArrowRight size={16}/></Button></div><div className="capture-illustration" aria-hidden="true"><span>📸</span><span>🎙️</span><span>✍️</span><span>▥</span></div></Surface>
  <div className="food-tools"><div className="searchbox"><Search size={18}/><input aria-label="Search foods" placeholder="Search foods, ingredients..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="filter-switch"><button className={filter==='all'?'active':''} type="button" onClick={()=>setFilter('all')}>All foods</button><button className={filter==='recent'?'active':''} type="button" onClick={()=>setFilter('recent')}><Clock3 size={15}/> Recent</button></div></div>
  <div className="section-heading"><div><Eyebrow>ONE BASE SERVING PER FOOD</Eyebrow><h2>Your food library</h2></div><Tag>{list.length} foods</Tag></div>
  {list.length===0?<Surface className="empty-diary"><h3>Nothing found</h3><p>Try searching for a different food or switch to All foods.</p><Button variant="outline" onClick={()=>{setQuery('');setFilter('all')}}>Clear search</Button></Surface>:
  <div className="food-grid">{list.map(f=>{const art=foodArt[f.id]||{emoji:'🍽️',background:'#EDEDF5'};return <div className="food-card" key={f.id}><FoodArt id={f.name} emoji={art.emoji} background={art.background}/><div className="food-card-copy"><h3>{f.name}</h3><p>{f.description}</p><span>{f.calories} kcal · {f.proteinG}g protein · {f.servingLabel}</span></div><button type="button" onClick={()=>{setSelected(f.id);setServings(1);setConfirmed('')}} aria-label={'Log '+f.name} className="quick-add"><Plus size={19}/></button></div>})}</div>}
  <div className="more-tools"><button onClick={()=>onNavigate('manage-meals')} type="button"><SlidersHorizontal size={20}/><span><strong>Manage Meals</strong><small>Organize saved foods and meal combinations</small></span><ArrowRight size={17}/></button><button onClick={()=>onNavigate('auto-log')} type="button"><Clock3 size={20}/><span><strong>Auto-Log</strong><small>Recurring schedules with precise timings</small></span><ArrowRight size={17}/></button></div>
  {confirmed?<p role="status" className="inline-confirm">{confirmed}</p>:null}
  <Modal title="Quick log food" open={Boolean(food)} onClose={()=>setSelected(null)}>
   {food?<div className="log-composer"><div className="log-food-preview"><FoodArt id={food.name} emoji={(foodArt[food.id]||{emoji:'🍽️'}).emoji} background={(foodArt[food.id]||{background:'#EDEDF5'}).background}/><div><h3>{food.name}</h3><p>Per one serving · {food.servingLabel} · {food.calories} kcal</p></div></div><div className="log-form"><label>Servings<input type="number" step="0.25" min="0.25" value={servings} onChange={e=>setServings(Number(e.target.value))}/></label><label>Meal category<select value={category} onChange={e=>setCategory(e.target.value as Category)}>{(['Breakfast','Lunch','Dinner','Snack'] as const).map(c=><option key={c}>{c}</option>)}</select></label></div><div className="log-estimate"><span>Estimated total</span><strong>{Math.round(food.calories*servings)||0} kcal</strong></div><Button onClick={log} disabled={!Number.isFinite(servings)||servings<=0} className="full">Confirm & log <ArrowRight size={17}/></Button><p className="modal-hint">Logged to {date}. The food definition stays at one base serving.</p></div>:null}
  </Modal>
 </>;
}
