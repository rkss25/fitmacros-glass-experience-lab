'use client';
import {ArrowRight,Check,RotateCcw,SunMoon,UserRound} from 'lucide-react';
import {DEMO_PERSONAS,type Persona,type ThemeMode,type AccentMode} from '@fitmacros/mock-data';
import {useDemo} from '../components/DemoProvider';
import {SECONDARY,type Route} from '../components/Navigation';
import {Surface} from '../components/Primitives';

const accents:{key:AccentMode;label:string;color:string}[]=[
 {key:'forest',label:'Forest',color:'#438E6D'},
 {key:'apricot',label:'Apricot',color:'#C9764E'},
 {key:'iris',label:'Iris',color:'#886ABC'}
];
export function MoreView({onNavigate}:{onNavigate:(r:Route)=>void}){
 const {ledger,setTheme,setAccent,reset}=useDemo();
 const activeAccent=ledger.preferences.accent==='mint'?'forest':ledger.preferences.accent;
 return <><div className="title-row"><h1>More<span className="title-spark">.</span></h1></div>
  <Surface className="more-profile"><div className="profile-avatar"><UserRound size={28}/></div><div><h2>{ledger.persona==='new'?'Your new start':'Alex Morgan'}</h2><p>Sample profile · Stored locally</p></div></Surface>
  <div className="more-grid">
   <Surface className="settings-card"><div className="card-heading"><h2>Appearance</h2><SunMoon size={19}/></div>
    <div className="theme-options" role="group" aria-label="Appearance mode">
     {(['system','light','dark'] as ThemeMode[]).map(item=><button type="button" key={item} className={ledger.preferences.theme===item?'chosen':''} aria-pressed={ledger.preferences.theme===item} onClick={()=>setTheme(item)}><span className={'theme-swatch '+item}/>{item[0].toUpperCase()+item.slice(1)}{ledger.preferences.theme===item?<Check size={15}/>:null}</button>)}
    </div>
    <h3 className="appearance-subtitle">Accent</h3>
    <div className="accent-options" role="group" aria-label="Accent color">{accents.map(item=><button key={item.key} type="button" className={activeAccent===item.key?'chosen':''} aria-label={item.label+' accent'} aria-pressed={activeAccent===item.key} onClick={()=>setAccent(item.key)}><i style={{background:item.color}}/>{item.label}{activeAccent===item.key?<Check size={15}/>:null}</button>)}</div>
   </Surface>
   <Surface className="settings-card"><div className="card-heading"><h2>Demo data</h2><RotateCcw size={19}/></div>
    <p>Switching profiles resets sample entries.</p>
    <div className="persona-options">{DEMO_PERSONAS.map(p=><button key={p.id} className={ledger.persona===p.id?'chosen':''} type="button" onClick={()=>reset(p.id as Persona)}>{p.label}{ledger.persona===p.id?<Check size={15}/>:null}</button>)}</div>
   </Surface>
  </div>
  <div className="section-heading"><h2>Tools</h2></div>
  <Surface className="more-list">{SECONDARY.map(s=><button type="button" key={s.route} onClick={()=>onNavigate(s.route)}><span className="more-icon"><s.icon size={20}/></span><span><strong>{s.name}</strong><small>{s.description}</small></span><ArrowRight size={17}/></button>)}</Surface>
 </>;
}
