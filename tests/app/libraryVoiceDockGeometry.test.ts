import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';
import * as tokens from '../../src/ui/tokens';
import * as geometry from '../../src/ui/taskDockGeometry';

const fileName='src/ui/QuickSearch.tsx';
const compiled=ts.transpileModule(readFileSync(fileName,'utf8'),{
 fileName,reportDiagnostics:true,compilerOptions:{module:ts.ModuleKind.CommonJS,
 target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.React,esModuleInterop:true}
});
assert.deepEqual(compiled.diagnostics?.filter(issue=>issue.category===ts.DiagnosticCategory.Error),[]);

type Element={type:string;props:Record<string,any>};
type Phase='idle'|'requesting'|'recording'|'transcribing';
type Mode='search'|'search-and-ask';
function nodes(value:unknown):Element[]{
 if(Array.isArray(value))return value.flatMap(nodes);
 if(!value||typeof value!=='object'||!('props' in value))return [];
 const element=value as Element;
 return [element,...nodes(element.props.children)];
}
const same=(a:unknown[],b:unknown[])=>a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]));

/** Exercise the actual canonical renderer and handlers with a simulated
 * native input, keyboard, text measurement, and speech adapter. No claim
 * about UIKit frame timing, cursor drawing or physical glass rendering. */
function mount(mode:Mode){
 const states:unknown[]=[],refs:Array<{current:unknown}>=[],memos:Array<{deps:unknown[];value:unknown}>=[],
  effects:Array<{deps:unknown[];cleanup?:()=>void}>=[];
 let si=0,ri=0,mi=0,ei=0,query='',phase:Phase='idle',sessionOpen=false,keyboardPhase:'hidden'|'showing'|'shown'|'hiding'='hidden',
  focused=false,enabled=true,dismissals=0,asks=0,scans=0,cancels=0,clearance=0;
 let transcript:(text:string)=>void=()=>{};
 let onNativeBlur:()=>void=()=>{};
 const nativeInput={blur:()=>{focused=false;onNativeBlur();}};
 const imperative={current:null as null|{cancelSpeech:()=>void}};
 const effect=(callback:()=>void|(()=>void),deps:unknown[])=>{
  const i=ei++,prior=effects[i];if(prior&&same(prior.deps,deps))return;
  prior?.cleanup?.();const cleanup=callback();
  effects[i]={deps,cleanup:typeof cleanup==='function'?cleanup:undefined};
 };
 const react={
  Fragment:'Fragment',
  createElement:(type:string|((props:unknown)=>Element),props:Record<string,unknown>|null,...children:unknown[])=>{
   const all={...props,children};
   if(type==='GlassSearchInput'&&props?.ref){
    (props.ref as {current:unknown}).current=nativeInput;onNativeBlur=props.onBlur as ()=>void;
   }
   return typeof type==='function'?type(all):{type,props:all};
  },
  forwardRef:(render:unknown)=>render,
  useState:(initial:unknown)=>{
   const i=si++;if(!(i in states))states[i]=typeof initial==='function'?initial():initial;
   return [states[i],(next:unknown)=>{states[i]=typeof next==='function'?next(states[i]):next;}];
  },
  useRef:(initial:unknown)=>{const i=ri++;return refs[i]??(refs[i]={current:initial});},
  useMemo:(fn:()=>unknown,deps:unknown[])=>{
   const i=mi++,prior=memos[i];if(prior&&same(prior.deps,deps))return prior.value;
   const value=fn();memos[i]={deps,value};return value;
  },
  useLayoutEffect:effect,useEffect:effect,
  useImperativeHandle:(ref:{current:unknown},make:()=>unknown)=>{ref.current=make();}
 };
 const modules:Record<string,unknown>={
  react,'react-native':{AccessibilityInfo:{announceForAccessibility:()=>{}},ActivityIndicator:'ActivityIndicator',
   Animated:{View:'AnimatedView'},Keyboard:{dismiss:()=>{dismissals++;nativeInput.blur();}},
   Platform:{OS:'ios'},Text:'Text',TextInput:'TextInput',View:'View',useWindowDimensions:()=>({fontScale:1})},
  'lucide-react-native':{Mic:'Mic',Search:'Search',ScanBarcode:'ScanBarcode',Sparkles:'Sparkles',Square:'Square',X:'X'},
  './FlatIconAction':{FlatIconAction:'FlatIconAction'},
  './GlassSurface':{GlassInteractionGroup:'GlassInteractionGroup',GlassSurface:'GlassSurface'},
  './GlassSearchInput':{GlassSearchInput:'GlassSearchInput'},
  './SystemGlassAction':{SystemGlassAction:'SystemGlassAction'},
  './MatteAction':{MatteAction:'MatteAction'},
  './BottomTaskDockTransition':{BottomTaskDockTransition:'BottomTaskDockTransition'},
  './tokens':tokens,'./taskDockGeometry':geometry,'./appearance':{useAppearance:()=>{}},
  './quickSearchKeyboard':{useQuickSearchKeyboardPhase:()=>keyboardPhase},
  './useInlineSpeechSearch':{useInlineSpeechSearch:({onTranscript}:{onTranscript:(text:string)=>void})=>{
   transcript=onTranscript;
   return {phase,busy:phase!=='idle',bars:Array(25).fill(1),
    begin:()=>{phase='requesting';},cancel:()=>{phase='idle';cancels++;},complete:()=>{phase='transcribing';}};
  }}
 };
 const exports={} as {QuickSearch:(props:unknown,ref:unknown)=>Element};
 runInNewContext(compiled.outputText,{exports,require:(name:string)=>{
  assert.ok(Object.hasOwn(modules,name),name);return modules[name];
 }},{filename:fileName});
 const change=(text:string)=>{query=text;};
 const reserve=(value:number)=>{clearance=value;};
 const render=()=>{
  si=ri=mi=ei=0;
  return exports.QuickSearch({mode,value:query,onChangeText:change,placeholder:'Search',label:'Search',
   testID:'query',sessionOpen,onActivate:()=>{sessionOpen=true;},onClose:()=>{sessionOpen=false;},
   placement:mode==='search'?'inline':'overlay',rootBottomInset:34,enabled,
   onContentClearanceChange:reserve,...(mode==='search-and-ask'?{
    leadingAction:{type:'PhotoMenu',props:{}},onAsk:()=>{asks++;},onScan:()=>{scans++;}
   }:{})},imperative);
 };
 const find=(id:string)=>nodes(render()).find(node=>node.props.testID===id);
 const get=(id:string)=>{const node=find(id);assert.ok(node,id);return node;};
 const press=(id:string)=>get(id).props.onPress();
 const snapshot=()=>{
  const dock=render(),all=nodes(dock);
  const group=all.find(node=>node.type==='GlassInteractionGroup')!;
  const pill=all.find(node=>node.props.testID==='quick-search-pill')!;
  const outer=all.find(node=>node.type==='SystemGlassAction');
  const slotWidth=outer?.props.size??0;
  const x=tokens.spacing.screen+geometry.taskDockExtraSideInset(dock.props.active);
  return {x,width:393-2*x-slotWidth-(outer?group.props.style.gap:0),
   height:pill.props.style.minHeight,radius:pill.props.radius,
   bottom:geometry.taskDockBottomClearance(34,dock.props.keyboardPresented,dock.props.active),
   slotWidth,active:dock.props.active,keyboard:dock.props.keyboardPresented};
 };
 const layout=(width:number,trailingWidth:number)=>{
  const all=nodes(render());
  all.find(n=>n.props.testID==='quick-search-pill')!.props.onLayout({nativeEvent:{layout:{width}}});
  all.find(n=>n.type==='View'&&n.props.onLayout)!.props.onLayout({nativeEvent:{layout:{width:trailingWidth}}});
 };
 const measureHandlers=()=>nodes(render()).filter(n=>n.type==='Text'&&n.props.onTextLayout).map(n=>n.props.onTextLayout);
 const apply=(handlers:((e:unknown)=>void)[],compact:number,expanded:number)=>{
  assert.equal(handlers.length,2);
  const event=(count:number)=>({nativeEvent:{lines:Array.from({length:count},()=>({width:80,height:26}))}});
  handlers[0]!(event(compact));handlers[1]!(event(expanded));
 };
 const badge=(id:string)=>{
  const wrapper=nodes(get(id)).find(node=>node.type==='View')!;
  const glyph=nodes(wrapper).find(node=>node.type==='X')!;
  return {width:wrapper.props.style.width,height:wrapper.props.style.height,
   radius:wrapper.props.style.borderRadius,fill:wrapper.props.style.backgroundColor,
   ink:glyph.props.color,size:glyph.props.size};
 };
 return {find,get,press,snapshot,layout,measureHandlers,apply,badge,query:()=>query,
  dismissals:()=>dismissals,asks:()=>asks,scans:()=>scans,cancels:()=>cancels,clearance:()=>clearance,
  focus:()=>{focused=true;get('query').props.onFocus();},focused:()=>focused,
  blur:()=>{nativeInput.blur();},setKeyboard:(value:boolean)=>{keyboardPhase=value?'shown':'hidden';},
  willShow:()=>{keyboardPhase='showing';},willHide:()=>{keyboardPhase='hiding';},
  type:(text:string)=>get('query').props.onChangeText(text),
  recording:()=>{phase='recording';},end:(text:string)=>{phase='idle';if(text)transcript(text);},
  disable:()=>{enabled=false;},cancelFromParent:()=>imperative.current?.cancelSpeech()};
}

