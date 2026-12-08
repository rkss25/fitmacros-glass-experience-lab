import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';
import * as tokens from '../../src/ui/tokens';
import * as geometry from '../../src/ui/taskDockGeometry';

// Exercise the actual SearchField render and handlers with a simulated speech
// hook. These are layout-input/behavior tests, not native glass frame captures.
const fileName='src/ui/SearchField.tsx';
const compiled=ts.transpileModule(readFileSync(fileName,'utf8'),{
 fileName,reportDiagnostics:true,compilerOptions:{module:ts.ModuleKind.CommonJS,
 target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.React,esModuleInterop:true}
});
assert.deepEqual(compiled.diagnostics?.filter(issue=>issue.category===ts.DiagnosticCategory.Error),[]);

type Element={type:string;props:Record<string,any>};
type Phase='idle'|'requesting'|'recording'|'transcribing';
function nodes(value:unknown):Element[]{
 if(Array.isArray(value))return value.flatMap(nodes);
 if(!value||typeof value!=='object'||!('props' in value))return [];
 const element=value as Element;
 return [element,...nodes(element.props.children)];
}
function mount(){
 const states:unknown[]=[],refs:Array<{current:unknown}>=[];
 let stateIndex=0,refIndex=0,query='',phase:Phase='idle',dismissals=0;
 let transcript:(text:string)=>void=()=>{};
 const react={
  Fragment:'Fragment',
  createElement:(type:string|((props:unknown)=>Element),props:Record<string,unknown>|null,...children:unknown[])=>{
   const all={...props,children};
   return typeof type==='function'?type(all):{type,props:all};
  },
  useState:(initial:unknown)=>{
   const index=stateIndex++;
   if(!(index in states))states[index]=initial;
   return [states[index],(next:unknown)=>{states[index]=next;}];
  },
  useRef:(initial:unknown)=>{
   const index=refIndex++;
   return refs[index]??(refs[index]={current:initial});
  }
 };
 const modules:Record<string,unknown>={
  react,'react-native':{ActivityIndicator:'ActivityIndicator',Animated:{View:'AnimatedView'},
   Keyboard:{dismiss:()=>{dismissals++;}},Text:'Text',TextInput:'TextInput',View:'View'},
  'lucide-react-native':{Mic:'Mic',Search:'Search',Square:'Square',X:'X'},
  './FlatIconAction':{FlatIconAction:'FlatIconAction'},
  './GlassSurface':{GlassInteractionGroup:'GlassInteractionGroup',GlassSurface:'GlassSurface'},
  './GlassSearchInput':{GlassSearchInput:'GlassSearchInput'},
  './SystemGlassAction':{SystemGlassAction:'SystemGlassAction'},
  './BottomTaskDockTransition':{BottomTaskDockTransition:'BottomTaskDockTransition'},
  './tokens':tokens,'./taskDockGeometry':geometry,
  './useInlineSpeechSearch':{useInlineSpeechSearch:({onTranscript}:{onTranscript:(text:string)=>void})=>{
   transcript=onTranscript;
   return {phase,busy:phase!=='idle',bars:Array(25).fill(1),
    begin:()=>{phase='requesting';},cancel:()=>{phase='idle';},complete:()=>{phase='transcribing';}};
  }}
 };
 const exports={} as {SearchField:(props:unknown)=>Element};
 runInNewContext(compiled.outputText,{exports,require:(name:string)=>{
  assert.ok(Object.hasOwn(modules,name),name);return modules[name];
 }},{filename:fileName});
 const render=()=>{
  stateIndex=0;refIndex=0;
  return exports.SearchField({value:query,onChangeText:(text:string)=>{query=text;},
   placeholder:'Search Ingredients',testID:'query',presentation:'glass',rootBottomInset:34});
 };
 const find=(id:string)=>nodes(render()).find(node=>node.props.testID===id);
 const get=(id:string)=>{const node=find(id);assert.ok(node,id);return node;};
 const press=(id:string)=>get(id).props.onPress();
 const snapshot=()=>{
  const dock=render();
  const group=nodes(dock).find(node=>node.type==='GlassInteractionGroup')!;
  const children=(group.props.children as unknown[]).filter(Boolean) as Element[];
  const [pill,slot]=children;
  assert.equal(pill!.props.testID,'library-search-pill');
  const slotWidth=slot?(slot.props.size??slot.props.style.width):0;
  if(slot&&phase!=='idle'){
   assert.equal(slot.type,'View');
   assert.equal(slot.props.pointerEvents,'none');
   assert.equal(slot.props.accessible,false);
   assert.equal(slot.props.accessibilityElementsHidden,true);
   assert.equal(slot.props.importantForAccessibility,'no-hide-descendants');
   assert.equal(slot.props.onPress,undefined);
   assert.equal(slot.props.style.height,tokens.controlSizes.confirmation);
  }
  const x=tokens.spacing.screen+geometry.taskDockExtraSideInset(dock.props.active);
  return {x,width:393-2*x-slotWidth-(slot?group.props.style.gap:0),
   height:pill!.props.style.height,radius:pill!.props.radius,
   bottom:geometry.taskDockBottomClearance(34,dock.props.keyboardFocused,dock.props.active),
   slotWidth,active:dock.props.active,keyboard:dock.props.keyboardFocused};
 };
 const badge=(id:string)=>{
  const wrapper=nodes(get(id)).find(node=>node.type==='View')!;
  const glyph=nodes(wrapper).find(node=>node.type==='X')!;
  return {width:wrapper.props.style.width,height:wrapper.props.style.height,
   radius:wrapper.props.style.borderRadius,fill:wrapper.props.style.backgroundColor,
   ink:glyph.props.color,size:glyph.props.size};
 };
 return {find,get,press,snapshot,badge,query:()=>query,dismissals:()=>dismissals,
  focus:()=>get('query').props.onFocus(),type:(text:string)=>get('query').props.onChangeText(text),
  recording:()=>{phase='recording';},end:(text:string)=>{phase='idle';if(text)transcript(text);}};
}

