'use client';
import {useMemo} from 'react';
import {ArrowUpRight,ChartNoAxesCombined,HeartPulse,Sparkles,TrendingUp} from 'lucide-react';
import {selectInsights} from '@fitmacros/mock-data';
import {colors} from '@fitmacros/design';
import {useDemo} from '../components/DemoProvider';
import {Button,Eyebrow,MetricTile,Surface,Tag} from '../components/Primitives';
export function InsightsView({onNavigate}:{onNavigate:(r:'simulator')=>void}){
 const {ledger,mode}=useDemo();
 const model=useMemo(()=>selectInsights(ledger,ledger.anchor,7),[ledger]);
 const trend=model.trend;
 const sum=(key:'calories'|'proteinG'|'carbsG'|'fatG')=>trend.reduce((total,d)=>total+d[key],0);
 const avg=(key:'calories'|'proteinG'|'carbsG'|'fatG')=>Math.round(sum(key)/7);
 const max=Math.max(model.targets.calories,...trend.map(d=>d.calories),1);
 const plot=trend.map((d,i)=>({x:14+i*43,y:160-d.calories/max*120}));
 const poly=plot.map(p=>p.x+','+p.y).join(' ');
 const bottom=plot.map(p=>p.x+',165').reverse().join(' ');
 const today=trend.at(-1);
 return <>
 <div className="title-row"><div><Eyebrow>INSIGHTS & PROGRESS</Eyebrow><h1>Every number tells a story<span className="title-spark">.</span></h1><p className="page-subtitle">A clear picture of your nutrition, built from actual local logs.</p></div><Tag tone="accent">7-day view</Tag></div>
 <div className="insight-stats"><MetricTile name="Daily avg. calories" value={avg('calories')} unit="kcal" color={colors[mode].calories}/><MetricTile name="Daily avg. protein" value={avg('proteinG')} unit="g" color={colors[mode].protein}/><MetricTile name="Daily avg. carbs" value={avg('carbsG')} unit="g" color={colors[mode].carbs}/><MetricTile name="Daily avg. fats" value={avg('fatG')} unit="g" color={colors[mode].fats}/></div>
 <div className="insight-grid"><Surface className="chart-card"><div className="card-heading"><div><Eyebrow>THE BIG PICTURE</Eyebrow><h2>Calorie trends</h2><p className="text-muted">Your daily energy intake over the last seven days.</p></div><ChartNoAxesCombined size={22} color={colors[mode].calories}/></div><div className="line-chart"><svg viewBox="0 0 286 178" role="img" aria-label={'Last seven days calories: '+trend.map(d=>Math.round(d.calories)).join(', ')}>
  {[40,80,120,160].map(y=><line key={y} x1="10" x2="274" y1={y} y2={y} stroke="var(--fm-outline)" strokeDasharray="3 5" strokeWidth="1"/>)}
  <line x1="10" x2="274" y1={160-model.targets.calories/max*120} y2={160-model.targets.calories/max*120} stroke="var(--fm-muted)" strokeDasharray="5 6" strokeWidth="1" opacity=".65"/>
  <polygon points={poly+' '+bottom} fill={colors[mode].calories} opacity=".10"/>
  <polyline points={poly} fill="none" stroke={colors[mode].calories} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
  {plot.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3.4" stroke="var(--fm-surface)" strokeWidth="2" fill={colors[mode].calories}/>)}
  </svg><div className="chart-labels">{trend.map((d,i)=><span key={d.date}>{new Date(d.date+'T12:00:00Z').toLocaleDateString('en-US',{weekday:'short',timeZone:'UTC'}).slice(0,1)}{i===6?'':' '}</span>)}</div></div><div className="chart-legend"><i style={{background:colors[mode].calories}}/>Intake <span className="legend-target">┄ Daily target</span></div></Surface>
 <Surface className="week-card"><div className="card-heading"><div><Eyebrow>YOUR WEEK</Eyebrow><h2>Macro mix</h2><p className="text-muted">Average daily nutrition.</p></div><Sparkles size={22} color="var(--fm-accent)"/></div><div className="week-bars">{([
 ['Protein',avg('proteinG'),model.targets.proteinG,colors[mode].protein],
 ['Carbs',avg('carbsG'),model.targets.carbsG,colors[mode].carbs],
 ['Fats',avg('fatG'),model.targets.fatG,colors[mode].fats]
 ] as const).map(([name,value,target,color])=><div key={name} className="week-bar-row"><div><span>{name}</span><strong>{value} <small>/ {target} g</small></strong></div><div className="progress-track"><span style={{background:color,width:Math.min(100,value/target*100)+'%'}}/></div></div>)}</div><p className="week-note"><HeartPulse size={17}/> Your figures update as soon as you add or remove a local food log.</p></Surface></div>
 <Surface className="insights-next"><div className="insights-icon"><TrendingUp size={23}/></div><div><Eyebrow>NEXT UP</Eyebrow><h2>Explore your future with Simulator</h2><p>What-if planning, projected progress and an A4 report are on the roadmap for Phase 8.</p></div><Button variant="outline" onClick={()=>onNavigate('simulator')}>Preview destination <ArrowUpRight size={17}/></Button></Surface>
 </>;
}
