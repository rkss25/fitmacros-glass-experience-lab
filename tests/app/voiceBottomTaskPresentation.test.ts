import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import ts from 'typescript';

const read=(path:string)=>readFileSync(path,'utf8');

test('voice is an inline composer state, not a modal or a second native text input',()=>{
 const quick=read('src/ui/QuickSearch.tsx'),log=read('src/ui/LoggingModal.tsx'),library=read('app/library/[category].tsx');
 assert.equal(existsSync('src/ui/VoiceRecorderModal.tsx'),false);
 assert.equal((quick.match(/<GlassSearchInput /g)||[]).length,1);
 assert.match(quick,/editable=\{enabled&&!voice.busy\}/);
 assert.match(quick,/testID="quick-search-waveform"/);
 assert.match(quick,/'Starting…':'Transcribing'/);
 assert.match(quick,/\{hasClose\?<SystemGlassAction/);
 assert.match(quick,/voice.cancel\(\);setFocused\(false\);inputRef.current\?\.blur\(\);Keyboard.dismiss\(\)/);
 assert.match(log,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"/);
 assert.match(library,/<QuickSearch ref=\{quickSearch\} mode="search" placement="inline"/);
 assert.match(log,/onAsk=\{interpret\}/);
 assert.equal((log.match(/libraryInterpret\(/g)||[]).length,1);
 assert.doesNotMatch(log,/VoiceRecorderModal|voiceOpen|voicePhase|onUse=/);
 assert.doesNotMatch(quick,/<FloatingModal|<FixedModal|<Modal |libraryInterpret|onSubmitEditing/);
});

test('default and calendar modal presentation retain their shared role ownership',()=>{
 const modal=read('src/ui/ModalPresentation.tsx');
 assert.match(modal,/variant\?:'default'\|'calendar'\|'bottomTask'/);
 assert.match(modal,/const isBottomTask=variant==='bottomTask'/);
 assert.match(modal,/const calendarBody=<View style=\{\{flex:1,alignItems:'center',justifyContent:'flex-end',/);
 assert.match(modal,/const body=<View style=\{\{flex:1,alignItems:'center',justifyContent:isBottomTask\?'flex-end':'center'/);
 assert.match(modal,/return <Modal visible=\{visible\} transparent animationType=\{Platform\.OS==='ios'\?'fade':'none'\}/);
 for(const path of ['src/ui/ModalPresentation.tsx','src/ui/QuickSearch.tsx','src/ui/LoggingModal.tsx','app/library/[category].tsx']){
  const diagnostics=ts.transpileModule(read(path),{fileName:path,reportDiagnostics:true,
   compilerOptions:{jsx:ts.JsxEmit.ReactJSX}}).diagnostics??[];
  assert.deepEqual(diagnostics.filter(issue=>issue.category===ts.DiagnosticCategory.Error)
   .map(issue=>ts.flattenDiagnosticMessageText(issue.messageText,' ')),[],path+' must be parseable TSX');
 }
});
