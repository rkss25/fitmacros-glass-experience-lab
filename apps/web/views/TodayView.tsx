'use client';
import {useMemo} from 'react';
import {ArrowUpRight,CalendarDays,ChevronLeft,ChevronRight,Plus} from 'lucide-react';
import {selectToday,shiftDay} from '@fitmacros/mock-data';
import {colors} from '@fitmacros/design';
import {useDemo} from '../components/DemoProvider';
import {Button,ProgressRing,Surface} from '../components/Primitives';
import {FoodEntry,MEAL_LABELS} from '../components/NutritionUI';

const mealIcon={Breakfast:'🌤️',Lunch:'☀️',Dinner:'🌙',Snack:'🍓'} as const;
export function TodayView({date,setDate,onAdd,onNavigate}:{date:string;setDate:(s:string)=>void;onAdd:()=>void;onNavigate:(r:'food'|'insights'|'adjustment')=>void}){
 const {ledger,dispatch,mode}=useDemo();
 const day=useMemo(()=>selectToday(ledger,date),[ledger,date]);
 const target=ledger.targets;
 const label=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
 const remaining=target.calories-day.totals.calories;
 const macros=([
  {key:'proteinG',name:'Protein',target:target.proteinG,color:colors[mode].protein},
  {key:'carbsG',name:'Carbs',target:target.carbsG,color:colors[mode].carbs},
  {key:'fatG',name:'Fats',target:target.fatG,color:colors[mode].fats}
 ] as const);
 return <>
  <div className="title-row"><h1>Today<span className="title-spark">.</span></h1><Button variant="ghost" className="desktop-inline" onClick={()=>onNavigate('insights')}>Insights <ArrowUpRight size={17}/></Button></div>
  <div className="date-switcher" aria-label="Diary date">
   <button type="button" aria-label="Previous day" onClick={()=>setDate(shiftDay(date,-1))}><ChevronLeft size={19}/></button>
   <div className="date-text"><CalendarDays size={17}/><strong>{label}</strong>{date===ledger.anchor?<span className="selected-day">Today</span>:null}</div>
   <button type="button" aria-label="Next day" onClick={()=>setDate(shiftDay(date,1))}><ChevronRight size={19}/></button>
   {date!==ledger.anchor?<button type="button" className="jump-today" onClick={()=>setDate(ledger.anchor)}>Back to today</button>:null}
  </div>
  <div className="today-grid">
   <Surface className="energy-card">
    <div className="card-heading"><h2>Calories</h2><span className="energy-goal">Goal {target.calories.toLocaleString()}</span></div>
    <div className="energy-body">
     <ProgressRing value={day.totals.calories} target={target.calories}><span>CONSUMED</span><strong>{Math.round(day.totals.calories).toLocaleString()}</strong><small>kcal</small></ProgressRing>
     <div className="energy-detail"><span className="detail-kicker">{remaining>=0?'Remaining':'Over goal'}</span>
      <strong>{Math.abs(Math.round(remaining)).toLocaleString()}<small> kcal</small></strong>
      <div className="energy-goal-track"><span style={{width:Math.min(100,Math.max(0,100*day.totals.calories/target.calories))+'%'}}/></div>
      <small>{Math.round(100*day.totals.calories/target.calories)}% of daily goal</small>
     </div>
    </div>
   </Surface>
   <Surface className="macro-card"><div className="card-heading"><h2>Macros</h2><span className="energy-goal">Daily targets</span></div>
    <div className="macro-list">{macros.map(m=><div className="macro-line" key={m.key}>
     <div className="macro-caption"><span className="macro-dot" style={{background:m.color}}/>{m.name}<strong>{Math.round(day.totals[m.key])}<small> / {m.target}g</small></strong></div>
     <div className="progress-track"><span style={{background:m.color,width:(m.target>0?Math.min(100,day.totals[m.key]/m.target*100):0)+'%'}}/></div>
    </div>)}</div>
   </Surface>
  </div>
  <div className="section-heading"><h2>Food diary <span className="count-bubble">{day.logs.length}</span></h2><Button onClick={onAdd}><Plus size={18}/> Add food</Button></div>
  {day.logs.length===0?
   <Surface className="empty-diary"><div className="empty-glyph" aria-hidden="true">🥑</div><h3>A fresh start</h3><p>No food logged for this day.</p><Button variant="outline" onClick={()=>onNavigate('food')}>Browse foods</Button></Surface>:
   <div className="diary-groups">{MEAL_LABELS.map(category=>{
    const entries=day.mealGroups[category];if(entries.length===0)return null;
    const kcal=entries.reduce((sum,entry)=>sum+entry.calories,0);
    return <Surface className="meal-group" key={category}>
     <div className="meal-heading"><div><span className="meal-emoji" aria-hidden="true">{mealIcon[category]}</span><h3>{category}</h3><span className="meal-count">{entries.length}</span></div><strong>{Math.round(kcal)} kcal</strong></div>
     {entries.map(log=><FoodEntry key={log.id} variant="diary" food={log} foodId={log.foodId} detail={log.servings+' × '+log.servingLabel+' · '+log.time} actionType="remove" actionLabel={'Remove '+log.name} onAction={()=>dispatch({type:'DELETE_LOG',id:log.id})}/>)}
    </Surface>;
   })}</div>}
   <div className="under-diary"><Button variant="ghost" onClick={()=>onNavigate('adjustment')}>Adjust a past day <ArrowUpRight size={16}/></Button></div>
 </>;
}
