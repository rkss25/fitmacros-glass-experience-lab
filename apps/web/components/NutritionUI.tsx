'use client';
import type {ReactNode} from 'react';
import {Plus, Trash2} from 'lucide-react';
import type {Nutrition, Category} from '@fitmacros/domain/nutrition';
import {foodArt} from '@fitmacros/mock-data';
import {FoodArt} from './Primitives';

export function nutritionNumber(value:number):string {
 return Number.isInteger(value) ? String(value) : value.toFixed(1);
}
const macros=[
 {key:'proteinG',short:'P',name:'Protein',token:'protein'},
 {key:'carbsG',short:'C',name:'Carbs',token:'carbs'},
 {key:'fatG',short:'F',name:'Fats',token:'fats'}
] as const;

/** Canonical visual presentation for both food definitions and immutable log snapshots. */
export function NutritionFacts({nutrition,variant='compact',calories=true}:{
 nutrition:Nutrition;variant?:'compact'|'detailed';calories?:boolean
}){
 return <div className={'nutrition-facts '+variant} aria-label={'Nutrition: '+nutritionNumber(nutrition.calories)+' calories, '+nutritionNumber(nutrition.proteinG)+' grams protein, '+nutritionNumber(nutrition.carbsG)+' grams carbs, '+nutritionNumber(nutrition.fatG)+' grams fat'}>
  {calories?<span className="nutrition-energy"><strong>{nutritionNumber(nutrition.calories)}</strong><span>kcal</span></span>:null}
  <div className="nutrition-macros">
   {macros.map(m=><span className={'nutrition-macro '+m.token} key={m.key} title={m.name}>
    <i className="nutrition-dot" aria-hidden="true"/>
    {variant==='detailed'?<span>{m.name}</span>:<span>{m.short}</span>}
    <strong>{nutritionNumber(nutrition[m.key])}<small>g</small></strong>
   </span>)}
  </div>
 </div>;
}

type FoodRow={name:string;description?:string;servingLabel:string}&Nutrition;
export function FoodEntry({food,foodId,variant,detail,onAction,actionLabel,actionType='add'}:{
 food:FoodRow;foodId:string;variant:'library'|'diary';detail?:string;
 onAction:()=>void;actionLabel:string;actionType?:'add'|'remove'
}){
 const art=foodArt[foodId]||{emoji:'🍽️',background:'#EEEDE6'};
 return <article className={'food-entry '+variant}>
  <FoodArt id={food.name} emoji={art.emoji} background={art.background}/>
  <div className="food-entry-content">
   <div className="food-entry-heading"><strong>{food.name}</strong>{detail?<span>{detail}</span>:null}</div>
   {variant==='library' && food.description?<p>{food.description}</p>:null}
   <div className="food-entry-serving">{variant==='library'?food.servingLabel:null}</div>
   <NutritionFacts nutrition={food}/>
  </div>
  <button type="button" className={'food-entry-action '+actionType} aria-label={actionLabel} title={actionLabel} onClick={onAction}>
   {actionType==='add'?<Plus size={19}/>:<Trash2 size={16}/>}
  </button>
 </article>;
}

export const MEAL_LABELS:Category[]=['Breakfast','Lunch','Dinner','Snack'];
export function MealCategoryPicker({value,onChange}:{value:Category;onChange:(category:Category)=>void}){
 return <div className="meal-choice" role="group" aria-label="Meal category">
  {MEAL_LABELS.map(category=><button key={category} type="button" aria-pressed={category===value} className={category===value?'active':''} onClick={()=>onChange(category)}>{category}</button>)}
 </div>;
}