for(const mode of ['search','search-and-ask'] as const){
 test(mode+' has intentional rest width, canonical active width and restored resting geometry after keyboard Search',()=>{
  const field=mount(mode),rest=field.snapshot();
  assert.deepEqual(rest,{x:29,width:mode==='search'?335:279,height:48,radius:24,bottom:29,
   slotWidth:mode==='search'?0:48,active:false,keyboard:false});
  assert.equal(!!field.find('quick-search-scan'),mode==='search-and-ask');
  if(mode==='search-and-ask'){field.press('quick-search-scan');assert.equal(field.scans(),1);}
  field.focus();
  const active={x:17,width:303,height:48,radius:24,bottom:8,slotWidth:48,active:true,keyboard:true};
  assert.deepEqual(field.snapshot(),{...active,bottom:17,keyboard:false},'active width and Close appear immediately on focus');
  field.willShow();assert.deepEqual(field.snapshot(),active,'8pt keyboard target at WillShow');
  field.setKeyboard(true);assert.deepEqual(field.snapshot(),active,'DidShow never changes active geometry');
  field.type('apple');
  const inputRef=field.get('query').props.ref;
  assert.equal(!!field.find('food-quick-ask'),mode==='search-and-ask');
  field.blur();assert.deepEqual(field.snapshot(),active,'blur alone must not change clearance before native WillHide');
  field.willHide();assert.deepEqual(field.snapshot(),{...rest,width:279,slotWidth:48},'resting target participates in keyboard hide animation');
  field.setKeyboard(false);
  const populatedRest={...rest,width:279,slotWidth:48};
  assert.deepEqual(field.snapshot(),populatedRest,'resting width includes external Close');
  assert.ok(field.find('quick-search-close'));
  assert.equal(field.query(),'apple');assert.equal(field.asks(),0);
  field.focus();field.willShow();assert.deepEqual(field.snapshot(),active,'refocus restores active geometry with retained query');
  field.setKeyboard(true);assert.deepEqual(field.snapshot(),active);
  const before=field.dismissals();
  field.press('quick-search-clear-text');assert.equal(field.query(),'');assert.equal(field.dismissals(),before);
  assert.equal(field.focused(),true);assert.equal(field.get('query').props.ref,inputRef);
  assert.deepEqual(field.snapshot(),active,'empty active search remains active');
  field.blur();field.setKeyboard(false);assert.deepEqual(field.snapshot(),populatedRest,'cleared but open search is inactive');
  assert.ok(field.find('quick-search-close'));
  field.press('quick-search-close');field.setKeyboard(false);
  assert.deepEqual(field.snapshot(),rest);assert.equal(field.query(),'');
 });

 test(mode+' voice activation, cancel/stop/loader/clear, explicit Ask and repeated sessions',()=>{
  const field=mount(mode);const inputRef=field.get('query').props.ref;
  const settled={x:29,width:279,height:48,radius:24,bottom:29,slotWidth:48,active:false,keyboard:false};
  for(let run=0;run<3;run++){
   field.press('quick-search-mic');assert.deepEqual(field.snapshot(),settled,'voice uses resting group bounds');
   const cancel=field.badge('quick-search-voice-cancel');
   assert.ok(field.find('quick-search-close'));assert.equal(field.get('query').props.editable,false);
   assert.equal(field.get('query').props.ref,inputRef);
   field.recording();assert.ok(field.find('quick-search-waveform'));
   assert.deepEqual(field.snapshot(),settled,'recording must not expand or descend');
   field.press('quick-search-voice-stop');
   assert.equal(field.get('quick-search-voice-stop').props.disabled,true);
   assert.ok(field.find('quick-search-voice-content'));assert.ok(field.find('quick-search-close'));
   assert.deepEqual(field.snapshot(),settled,'transcription retains resting geometry');
   if(run===0){field.press('quick-search-voice-cancel');assert.equal(field.query(),'');}
   else if(run===1){
    field.end('chicken breast');assert.equal(field.query(),'chicken breast');assert.equal(field.asks(),0);
    assert.deepEqual(field.snapshot(),settled,'transcript retains Close but restores original group bounds');
    assert.equal(field.get('query').props.editable,true);assert.equal(field.focused(),false);
    assert.equal(field.get('query').props.ref,inputRef);
    assert.deepEqual(field.badge('quick-search-clear-text'),cancel);
    if(mode==='search-and-ask'){field.press('food-quick-ask');assert.equal(field.asks(),1);}
    field.press('quick-search-clear-text');assert.equal(field.query(),'');
   }else{
    field.press('quick-search-close');assert.equal(field.snapshot().active,false);break;
   }
   assert.deepEqual(field.snapshot(),settled);
  }
  field.focus();field.willShow();field.setKeyboard(true);field.press('quick-search-mic');
  assert.equal(field.focused(),false);assert.equal(field.snapshot().bottom,8);
  field.willHide();assert.deepEqual(field.snapshot(),settled,'keyboard-to-voice targets resting width at WillHide');
  field.setKeyboard(false);assert.deepEqual(field.snapshot(),settled,'DidHide cannot move voice dock again');
  field.cancelFromParent();field.disable();assert.equal(field.get('query').props.editable,false);
 });

 test(mode+' uses actual compact action width, four-line cap, stale measurement rejection and the same input',()=>{
  const field=mount(mode);field.focus();field.type('long text');
  const ref=field.get('query').props.ref;
  field.layout(303,mode==='search'?44:116);
  const first=field.measureHandlers();
  field.apply(first,2,1);assert.equal(field.get('query').props.style.height,30);
  assert.equal(field.get('query').props.style.marginBottom,8,'moves editor above the action row');
  field.type('pasted very long query');field.layout(303,mode==='search'?44:116);
  const second=field.measureHandlers();field.apply(second,5,5);
  assert.equal(field.get('query').props.style.height,108);assert.equal(field.get('query').props.scrollEnabled,true);
  assert.equal(field.clearance(),geometry.taskDockContentClearance(108,true));
  field.type('short');field.layout(303,mode==='search'?44:116);
  field.apply(field.measureHandlers(),1,1);
  field.apply(first,4,5);field.apply(second,4,5);
  assert.equal(field.get('query').props.style.height,30);
  assert.equal(field.get('query').props.style.marginBottom,0);
  assert.equal(field.get('query').props.scrollEnabled,false);assert.equal(field.get('query').props.ref,ref);
  field.type('');field.press('quick-search-mic');field.recording();field.press('quick-search-voice-stop');
  field.end('a long dictated phrase');
  assert.equal(field.snapshot().bottom,29);assert.equal(field.snapshot().width,279);
  field.layout(279,mode==='search'?44:116);
  field.apply(field.measureHandlers(),3,2);
  assert.equal(field.get('query').props.style.height,56);assert.equal(field.asks(),0);
  assert.ok(field.find('quick-search-close'));
  assert.equal(field.snapshot().width,279);
  field.focus();field.willShow();field.layout(303,mode==='search'?44:116);
  field.apply(field.measureHandlers(),3,2);
  assert.equal(field.get('query').props.style.height,56,'opening preserves expanded editor');
  assert.equal(field.snapshot().bottom,8);assert.equal(field.snapshot().width,303);
  field.setKeyboard(true);assert.equal(field.get('query').props.style.height,56);
  field.blur();field.willHide();field.layout(279,mode==='search'?44:116);
  assert.equal(field.snapshot().bottom,29);assert.equal(field.snapshot().width,279);
  field.setKeyboard(false);
  field.apply(field.measureHandlers(),4,3);
  assert.equal(field.get('query').props.style.height,82,'long text stays expanded at narrower resting width');
  assert.equal(field.snapshot().bottom,29);assert.equal(field.snapshot().width,279);
  assert.equal(field.query(),'a long dictated phrase');assert.ok(field.find('quick-search-close'));
  field.focus();field.setKeyboard(true);field.snapshot();
  field.willHide();assert.equal(field.snapshot().active,false,'native WillHide without onBlur targets resting geometry');
  field.setKeyboard(false);assert.equal(field.snapshot().active,false,'DidHide cannot move the dock again');
  if(mode==='search'){field.type('rice\nchicken');assert.equal(field.query(),'rice chicken');}
  assert.equal(field.get('query').props.ref,ref);
 });
}
