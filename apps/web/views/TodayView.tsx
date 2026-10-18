'use client';
import {useMemo} from 'react';
import {ArrowRight,CalendarDays,ChevronLeft,ChevronRight,Plus,Trash2,TrendingUp} from 'lucide-react';
import {selectToday,foodArt,shiftDay} from '@fitmacros/mock-data';
import {colors} from '@fitmacros/design';
import {useDemo} from '../components/DemoProvider';
import {Button,Eyebrow,FoodArt,MetricTile,Surface,Tag} from '../components/Primitives';
const groups=['Breakfast','Lunch','Dinner','Snack'] as const;
export function TodayView({date,setDate,onAdd,onNavigate}:{date:string;setDate:(s:string)=>void;onAdd:()=>void;onNavigate:(r:'food'|'insights'|'adjustment')=>void}){
 const {ledger,dispatch,mode}=useDemo();
 const day=useMemo(()=>selectToday(ledger,date),[ledger,date]);
 const target=ledger.targets;
 const label=new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
 const percent=Math.max(0,Math.min(100,Math.round(day.totals.calories/target.calories*100)));
 const compare=target.calories-day.totals.calories;
 return <>
  <div className="title-row"><div><Eyebrow>YOUR DAILY OVERVIEW</Eyebrow><h1>Make today count<span className="title-spark">.</span></h1><p className="page-subtitle">Small steps. Real progress. Every day.</p></div><Button variant="outline" onClick={()=>onNavigate('insights')} className="desktop-inline">View insights <ArrowRight size={17}/></Button></div>
  <div className="date-switcher"><button type="button" aria-label="Previous day" onClick={()=>setDate(shiftDay(date,-1))}><ChevronLeft size={19}/></button><div className="date-text"><CalendarDays size={17}/><strong>{label}</strong>{date===ledger.anchor?<Tag tone="accent">Today</Tag>:null}</div><button type="button" aria-label="Next day" onClick={()=>setDate(shiftDay(date,1))}><ChevronRight size={19}/></button><button type="button" className="jump-today" onClick={()=>setDate(ledger.anchor)}>Jump to today</button></div>
  <div className="today-grid">
   <Surface className="energy-card"><div className="card-heading"><div><Eyebrow>ENERGY BALANCE</Eyebrow><h2>Fuel your day</h2><p className="text-muted">Your daily calorie goal, at a glance.</p></div><span className="card-graphic" aria-hidden="true">✦</span></div>
    <div className="energy-body"><div className="calorie-ring" style={{background:'conic-gradient(var(--fm-calories) '+percent+'%, var(--fm-raised) 0%)'}}><div className="ring-inner"><span>EATEN</span><strong>{Math.round(day.totals.calories).toLocaleString()}</strong><small>kcal</small></div></div>
     <div className="energy-detail"><div><span className="detail-kicker">Daily goal</span><strong>{target.calories.toLocaleString()} <small>kcal</small></strong></div><div className="subtle-divider"/><div><span className="detail-kicker">{compare>=0?'Remaining':'Over target'}</span><strong style={{color:compare>=0?'var(--fm-accent)':'var(--fm-calories)'}}>{Math.abs(Math.round(compare)).toLocaleString()} <small>kcal</small></strong></div><p className="tiny-note">{percent}% of your daily energy target logged.</p></div>
    </div>
   </Surface>
   <Surface className="macro-card"><div className="card-heading"><div><Eyebrow>MACROS</Eyebrow><h2>Nutrition in color</h2></div><Tag>Daily goals</Tag></div><div className="macro-list">
    {([{key:'proteinG',name:'Protein',target:target.proteinG,color:colors[mode].protein},{key:'carbsG',name:'Carbs',target:target.carbsG,color:colors[mode].carbs},{key:'fatG',name:'Fats',target:target.fatG,color:colors[mode].fats}] as const).map(m=><div className="macro-line" key={m.key}><div className="macro-caption"><span className="macro-dot" style={{background:m.color}}/>{m.name}<strong>{Math.round(day.totals[m.key])}<small> / {m.target} g</small></strong></div><div className="progress-track"><span style={{background:m.color,width:Math.min(100,day.totals[m.key]/m.target*100)+'%'}}/></div></div>)}
    </div><div className="macro-foot"><span>Balanced intake starts with awareness.</span><TrendingUp size={17}/></div></Surface>
  </div>
  <div className="section-heading"><div><Eyebrow>THE LITTLE THINGS ADD UP</Eyebrow><h2>Food diary <span className="count-bubble">{day.logs.length}</span></h2></div><Button onClick={onAdd}><Plus size={17}/> Add food</Button></div>
  {day.logs.length===0?<Surface className="empty-diary"><div className="empty-glyph">🥑</div><h3>Room for a fresh start</h3><p>No food entries for this day yet. Browse the library or try a sample log.</p><Button variant="outline" onClick={()=>onNavigate('food')}>Open food library <ArrowRight size={16}/></Button></Surface>:
  <div className="diary-groups">{groups.map(cat=>{const items=day.mealGroups[cat];if(!items.length)return null;const kcal=items.reduce((a,l)=>a+l.calories,0);return <Surface className="meal-group" key={cat}><div className="meal-heading"><div><span className="meal-emoji">{cat==='Breakfast'?'🌤️':cat==='Lunch'?'☀️':cat==='Dinner'?'🌙':'🍓'}</span><h3>{cat}</h3><span className="meal-count">{items.length} items</span></div><strong>{Math.round(kcal)} kcal</strong></div>{items.map(log=>{const art=foodArt[log.foodId]||{emoji:'🍽️',background:'#F1EBDD'};return <div className="diary-entry" key={log.id}><FoodArt id={log.name} emoji={art.emoji} background={art.background}/><div className="diary-name"><strong>{log.name}</strong><span>{log.servings} × {log.servingLabel} · {log.time}</span></div><strong className="entry-calories">{Math.round(log.calories)} <small>kcal</small></strong><button type="button" className="tiny-icon" aria-label={'Remove '+log.name} title="Remove log (local demo)" onClick={()=>dispatch({type:'DELETE_LOG',id:log.id})}><Trash2 size={16}/></button></div>})}</Surface>})}</div>}
  <div className="under-diary"><Button variant="ghost" onClick={()=>onNavigate('adjustment')}>Adjust a past day <ArrowRight size={16}/></Button><span>All data is sample-only and stays in this browser.</span></div>
 </>;
}
