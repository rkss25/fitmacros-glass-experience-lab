import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('iOS-only scope retains the one native speech and permissions owner',()=>{
 const config=JSON.parse(source('app.json')).expo;
 assert.deepEqual(config.platforms,['ios']);
 assert.equal(existsSync('src/ui/NativeSpeech.android.ts'),false);
 const native=source('src/ui/NativeSpeech.ios.ts');
 const logging=source('src/ui/LoggingModal.tsx');
 assert.match(native,/ExpoSpeechRecognitionModule/);
 assert.match(native,/export function useNativeSpeech\(\)/);
 assert.match(logging,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask"/);
 assert.match(source('src/ui/QuickSearch.tsx'),/useInlineSpeechSearch\(/);
 assert.match(source('src/ui/useInlineSpeechSearch.ts'),/const \{start,stop,finish\}=useNativeSpeech\(\)/);
 assert.match(source('app.json'),/"microphonePermission"/);
 assert.match(source('app.json'),/"speechRecognitionPermission"/);
});

test('iOS recognizer serializes permissions, native restart and background cleanup',()=>{
 const native=source('src/ui/NativeSpeech.ios.ts');
 assert.match(native,/let generation=0/);
 assert.match(native,/generation!==request/);
 assert.match(native,/ExpoSpeechRecognitionModule\.requestPermissionsAsync\(\)/);
 assert.match(native,/ExpoSpeechRecognitionModule\.getStateAsync\(\)/);
 assert.match(native,/phase==='stopping'/);
 assert.match(native,/queued=session/);
 assert.match(native,/ExpoSpeechRecognitionModule\.addListener\('end'/);
 assert.match(native,/if\(next\)void begin\(next\)/);
 assert.match(native,/AppState\.addEventListener\('change'/);
 assert.match(native,/listeners\.forEach\(listener=>listener\.remove\(\)\)/);
});

test('shared Log Food speech uses one native lease and no superseded recorder modal',()=>{
 const logging=source('src/ui/LoggingModal.tsx'),native=source('src/ui/NativeSpeech.ios.ts');
 const inline=source('src/ui/useInlineSpeechSearch.ts');
 assert.equal(existsSync('src/ui/VoiceRecorderModal.tsx'),false);
 assert.doesNotMatch(logging,/voiceDidDismiss|voicePhase|startNativeSpeech|VoiceRecorderModal/);
 assert.match(logging,/cancelSearchSpeech\(\);setMessage\(''\);closeComposer\(\)/);
 assert.match(inline,/onTranscript/);
 assert.match(native,/if\(phase==='idle'\|\|phase==='permission'\)return/);
 assert.match(native,/if\(--users===0\)\{queued=null;detachIfIdle\(\);\}/);
});

test('Pages offers actual primary and secondary routes rather than a partial placeholder',()=>{
 const s=source('app/pages.tsx');
 for(const route of ['/today','/insights','/outlook','/library','/profile','/goals','/appearance','/resources','/about','/settings'])
  assert.ok(s.includes("route:'"+route+"'"),'missing real route '+route);
 assert.match(s,/router\.push\(item\.route\)/);
 assert.match(s,/SettingsNavigationRow/);
 assert.doesNotMatch(s,/being expanded|coming soon|placeholder/i);
});

test('Help has working local guide links and does not invent an external support service',()=>{
 const s=source('app/resources.tsx');
 for(const id of ['help-open-logs','help-open-library','help-open-outlook','help-open-demo-tools'])
  assert.ok(s.includes(id),'missing help navigation '+id);
 assert.match(s,/unknown value is not automatically zero/);
 assert.match(s,/no external support account or service is connected/i);
 assert.doesNotMatch(s,/More resources are coming|clearly identified placeholder/);
 assert.doesNotMatch(s,/mailto:|https?:\/\//);
});

test('About explains actual demo boundaries and routes to help and reset',()=>{
 const s=source('app/about.tsx');
 assert.match(s,/not a production fitmacros account/i);
 assert.match(s,/no AI nutrition estimation service is connected/i);
 assert.match(s,/about-demo-tools/);
 assert.match(s,/about-help-resources/);
 assert.doesNotMatch(s,/will be added later/);
});

test('Appearance copy matches existing neutral light and black dark materials without changing the accent',()=>{
 const appearance=source('app/appearance.tsx');
 const tokens=source('src/ui/tokens.ts');
 assert.match(appearance,/Soft Neutral Surfaces & Glass/);
 assert.match(appearance,/Black Canvas & Raised Neutral Cards/);
 assert.doesNotMatch(appearance,/The Original Porcelain|Deep Charcoal Surfaces/);
 assert.match(tokens,/#007AFF/);
 assert.match(tokens,/#0A84FF/);
});
