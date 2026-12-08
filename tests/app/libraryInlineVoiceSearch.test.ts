import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const read=(path:string)=>readFileSync(path,'utf8');

test('Library uses the original glass dock, one inline query, and four real voice states',()=>{
 const field=read('src/ui/SearchField.tsx'),voice=read('src/ui/useInlineSpeechSearch.ts'),page=read('app/library/[category].tsx');
 assert.equal((field.match(/<GlassSearchInput /g)||[]).length,1);
 assert.match(field,/<BottomTaskDockTransition placement="inline" keyboardFocused=\{keyboardFocused\} active=\{active\} rootBottomInset=\{rootBottomInset\}>/);
 assert.match(field,/testID="library-search-mic"/);
 assert.match(field,/<Search size=\{20\} color=\{colors.ink\} accessible=\{false\}\/>/);
 assert.match(field,/<Mic size=\{21\} color=\{colors.ink\}\/>/);
 assert.match(field,/testID="library-voice-cancel" onPress=\{voice.cancel\}/);
 assert.match(field,/testID="library-voice-stop"/);
 assert.match(field,/onPress=\{voice.complete\}/);
 assert.match(field,/testID="library-voice-waveform"/);
 assert.match(field,/'Starting…':'Transcribing'/);
 assert.match(field,/<ActivityIndicator /);
 assert.match(field,/value.length>0\?/);
 assert.match(field,/testID="library-search-clear-text" onPress=\{\(\)=>onChangeText\(''\)\}/);
 assert.match(field,/onChangeText\(text\);setActivated\(true\)/);
 assert.match(field,/active&&!voice.busy&&<SystemGlassAction/);
 assert.match(page,/voiceEnabled=\{editing===null\}/);
 assert.doesNotMatch(field,/<FloatingModal|<FixedModal|<VoiceRecorderModal|<Modal /);
 assert.match(voice,/onVolume:value=>/);
 assert.match(voice,/history.current.push\(meterLevel\(value\)\);history.current.shift\(\)/);
 assert.match(voice,/useNativeDriver:true/);
 assert.match(voice,/set\('transcribing'\);finish\(\)/);
 assert.match(voice,/if\(text\)callback.current\(text\)/);
 assert.match(voice,/generation.current\+\+;stop\(\)/);
 assert.match(voice,/useFocusEffect/);
 assert.match(voice,/onInterrupted/);
 assert.doesNotMatch(voice,/setTimeout|setInterval|Math.random|ExpoSpeechRecognitionModule/);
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
 for(const fileName of ['src/ui/SearchField.tsx','src/ui/useInlineSpeechSearch.ts','src/ui/NativeSpeech.ios.ts','src/ui/NativeSpeech.ts','app/library/[category].tsx','app/(main)/_layout.ios.tsx']){
  const compiled=ts.transpileModule(read(fileName),{fileName,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX}});
  assert.deepEqual(compiled.diagnostics?.filter(issue=>issue.category===ts.DiagnosticCategory.Error),[],fileName);
 }
});