test('idle-origin dictation never adds a close slot or expands on transcript handoff',()=>{
 const field=mount(),rest=field.snapshot();
 assert.deepEqual(rest,{x:29,width:335,height:48,radius:24,bottom:29,slotWidth:0,active:false,keyboard:false});
 for(let run=0;run<2;run++){
  field.press('library-search-mic');assert.deepEqual(field.snapshot(),rest);
  const cancel=field.badge('library-voice-cancel');
  assert.equal(field.find('library-search-clear-text'),undefined);
  field.recording();assert.deepEqual(field.snapshot(),rest);
  assert.ok(field.find('library-voice-waveform'));
  field.press('library-voice-stop');assert.deepEqual(field.snapshot(),rest);
  if(run===0){
   field.press('library-voice-cancel');assert.equal(field.query(),'');
  }else{
   field.end('chicken breast');assert.equal(field.query(),'chicken breast');
   assert.deepEqual(field.badge('library-search-clear-text'),cancel);
   assert.equal(field.find('library-voice-cancel'),undefined);
   assert.equal(field.find('library-search-close'),undefined);
   field.press('library-search-clear-text');assert.equal(field.query(),'');
  }
  assert.deepEqual(field.snapshot(),rest);
 }
});

test('keyboard-origin dictation preserves expanded width, and only native keyboard clearance changes',()=>{
 const field=mount();
 field.focus();
 const focused=field.snapshot();
 assert.deepEqual(focused,{x:17,width:303,height:48,radius:24,bottom:8,slotWidth:48,active:true,keyboard:true});
 field.type('apple');
 const beforeClear=field.dismissals();
 field.press('library-search-clear-text');
 assert.equal(field.query(),'');assert.equal(field.dismissals(),beforeClear);
 assert.deepEqual(field.snapshot(),focused);
 const expanded={...focused,bottom:17,keyboard:false};
 for(let run=0;run<2;run++){
  field.press('library-search-mic');assert.deepEqual(field.snapshot(),expanded);
  assert.equal(field.find('library-search-close'),undefined);
  field.recording();assert.deepEqual(field.snapshot(),expanded);
  field.press('library-voice-stop');assert.deepEqual(field.snapshot(),expanded);
  if(run===0)field.press('library-voice-cancel');
  else field.end('rice');
  assert.deepEqual(field.snapshot(),expanded);
  assert.ok(field.find('library-search-close'));
  if(run===1){
   assert.equal(field.query(),'rice');
   field.press('library-search-clear-text');assert.equal(field.query(),'');
   assert.deepEqual(field.snapshot(),expanded);
  }
 }
 field.press('library-search-close');
 assert.equal(field.snapshot().active,false);
 assert.equal(field.snapshot().slotWidth,0);
});
