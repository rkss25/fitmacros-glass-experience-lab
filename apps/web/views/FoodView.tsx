'use client';
import {useMemo,useState} from 'react';
import {ArrowRight,Clock3,Plus,SlidersHorizontal} from 'lucide-react';
import {foodArt} from '@fitmacros/mock-data';
import {scaleNutrition} from '@fitmacros/domain/nutrition';
import {useDemo} from '../components/DemoProvider';
import {Button,FoodArt,Modal,SearchField,ServingStepper,Surface} from '../components/Primitives';
import {FoodEntry,MealCategoryPicker,NutritionFacts,nutritionNumber} from '../components/NutritionUI';
import {RecentCarousel} from '../components/RecentCarousel';
import type {Category,FoodDefinition} from '@fitmacros/domain/nutrition';

export function FoodView({date,onNavigate,onAdd}:{date:string;onNavigate:(route:'manage-meals'|'auto-log')=>void;onAdd:()=>void}){
 const {ledger,dispatch}=useDemo();
 const [query,setQuery]=useState('');
 const [selected,setSelected]=useState<string|null>(null);
 const [servings,setServings]=useState(1);
 const [category,setCategory]=useState<Category>('Lunch');
 const [confirmed,setConfirmed]=useState('');
 const foods=useMemo(()=>{
  const term=query.trim().toLowerCase();
  return ledger.foods.filter(food=>food.name.toLowerCase().includes(term)||food.description.toLowerCase().includes(term));
 },[ledger.foods,query]);
 const recent=useMemo(()=>{
  const ids=[...new Set([...ledger.logs].reverse().map(log=>log.foodId))];
  return ids.map(id=>ledger.foods.find(f=>f.id===id)).filter((f):f is FoodDefinition=>Boolean(f)).slice(0,8);
 },[ledger.logs,ledger.foods]);
 const food=ledger.foods.find(f=>f.id===selected);
 const nutrition=food?scaleNutrition(food,servings):null;
 const openFood=(id:string)=>{setSelected(id);setServings(1);setConfirmed('');};
 const log=()=>{
  if(!food||!Number.isFinite(servings)||servings<0.25||servings>100)return;
  try{
   dispatch({type:'LOG_FOOD',foodId:food.id,date,category,servings,time:'12:30'});
   setConfirmed(food.name+' added to your diary');setSelected(null);
  }catch{setConfirmed('Unable to log food. Please check the amount.');}
 };
 return <>
  <div className="title-row"><h1>Food<span className="title-spark">.</span></h1><Button className="desktop-inline" onClick={onAdd}><Plus size={17}/> AI log</Button></div>
  <div className="food-tools"><SearchField value={query} onChange={setQuery} placeholder="Search foods or ingredients" label="Search your food library"/></div>
  {!query && recent.length>0?<RecentCarousel foods={recent} onPick={openFood}/>:null}
  <div className="section-heading food-list-heading"><h2>{query?'Search results':'Your library'}</h2><span className="library-count">{foods.length} foods</span></div>
  {foods.length===0?<Surface className="empty-diary"><h3>No matches</h3><p>Try a different food or ingredient.</p></Surface>:
   <div className="food-grid">{foods.map(food=><FoodEntry key={food.id} food={food} foodId={food.id} variant="library" onAction={()=>openFood(food.id)} actionLabel={'Quick log '+food.name}/>)}</div>}
  <div className="capture-rail"><div><h2>Log your way</h2><span>Photo · Barcode · Voice · Text</span></div><Button variant="outline" onClick={onAdd}>Explore <ArrowRight size={16}/></Button></div>
  <div className="more-tools"><button onClick={()=>onNavigate('manage-meals')} type="button"><SlidersHorizontal size={20}/><span><strong>Manage Meals</strong><small>Saved meals & combinations</small></span><ArrowRight size={17}/></button><button onClick={()=>onNavigate('auto-log')} type="button"><Clock3 size={20}/><span><strong>Auto-Log</strong><small>Recurring food schedules</small></span><ArrowRight size={17}/></button></div>
  {confirmed?<p role="status" className="inline-confirm">{confirmed}</p>:null}
  <Modal title="Quick log" open={Boolean(food)} onClose={()=>setSelected(null)}>
   {food && nutrition?<div className="log-composer">
    <div className="log-food-preview"><FoodArt id={food.name} emoji={(foodArt[food.id]||{emoji:'🍽️'}).emoji} background={(foodArt[food.id]||{background:'#EEEDE6'}).background}/><div><h3>{food.name}</h3><p>{food.servingLabel} · {nutritionNumber(food.calories)} kcal / serving</p></div></div>
    <div className="log-editor-label">Servings</div>
    <ServingStepper value={servings} onChange={setServings}/>
    <div className="log-editor-label">Meal</div>
    <MealCategoryPicker value={category} onChange={setCategory}/>
    <div className="nutrition-review"><NutritionFacts nutrition={nutrition} variant="detailed"/></div>
    <Button onClick={log} disabled={!Number.isFinite(servings)||servings<0.25||servings>100} className="full">Confirm & log <ArrowRight size={17}/></Button>
    <p className="modal-hint">{date} · Saved to this browser only</p>
   </div>:null}
  </Modal>
 </>;
}
