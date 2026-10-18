'use client';
import {useEffect,useState} from 'react';
import {Bell,Camera,ChevronDown,ChevronLeft,ChevronRight,Mic,Plus,ScanBarcode,Search,SunMoon,Type,Utensils,Weight,ArrowRight,X} from 'lucide-react';
import {useDemo,DemoProvider} from '../components/DemoProvider';
import {Brand,Navigation,Topbar,type Route} from '../components/Navigation';
import {Button,Eyebrow,Modal,Tag} from '../components/Primitives';
import {TodayView} from '../views/TodayView';
import {FoodView} from '../views/FoodView';
import {InsightsView} from '../views/InsightsView';
import {MoreView} from '../views/MoreView';
import {PendingView} from '../views/PendingView';
function Experience(){
 const {ledger,mode,loaded,setTheme}=useDemo();
 const [route,setRoute]=useState<Route>('today');
 const [date,setDate]=useState('2026-10-18');
 const [addOpen,setAddOpen]=useState(false);
 const [capture,setCapture]=useState<string|null>(null);
 useEffect(()=>{if(loaded)setDate(ledger.anchor)},[loaded,ledger.anchor]);
 useEffect(()=>{
  const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape'){setCapture(null);setAddOpen(false)}};
  document.addEventListener('keydown',onKey);return()=>document.removeEventListener('keydown',onKey);
 },[]);
 const navigate=(value:Route)=>{setRoute(value);window.scrollTo({top:0,behavior:'instant'});};
 const toggle=()=>{setTheme(mode==='light'?'dark':'light')};
 const isPending=route!=='today'&&route!=='food'&&route!=='insights'&&route!=='more';
 return <div data-theme={mode} data-hydrated={loaded?'true':'false'} data-accent={ledger.preferences.accent==='mint'?'forest':ledger.preferences.accent} className="experience-app">
  <Navigation route={route} onNavigate={navigate} onAdd={()=>{setCapture(null);setAddOpen(true)}}/>
  <div className="workspace">
   <Topbar><div className="mobile-brand"><Brand/></div><div className="topbar-caption"><span className="preview-status-dot"/> Experience preview <span className="preview-caption-small">· sample data</span></div><div className="topbar-actions"><button type="button" className="top-icon" aria-label="Switch light and dark mode" onClick={toggle}><SunMoon size={20}/></button><button type="button" className="top-icon" aria-label="Preview notifications" onClick={()=>navigate('settings')}><Bell size={20}/></button><button type="button" className="avatar-button" onClick={()=>navigate('more')} aria-label="Open account menu">AM</button></div></Topbar>
   <div className="workspace-main">
    {route==='today'?<TodayView date={date} setDate={setDate} onAdd={()=>setAddOpen(true)} onNavigate={navigate}/>:
    route==='food'?<FoodView date={date} onAdd={()=>setAddOpen(true)} onNavigate={navigate}/>:
    route==='insights'?<InsightsView onNavigate={navigate}/>:
    route==='more'?<MoreView onNavigate={navigate}/>:
    isPending?<PendingView route={route} onBack={()=>navigate('more')}/>:null}
   </div>
  </div>
  <Modal open={addOpen} title={capture?capture+' logging':'Add something good'} onClose={()=>{setAddOpen(false);setCapture(null)}}>
   {capture?<div className="capture-unavailable"><div className="pending-icon"><Camera size={29}/></div><h3>{capture} logging</h3><p>{capture} capture is not connected yet. This preview cannot recognize food.</p><Button variant="outline" onClick={()=>setCapture(null)}><ChevronLeft size={17}/> All methods</Button></div>:
   <div className="add-launcher"><div className="launcher-grid">{([
    ['Photo',Camera,'Use a meal photo','mint'],
    ['Barcode',ScanBarcode,'Scan packaged food','blue'],
    ['Voice',Mic,'Describe it aloud','pink'],
    ['Text',Type,'Write what you ate','orange']
   ] as const).map(([name,Icon,desc,tint])=><button key={name} type="button" className={'launcher-method '+tint} onClick={()=>setCapture(name)}><span className="method-graphic"><Icon size={25}/></span><strong>{name}</strong><small>{desc}</small></button>)}</div><div className="quick-entry-divider"><span>or log from your library</span></div><Button className="full" onClick={()=>{setAddOpen(false);navigate('food')}}><Utensils size={18}/> Quick Log saved food <ArrowRight size={17}/></Button><p className="modal-hint">AI capture is a preview. No providers are connected.</p></div>}
  </Modal>
 </div>;
}
export default function Page(){return <DemoProvider><Experience/></DemoProvider>}
