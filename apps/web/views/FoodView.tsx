'use client';
import {useMemo,useState} from 'react';
import {ArrowRight,Clock3,Plus,SlidersHorizontal,ChevronRight} from 'lucide-react';
import {foodArt} from '@fitmacros/mock-data';
import {useDemo} from '../components/DemoProvider';
import {Button,Eyebrow,FoodArt,Modal,Surface,Tag,SearchField,ServingStepper} from '../components/Primitives';
import type {Category,FoodDefinition} from '@fitmacros/domain/nutrition';
import {colors} from '@fitmacros/design';

const mealCategories:Category[]=['Breakfast','Lunch','Dinner','Snack'];
const macroInfo=[
 {key:'proteinG',label:'Protein',unit:'P',token:'protein'},
 {key:'carbsG',label:'Carbs',unit:'C',token:'carbs'},
 {key:'fatG',label:'Fats',unit:'F',token:'fats'},
] as const;
const nutritionNumber=(n:number)=>Number.isInteger(n)?String(n):n.toFixed(1);

export function FoodView({date,onNavigate,onAdd}:{date:string;onNavigate:(route:'manage-meals'|'auto-log')=>void;onAdd:()=>void}){
 const {ledger,dispatch,mode}=useDemo();
 const [query,setQuery]=useState('');
 const [selected,setSelected]=useState<string|null>(null);
 const [servings,setServings]=useState(1);
 const [category,setCategory]=useState<Category>('Lunch');
 const [confirmed,setConfirmed]=useState('');
 const list=useMemo(()=>{
  const term=query.trim().toLowerCase();
  return ledger.foods.filter(f=>f.name.toLowerCase().includes(term)||f.description.toLowerCase().includes(term));
 },[ledger.foods,query]);
 const recent=useMemo(()=>{
  const ids=[...new Set([...ledger.logs].reverse().map(l=>l.foodId))];
  return ids.map(id=>ledger.foods.find(f=>f.id===id)).filter((f):f is FoodDefinition=>Boolean(f)).slice(0,8);
 },[ledger.logs,ledger.foods]);
 const food=ledger.foods.find(f=>f.id===selected);
 const openFood=(id:string)=>{setSelected(id);setServings(1);setConfirmed('')};
 const log=()=>{
  if(!food||!Number.isFinite(servings)||servings<0.25||servings>100)return;
  try{
   dispatch({type:'LOG_FOOD',foodId:food.id,date,category,servings,time:'12:30'});
   setConfirmed(food.name+' logged for '+date);setSelected(null);
  }catch{setConfirmed('Could not log food. Please review the amount.');}
 };
 return <>
  <div className="title-row"><div><Eyebrow>YOUR FOOD SPACE</Eyebrow><h1>Eat well, effortlessly<span className="title-spark">.</span></h1><p className="page-subtitle">Find something familiar or capture something new.</p></div><Button onClick={onAdd} className="desktop-inline"><Plus size={17}/> AI logging</Button></div>
  <div className="food-tools"><SearchField value={query} onChange={setQuery} placeholder="Search your foods, meals, ingredients..." label="Search your food library"/></div>
  {recent.length>0?<section className="recent-section" aria-label="Recently logged foods">
    <div className="recent-heading"><div><Eyebrow>PICK UP WHERE YOU LEFT OFF</Eyebrow><h2>Recently logged</h2></div><span className="text-muted recent-hint">Swipe to explore <ChevronRight size={15}/></span></div>
    <div className="recent-carousel" tabIndex={0} role="region" aria-label="Horizontal recently logged foods">
     {recent.map(f=>{const art=foodArt[f.id]||{emoji:'🍽️',background:'#EDEDF5'};return <button type="button" key={f.id} className="recent-card" onClick={()=>openFood(f.id)} aria-label={'Quick log '+f.name}>
      <FoodArt id={f.name} emoji={art.emoji} background={art.background}/>
      <span className="recent-copy"><strong>{f.name}</strong><small>{f.calories} kcal · {f.servingLabel}</small></span><span className="recent-plus" aria-hidden="true"><Plus size={16}/></span>
     </button>})}
    </div>
   </section>:null}
  <Surface className="capture-promo"><div><span className="capture-label">FOUR SMART WAYS TO LOG</span><h2>More ways to log.</h2><p>Photo, barcode, voice or text. Each will lead to one fully editable AI Review—coming in Phase 6.</p><Button onClick={onAdd} variant="outline">Explore capture methods <ArrowRight size={16}/></Button></div><div className="capture-illustration" aria-hidden="true"><span>📸</span><span>🎙️</span><span>✍️</span><span>▥</span></div></Surface>
  <div className="section-heading"><div><Eyebrow>ONE BASE SERVING PER FOOD</Eyebrow><h2>Your food library</h2></div><Tag>{list.length} foods</Tag></div>
  {list.length===0?<Surface className="empty-diary"><h3>No matching foods</h3><p>Try another food or change the search above.</p></Surface>:
   <div className="food-grid">{list.map(f=>{const art=foodArt[f.id]||{emoji:'🍽️',background:'#EDEDF5'};return <div className="food-card" key={f.id}><FoodArt id={f.name} emoji={art.emoji} background={art.background}/><div className="food-card-copy"><h3>{f.name}</h3><p>{f.description}</p><span className="food-calories">{f.calories} kcal · {f.servingLabel}</span><div className="food-macros">
    {macroInfo.map(m=><span key={m.key} className="food-macro"><i style={{background:colors[mode][m.token]}}/>{m.unit} {nutritionNumber(f[m.key])}g</span>)}
   </div></div><button type="button" onClick={()=>openFood(f.id)} aria-label={'Log '+f.name} className="quick-add"><Plus size={19}/></button></div>})}</div>}
  <div className="more-tools"><button onClick={()=>onNavigate('manage-meals')} type="button"><SlidersHorizontal size={20}/><span><strong>Manage Meals</strong><small>Organize saved foods and meal combinations</small></span><ArrowRight size={17}/></button><button onClick={()=>onNavigate('auto-log')} type="button"><Clock3 size={20}/><span><strong>Auto-Log</strong><small>Recurring schedules with precise timings</small></span><ArrowRight size={17}/></button></div>
  {confirmed?<p role="status" className="inline-confirm">{confirmed}</p>:null}
  <Modal title="Quick log food" open={Boolean(food)} onClose={()=>setSelected(null)}>
   {food?<div className="log-composer">
    <div className="log-food-preview"><FoodArt id={food.name} emoji={(foodArt[food.id]||{emoji:'🍽️'}).emoji} background={(foodArt[food.id]||{background:'#EDEDF5'}).background}/><div><h3>{food.name}</h3><p>1 base serving · {food.servingLabel} · {food.calories} kcal</p></div></div>
    <div className="log-editor-label">How much did you have?</div>
    <ServingStepper value={servings} onChange={setServings}/>
    <div className="log-editor-label">When did you eat it?</div>
    <div className="meal-choice" role="group" aria-label="Meal category">
     {mealCategories.map(c=><button key={c} type="button" aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}
    </div>
    <div className="nutrition-review">
     <div className="nutrition-review-head"><span>NUTRITION FOR {nutritionNumber(servings)} {servings===1?'SERVING':'SERVINGS'}</span><strong>{nutritionNumber(Math.round(food.calories*servings*10)/10)} <small>kcal</small></strong></div>
     <div className="review-macro-grid">{macroInfo.map(m=><div key={m.key} className="review-macro">
      <span className="review-macro-label"><i style={{background:colors[mode][m.token]}}/>{m.label}</span>
      <strong>{nutritionNumber(Math.round(food[m.key]*servings*10)/10)} <small>g</small></strong>
     </div>)}</div>
    </div>
    <Button onClick={log} disabled={!Number.isFinite(servings)||servings<0.25||servings>100} className="full">Confirm & log <ArrowRight size={17}/></Button>
    <p className="modal-hint">This will be logged to {date}. Your food definition stays at one base serving.</p>
   </div>:null}
  </Modal>
 </>;
}
