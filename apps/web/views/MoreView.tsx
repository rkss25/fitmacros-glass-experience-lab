'use client';
import {ArrowRight,Check,RotateCcw,SunMoon,UserRound} from 'lucide-react';
import {DEMO_PERSONAS,type Persona,type ThemeMode} from '@fitmacros/mock-data';
import {useDemo} from '../components/DemoProvider';
import {SECONDARY,type Route} from '../components/Navigation';
import {Button,Eyebrow,Surface,Tag} from '../components/Primitives';
export function MoreView({onNavigate}:{onNavigate:(r:Route)=>void}){
 const {ledger,setTheme,reset}=useDemo();
 return <><div className="title-row"><div><Eyebrow>MAKE IT YOURS</Eyebrow><h1>Your space. Your pace<span className="title-spark">.</span></h1><p className="page-subtitle">Personalize your preview and explore what's ahead.</p></div></div>
 <Surface className="more-profile"><div className="profile-avatar"><UserRound size={29}/></div><div><Tag tone="accent">Demo profile</Tag><h2>{ledger.persona==='new'?'Your new start':'Alex Morgan'}</h2><p>FitMacros Experience Lab · No real account connected</p></div></Surface>
 <div className="more-grid"><Surface className="settings-card"><div className="card-heading"><div><Eyebrow>APPEARANCE</Eyebrow><h2>Light, dark, or your way</h2></div><SunMoon size={20}/></div><p>Comfortable, colorful nutrition views in every theme.</p><div className="theme-options">{(['system','light','dark'] as ThemeMode[]).map(item=><button type="button" key={item} className={ledger.preferences.theme===item?'chosen':''} aria-pressed={ledger.preferences.theme===item} onClick={()=>setTheme(item)}><span className={'theme-swatch '+item}/>{item[0].toUpperCase()+item.slice(1)}{ledger.preferences.theme===item?<Check size={14}/>:null}</button>)}</div></Surface>
 <Surface className="settings-card"><div className="card-heading"><div><Eyebrow>DEMO DATA</Eyebrow><h2>Explore different days</h2></div><RotateCcw size={20}/></div><p>Switch between realistic sample accounts. Switching resets local demo records.</p><div className="persona-options">{DEMO_PERSONAS.map(p=><button key={p.id} className={ledger.persona===p.id?'chosen':''} type="button" onClick={()=>reset(p.id as Persona)}>{p.label}{ledger.persona===p.id?<Check size={15}/>:null}</button>)}</div></Surface></div>
 <div className="section-heading"><div><Eyebrow>THE FULL EXPERIENCE</Eyebrow><h2>Plan & organize</h2></div><Tag>Upcoming phases</Tag></div>
 <Surface className="more-list">{SECONDARY.map(s=><button type="button" key={s.route} onClick={()=>onNavigate(s.route)}><span className="more-icon"><s.icon size={20}/></span><span><strong>{s.name}</strong><small>{s.description}</small></span><ArrowRight size={17}/></button>)}</Surface>
 <div className="preview-disclaimer">Your changes are stored in this browser only. Real AI recognition, authentication, payment, and provider connections are intentionally disabled.</div>
 </>;
}
