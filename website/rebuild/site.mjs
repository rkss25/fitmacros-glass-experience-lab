import {rankSearch} from './search.mjs';
import {snapTargets,nearestTarget,listingState,listingUrl} from './interaction.mjs';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function initNavigation(){
 const header=document.querySelector('.header'),nav=document.querySelector('#main-nav'),toggle=document.querySelector('[data-mobile-menu]');if(!header||!nav||!toggle)return;
 const mobile=matchMedia('(max-width: 900px)');const disclosures=[...nav.querySelectorAll('[data-disclosure]')];let menuOpen=false,nextUrl=null;
 const panel=b=>document.getElementById(b.getAttribute('aria-controls'));
 const closeDisclosures=(except=null,focus=false)=>disclosures.forEach(b=>{if(b!==except){if(focus&&b.getAttribute('aria-expanded')==='true')b.focus();b.setAttribute('aria-expanded','false');panel(b).hidden=true;}});
 const setMenu=(open,{focus=false}={})=>{menuOpen=open;toggle.setAttribute('aria-expanded',String(open));toggle.firstChild.textContent=open?'Close ':'Menu ';nav.hidden=mobile.matches&&!open;if(!open){closeDisclosures();if(focus&&mobile.matches)toggle.focus();}};
 const closeMobile=()=>{if(!menuOpen)return;if(history.state?.fitmacrosMenu)history.back();else setMenu(false,{focus:true});};
 for(const b of disclosures){b.hidden=false;panel(b).hidden=true;b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')!=='true';closeDisclosures(b);b.setAttribute('aria-expanded',String(open));panel(b).hidden=!open;});}
 // No stale menu after reload. Do not rewrite search or route state.
 if(history.state?.fitmacrosMenu)history.replaceState({...history.state,fitmacrosMenu:false},'',location.href);
 toggle.hidden=false;setMenu(false);header.classList.add('nav-enhanced');
 toggle.addEventListener('click',()=>{if(menuOpen){closeMobile();return;}history.pushState({...history.state,fitmacrosMenu:true},'',location.href);setMenu(true);});
 document.addEventListener('keydown',event=>{if(event.key!=='Escape')return;const expanded=disclosures.find(b=>b.getAttribute('aria-expanded')==='true');if(expanded){event.preventDefault();closeDisclosures(null,true);}else if(menuOpen){event.preventDefault();closeMobile();}});
 document.addEventListener('pointerdown',event=>{if(!nav.contains(event.target)&&!toggle.contains(event.target))closeDisclosures();});
 nav.addEventListener('click',event=>{const a=event.target.closest('a');if(!a)return;closeDisclosures();if(menuOpen&&history.state?.fitmacrosMenu&&!event.defaultPrevented&&event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.altKey&&!event.shiftKey){event.preventDefault();nextUrl=a.href;history.back();}});
 addEventListener('popstate',()=>{setMenu(mobile.matches&&history.state?.fitmacrosMenu===true,{focus:menuOpen});if(nextUrl){const dest=nextUrl;nextUrl=null;location.assign(dest);}});
 mobile.addEventListener('change',()=>{if(menuOpen&&history.state?.fitmacrosMenu)history.back();else setMenu(false);});
}
function initReel(track){
 const cards=[...track.querySelectorAll('[data-reel-card]')],controls=track.closest('.reel-section').querySelector('[data-reel-controls]');if(!cards.length||!controls)return;
 const prev=controls.querySelector('[data-prev]'),next=controls.querySelector('[data-next]'),count=controls.querySelector('[data-reel-count]');let positions=[0],requested=0,active=0,frame=0,settleTimer=0,moving=false;
 function announce(){active=nearestTarget(positions,track.scrollLeft);requested=active;count.textContent=`${active+1} of ${positions.length}`;prev.disabled=active===0;next.disabled=active===positions.length-1;controls.hidden=positions.length<2;if(positions.length>1)track.tabIndex=0;else track.removeAttribute('tabindex');}
 function measure(initial=false){
  const nextPositions=snapTargets(cards.map(c=>c.offsetLeft),track.scrollWidth-track.clientWidth);
  if(!initial&&nextPositions.length===positions.length&&nextPositions.every((p,i)=>p===positions[i]))return;
  const old=active;stop();positions=nextPositions;requested=Math.min(old,positions.length-1);track.scrollLeft=positions[requested];announce();
 }
 function stop(){cancelAnimationFrame(frame);moving=false;track.classList.remove('is-moving');}
 function go(i){const start=track.scrollLeft;requested=Math.max(0,Math.min(i,positions.length-1));const end=positions[requested];stop();prev.disabled=requested===0;next.disabled=requested===positions.length-1;clearTimeout(settleTimer);if(reduced.matches){track.scrollLeft=end;announce();return;}moving=true;track.classList.add('is-moving');const at=performance.now();const step=now=>{const t=Math.min(1,(now-at)/270),ease=1-Math.pow(1-t,3);track.scrollLeft=start+(end-start)*ease;if(t<1)frame=requestAnimationFrame(step);else{track.scrollLeft=end;stop();announce();}};frame=requestAnimationFrame(step);}
 prev.addEventListener('click',()=>go(requested-1));next.addEventListener('click',()=>go(requested+1));
 track.addEventListener('keydown',event=>{
  if(event.target!==track||positions.length<2||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  const target=({'ArrowLeft':requested-1,'ArrowRight':requested+1,'Home':0,'End':positions.length-1})[event.key];
  if(typeof target==='number'){event.preventDefault();go(target);}
 });
 for(const event of ['touchstart','pointerdown','wheel'])track.addEventListener(event,()=>{if(moving)stop();requested=nearestTarget(positions,track.scrollLeft);},{passive:true});
 track.addEventListener('scroll',()=>{if(moving)return;clearTimeout(settleTimer);settleTimer=setTimeout(announce,130);},{passive:true});
 track.classList.add('reel-enhanced');measure(true);new ResizeObserver(()=>measure()).observe(track);reduced.addEventListener('change',()=>{if(moving){stop();track.scrollLeft=positions[requested];announce();}});
}
async function initListing(root){
 const kind=root.dataset.listing,form=root.querySelector('[data-search-form]'),input=form.querySelector('input'),status=root.querySelector('[data-search-status]'),results=root.querySelector('[data-search-results]'),featured=root.querySelector('[data-featured]'),empty=root.querySelector('[data-empty]');
 const browse=root.querySelector('[data-browse-groups]'),groups=new Map([...root.querySelectorAll('[data-browse-category]')].map(x=>[x.dataset.browseCategory,x.querySelector('[data-category-cards]')]));const filters=[...form.querySelectorAll('[data-category]')],categories=filters.map(x=>x.dataset.category).filter(Boolean);let index;const cards=new Map([...root.querySelectorAll('[data-card]')].map(c=>[c.dataset.card,c]));
 try{const r=await fetch('/indexes/'+kind+'.json',{credentials:'same-origin'});if(!r.ok)throw Error('Index unavailable');index=await r.json();if(!Array.isArray(index)||index.length!==cards.size||new Set(index.map(x=>x.slug)).size!==index.length||index.some(x=>!cards.has(x.slug)||x.status!=='ready'||typeof x.title!=='string'))throw Error('Bad index');}catch{status.hidden=false;status.textContent='Search is unavailable. Browse the available topics below.';return;}
 let state=listingState(location.search,categories),timer=0;
 const url=()=>listingUrl(location.pathname,state);const commit=()=>{if(url()!==location.pathname+location.search)history.pushState(history.state,'',url());};
 function render(){input.value=state.q;for(const f of filters)f.setAttribute('aria-pressed',String(f.dataset.category===state.category));const matches=rankSearch(index,{query:state.q,category:state.category,kind});const active=Boolean(state.q.trim()||state.category);const hero=featured?.dataset.featured;featured&&(featured.hidden=active);if(browse)browse.hidden=active;for(const c of cards.values())c.hidden=true;for(const item of matches){const c=cards.get(item.slug);c.hidden=false;if(!active&&hero===item.slug)featured.append(c);else if(!active&&browse&&groups.has(item.category))groups.get(item.category).append(c);else results.append(c);}empty.hidden=matches.length!==0;clearTimeout(timer);timer=setTimeout(()=>{status.textContent=`${matches.length} ${matches.length===1?'result':'results'}`;},160);}
 input.addEventListener('input',()=>{state.q=input.value;render();});form.addEventListener('submit',ev=>{ev.preventDefault();state.q=input.value;commit();render();});for(const f of filters)f.addEventListener('click',()=>{state.category=f.dataset.category;commit();render();});form.querySelector('[data-reset]').addEventListener('click',()=>{state={q:'',category:''};commit();render();input.focus();});root.addEventListener('click',ev=>{if(ev.target.closest('a[href]')&&url()!==location.pathname+location.search)history.replaceState(history.state,'',url());});addEventListener('popstate',()=>{state=listingState(location.search,categories);render();});
 // Canonicalize malformed category while preserving the typed query.
 if(url()!==location.pathname+location.search)history.replaceState(history.state,'',url());form.hidden=false;status.hidden=false;render();
}
try{initNavigation();}catch(error){console.error('Navigation initialization failed',error);}
for(const track of document.querySelectorAll('[data-reel]'))try{initReel(track);}catch(error){console.error('Reel initialization failed',error);}
for(const listing of document.querySelectorAll('[data-listing]'))initListing(listing).catch(error=>console.error('Listing initialization failed',error));
if(!reduced.matches)document.documentElement.classList.add('enhanced');

// Chapter choreography is progressive enhancement only. No hidden-by-default
// content, no scroll hijacking, no endless motion or timers when offscreen.
function initChapterMotion(){
 if(reduced.matches||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
 const desktop=matchMedia('(min-width: 651px)');
 const running=new Set();
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   observer.unobserve(entry.target);
   if(reduced.matches||document.hidden)continue;
   // Phone/tablet gets a shorter, one-time arrival, never scroll-linked.
   const distance=desktop.matches?24:12,duration=desktop.matches?480:340;
   const animation=entry.target.animate([{transform:`translateY(${distance}px)`,opacity:.72},{transform:'translateY(0)',opacity:1}],{duration,easing:'cubic-bezier(.2,.75,.25,1)'});
   running.add(animation);animation.onfinish=animation.oncancel=()=>running.delete(animation);
  }
 },{threshold:.18});
 for(const node of document.querySelectorAll('[data-visual-reveal]'))observer.observe(node);
 const stop=()=>{for(const animation of running)animation.cancel();running.clear();};
 reduced.addEventListener('change',()=>{if(reduced.matches)stop();});
 desktop.addEventListener('change',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
}
try{initChapterMotion();}catch(error){console.error('Chapter motion initialization failed',error);}
