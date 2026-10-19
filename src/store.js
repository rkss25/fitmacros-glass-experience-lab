import {seedState} from './data.js';
import {isoDay,logFromFood,editableSnapshot,addScheduled,shiftDay} from './nutrition.js';
const KEY='fitmacros-experience-lab-v3';const date=()=>isoDay(new Date());
function read(){try{const json=JSON.parse(localStorage.getItem(KEY));if(json?.version===3&&Array.isArray(json.logs))return json;}catch{}return seedState(date());}
export const state=read();
export const view={page:sessionStorage.getItem('fm-page')||'today',date:date(),modal:null,meal:'Lunch',search:'',searchFocused:false,review:null,nutritionDraft:null,editingId:null,selectedMetric:'calories',range:'week',insightsEdit:false,settingsMenu:false,scanMode:'meal',captureMethod:'text',aiText:'',voiceText:'',choiceTab:'all',foodTab:'all',libraryTab:'Foods',simRunning:false,auth:false,toast:null,quickFood:null,returnPage:'today',filter:'enabled',showMore:false,confirm:null,session:localStorage.getItem('fitmacros-demo-session')==='true',onboardingStep:0,historyMonth:0};
const listeners=new Set();export function onChange(fn){listeners.add(fn);return()=>listeners.delete(fn)}
export function changed(){localStorage.setItem(KEY,JSON.stringify(state));listeners.forEach(fn=>fn());}
export function uiChanged(){listeners.forEach(fn=>fn());}
export function setView(patch){Object.assign(view,patch);uiChanged();}
export function goto(page){view.page=page;view.modal=null;view.showMore=false;view.settingsMenu=false;view.searchFocused=false;sessionStorage.setItem('fm-page',page);uiChanged();window.scrollTo({top:0,behavior:'instant'});}
export function notify(message){view.toast=message;uiChanged();clearTimeout(notify.t);notify.t=setTimeout(()=>{view.toast=null;uiChanged()},3000)}
const id=()=>globalThis.crypto?.randomUUID?.()||`local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const newId=id;
export function mutate(fn){fn(state);changed();}
export function addLog(food,{date=view.date,meal=view.meal,amount=1,unit=food.baseUnit,time='12:00'}={}){let entry=logFromFood(food,{id:id(),date,meal,amount,unit,time});mutate(s=>s.logs.push(entry));return entry;}
export function replaceLog(logId,changes){mutate(s=>{const i=s.logs.findIndex(x=>x.id===logId);if(i<0)throw Error('Missing log');s.logs[i]=editableSnapshot(s.logs[i],changes)});}
export function deleteLog(logId){mutate(s=>{s.logs=s.logs.filter(x=>x.id!==logId)});}
export function addFood(data){const food={...data,id:id(),favorite:false,enabled:true};mutate(s=>s.foods.unshift(food));return food;}
export function updateFood(foodId,fn){mutate(s=>{const item=s.foods.find(x=>x.id===foodId);if(!item)throw Error('Food not found');fn(item)});}
export function addWeight(value,d=date()){if(!Number.isFinite(+value)||+value<=0)throw Error('Enter a positive weight');mutate(s=>{s.weights.push({id:id(),date:d,value:+value,source:'manual'});s.profile.weight=+value;});}
export function removeWeight(weightId){mutate(s=>{s.weights=s.weights.filter(w=>w.id!==weightId)});}
export function syncSchedules(date=view.date){const next=addScheduled(state.logs,state.schedules,state.foods,date);if(next.length!==state.logs.length)mutate(s=>{s.logs=next;});}
export function resetAll(){const fresh=seedState(date());Object.keys(state).forEach(k=>delete state[k]);Object.assign(state,fresh);view.date=date();changed();}
export function signedIn(){localStorage.setItem('fitmacros-demo-session','true');view.session=true;goto('today');}
export function signedOut(){localStorage.removeItem('fitmacros-demo-session');view.session=false;goto('welcome');}
