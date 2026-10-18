'use client';
import {useMemo,useState} from 'react';
import {colors} from '@fitmacros/design';
import {createFoodDefinition,createFoodLog,dailyTotals,type FoodLog,type Category} from '@fitmacros/domain/nutrition';

const food=createFoodDefinition({id:'chicken',name:'Chicken Breast',description:'Cooked, skinless',
details:'Demonstration entry',servingLabel:'100 g',photoUri:null,calories:165,proteinG:31,carbsG:0,fatG:4});
const date='2026-10-18';
const categories:Category[]=['Breakfast','Lunch','Dinner','Snack'];
type Tab='today'|'food'|'insights';
export default function Home(){
 const [mode,setMode]=useState<'light'|'dark'>('light');
 const [tab,setTab]=useState<Tab>('today');
 const [category,setCategory]=useState<Category>('Lunch');
 const [logs,setLogs]=useState<FoodLog[]>([]);
 const total=useMemo(()=>dailyTotals(logs,date),[logs]);
 const add=()=>setLogs(current=>[...current,createFoodLog({id:'demo-'+(current.length+1),food,date,time:'12:30',category,servings:1.5})]);
 const values=([
  ['Calories',total.calories+' kcal',colors[mode].calories],
  ['Protein',total.proteinG+' g',colors[mode].protein],
  ['Carbs',total.carbsG+' g',colors[mode].carbs],
  ['Fats',total.fatG+' g',colors[mode].fats]
 ] as const);
 return <main className="pilot" data-theme={mode}>
  <header className="masthead"><div className="wordmark"><span className="glyph">✳</span><span>fitmacros<small>EXPERIENCE LAB</small></span></div><button type="button" onClick={()=>setMode(x=>x==='light'?'dark':'light')} aria-label="Toggle light and dark mode" className="theme">{mode==='light'?'☾ Dark':'☼ Light'}</button></header>
  <div className="intro"><p className="eyebrow">PHASE 0 · ENGINEERING PILOT</p><h1>One product.<br/><em>Shared foundations.</em></h1><p>This temporary test proves common domain rules and themes on a Next.js web interface. It is not the final redesigned product.</p></div>
  <nav aria-label="Pilot navigation" className="tabs">{(['today','food','insights'] as Tab[]).map(t=><button key={t} className={tab===t?'current':''} aria-current={tab===t?'page':undefined} onClick={()=>setTab(t)}>{t[0].toUpperCase()+t.slice(1)}</button>)}</nav>
  <section className="surface" aria-live="polite">
   {tab==='today'?<><p className="eyebrow">OCTOBER 18 · SAMPLE</p><h2>Daily nutrition</h2><div className="metrics">{values.map(([label,value,color])=><div key={label} className="metric"><span className="dot" style={{background:color}}/><span>{label}</span><strong>{value}</strong></div>)}</div><p className="sub">{logs.length?logs.length+' local log events entered':'No entries yet. Open Food to add an example.'}</p></>:
   tab==='food'?<><p className="eyebrow">DEFINITION: EXACTLY ONE BASE SERVING</p><h2>{food.name}</h2><p>One serving is {food.servingLabel} · {food.calories} kcal and {food.proteinG} g protein.</p><label htmlFor="category">Meal category</label><select id="category" value={category} onChange={e=>setCategory(e.target.value as Category)}>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select><button type="button" className="primary" onClick={add}>Log 1.5 servings</button><p className="sub">Changing category and quantity affects each log, never the base food.</p><ul>{logs.map(l=><li key={l.id}>{l.name} · {l.category} · {l.servings} servings · {l.calories} kcal</li>)}</ul></>:
   <><p className="eyebrow">SAME LEDGER AS TODAY</p><h2>Local nutrition breakdown</h2><p>Every value is derived from the exact same records, not a disconnected chart fixture.</p><div className="bars">{values.map(([name,value,color],i)=><div className="bar" key={name}><span>{name}</span><div className="track"><span style={{background:color,width:Math.min(100,((i===0?total.calories:i===1?total.proteinG:i===2?total.carbsG:total.fatG)/(i===0?400:i===1?80:i===2?100:50))*100)+'%'}}/></div><strong>{value}</strong></div>)}</div></>}
  </section>
  <footer>Local-only test · No Firebase, real AI, account or billing integration. Native and installed-PWA tests remain pending.</footer>
 </main>
}
