import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';

const read=(path:string)=>readFileSync(path,'utf8');

test('Voice uses the canonical floating shell as an 8pt inset, fixed-height bottom task',()=>{
 const voice=read('src/ui/VoiceRecorderModal.tsx');
 const modal=read('src/ui/ModalPresentation.tsx');
 assert.match(voice,/export const voiceSheetHeight=352/);
 assert.match(voice,/<FloatingModal variant="bottomTask" fixedHeight=\{voiceSheetHeight\} testID="voice-bottom-sheet"/);
 assert.match(modal,/variant\?:'default'\|'calendar'\|'bottomTask'/);
 assert.match(modal,/const isBottomTask=variant==='bottomTask'/);
 assert.match(modal,/const open=!isCalendar&&!isBottomTask&&placement==='anchored'/);
 assert.match(modal,/width-2\*\(isBottomTask\?spacing\.sm:spacing\.screen\)/);
 assert.match(modal,/const bottomTaskHeight=isBottomTask\?Math\.min\(fixedHeight\?\?352,/);
 assert.match(modal,/height:bottomTaskHeight/);
 assert.match(modal,/justifyContent:isBottomTask\?'flex-end':'center'/);
 assert.match(modal,/paddingBottom:isBottomTask\?spacing\.sm:insets\.bottom\+keyboardHeight/);
 assert.match(modal,/height:isBottomTask\?'100%':undefined/);
 assert.match(modal,/paddingBottom:isBottomTask\?Math\.max\(spacing\.base,insets\.bottom-spacing\.sm\)/);
 assert.match(voice,/<ScrollView style=\{\{maxHeight:72,flexGrow:0,alignSelf:'stretch'\}\}/);
 assert.match(voice,/disabled=\{!transcript\.trim\(\)\}/);
});

test('quick search dock stays absent from opening through native voice dismissal',()=>{
 const log=read('src/ui/LoggingModal.tsx');
 assert.match(log,/const browseScreen=screen==='review'\?reviewOrigin:screen;/);
 assert.match(log,/\(browseScreen==='suggestions'\|\|browseScreen==='search'\)&&!voiceOpen&&voicePhase==='idle'&&/);
 assert.match(log,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{geometry.safeAreaBottom\}>/);
 assert.match(log,/const openVoice=\(\)=>\{\s*Keyboard\.dismiss\(\);\s*setVoiceOpen\(true\)/);
 assert.match(log,/if\(nativeIos\)\{\s*\/\/ The routed page remains mounted underneath the native voice presentation\.\s*setVoicePhase\('presented'\)/);
 assert.match(log,/if\(nativeIos&&voicePhase!=='idle'\)setVoicePhase\('closing'\)/);
 assert.match(log,/if\(nativeIos&&voicePhase==='closing'\)setVoicePhase\('idle'\)/);
 assert.match(log,/onDismissComplete=\{nativeIos\?voiceDidDismiss:undefined\}/);
 assert.match(log,/onShown=\{nativeIos\?startVoice:undefined\}/);
 assert.match(log,/onRestart=\{startVoice\} onClose=\{closeVoice\} onUse=/);
 assert.doesNotMatch(log,/setTimeout\([^)]*voice|opacity:voiceOpen\?|translateY:voiceOpen\?/);
});

test('default and calendar modal presentation remain distinct and untouched by the voice role',()=>{
 const modal=read('src/ui/ModalPresentation.tsx');
 const voice=read('src/ui/VoiceRecorderModal.tsx');
 assert.match(modal,/const calendarBody=<View style=\{\{flex:1,alignItems:'center',justifyContent:'flex-end',/);
 assert.match(modal,/const body=<View style=\{\{flex:1,alignItems:'center',justifyContent:isBottomTask\?'flex-end':'center'/);
 assert.match(modal,/return <Modal visible=\{visible\} transparent animationType=\{Platform\.OS==='ios'\?'fade':'none'\}/);
 assert.match(voice,/label="Close voice recording"/);
 assert.match(voice,/label="Retry voice recording"/);
 assert.match(voice,/label="Continue"/);
 assert.match(voice,/<Mic color="#FFFFFF" size=\{32\}\/>/);
 assert.doesNotMatch(voice,/BottomSheet|new Modal|createPortal/);
 for(const path of ['src/ui/ModalPresentation.tsx','src/ui/VoiceRecorderModal.tsx','src/ui/LoggingModal.tsx']){
  const src=read(path);
  const diagnostics=ts.transpileModule(src,{fileName:path,reportDiagnostics:true,
   compilerOptions:{jsx:ts.JsxEmit.ReactJSX}}).diagnostics??[];
  assert.deepEqual(diagnostics.filter(issue=>issue.category===ts.DiagnosticCategory.Error)
   .map(issue=>ts.flattenDiagnosticMessageText(issue.messageText,' ')),[],path+' must be parseable TSX');
 }
});
