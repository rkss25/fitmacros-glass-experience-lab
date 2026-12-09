import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=(path:string)=>readFileSync(path,'utf8');

test('both modes use one persistent native editor and the same four inline speech phases',()=>{
 const quick=read('src/ui/QuickSearch.tsx'),voice=read('src/ui/useInlineSpeechSearch.ts');
 const page=read('app/library/[category].tsx'),log=read('src/ui/LoggingModal.tsx');
 assert.equal((quick.match(/<GlassSearchInput /g)||[]).length,1);
 assert.match(quick,/testID="quick-search-mic"/);
 assert.match(quick,/<Search size=\{20\} color=\{colors.ink\} accessible=\{false\}\/>/);
 assert.match(quick,/<Mic size=\{21\} color=\{colors.ink\}\/>/);
 assert.match(quick,/testID="quick-search-voice-cancel" onPress=\{voice.cancel\}/);
 assert.match(quick,/testID="quick-search-voice-stop"/);
 assert.match(quick,/onPress=\{voice.complete\}/);
 assert.match(quick,/testID="quick-search-waveform"/);
 assert.match(quick,/'Starting…':'Transcribing'/);
 assert.match(quick,/<ActivityIndicator /);
 assert.match(quick,/testID="quick-search-clear-text" onPress=\{\(\)=>changeText\(''\)\}/);
 assert.match(quick,/onTranscript:changeText/);
 assert.match(quick,/activate\(\);setFocused\(false\);inputRef.current\?\.blur\(\);Keyboard.dismiss\(\);voice.begin\(\)/);
 assert.match(quick,/\{hasClose\?<SystemGlassAction size=\{controlSizes.confirmation\} label="Close search"/);
 assert.match(quick,/<InnerAction label="Cancel recording"/);
 assert.match(quick,/<InnerAction label="Clear search text"/);
 assert.match(quick,/function InnerAction[\s\S]*?<FlatIconAction label=\{label\} testID=\{testID\} immediate[\s\S]*?width:32,height:32,borderRadius:16[\s\S]*?<X size=\{20\} color=\{colors.ink\}\/>/);
 assert.match(page,/enabled=\{editing===null\}/);
 assert.match(log,/enabled=\{open&&screen!=='review'&&cameraPhase==='idle'\}/);
 assert.doesNotMatch(quick+log,/<VoiceRecorderModal/);
 assert.match(voice,/onVolume:value=>/);
 assert.match(voice,/history.current.push\(meterLevel\(value\)\);history.current.shift\(\)/);
 assert.match(voice,/useNativeDriver:true/);
 assert.match(voice,/set\('transcribing'\);finish\(\)/);
 assert.match(voice,/if\(text\)callback.current\(text\)/);
 assert.match(voice,/generation.current\+\+;clearPresentation\(\);stop\(\)/);
 assert.match(voice,/useFocusEffect/);
 assert.match(voice,/onInterrupted/);
 assert.match(voice,/minimumTranscribingMs=600/);
 assert.match(voice,/presentationTimer\.current=setTimeout\(deliver,remaining\)/);
 assert.match(voice,/clearTimeout\(presentationTimer\.current\)/);
 assert.doesNotMatch(voice,/setInterval|Math.random|ExpoSpeechRecognitionModule|libraryInterpret/);
});

test('Plus preserves detached native Search-role presentation and automatic activation',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 const plus=tabs.slice(tabs.indexOf('<NativeTabs.Trigger name="log"'));
 assert.match(plus,/role="search"/);
 assert.doesNotMatch(plus,/disableAutomaticSearchActivation/);
 assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','outlook','library','log']);
 assert.doesNotMatch(plus,/\sdisabled(?:[\s=>]|$)|tabPress|hidden=\{/);
 assert.match(plus,/<NativeTabs.Trigger.Icon sf="plus"\/>/);
 assert.match(tabs,/tintColor=\{nativeAccent\} minimizeBehavior="never"/);
});

test('changed speech, search, and tab sources parse as TypeScript',()=>{
 for(const fileName of ['src/ui/QuickSearch.tsx','src/ui/SearchField.tsx','src/ui/quickSearchKeyboard.ts','src/ui/useInlineSpeechSearch.ts','src/ui/NativeSpeech.ios.ts','src/ui/NativeSpeech.ts','app/library/[category].tsx','app/(main)/_layout.ios.tsx']){
  const compiled=ts.transpileModule(read(fileName),{fileName,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX}});
  assert.deepEqual(compiled.diagnostics?.filter(issue=>issue.category===ts.DiagnosticCategory.Error),[],fileName);
 }
});
