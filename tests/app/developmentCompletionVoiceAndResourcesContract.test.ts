import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('Android voice uses the existing native speech module instead of the unavailable web adapter',()=>{
 const android=source('src/ui/NativeSpeech.android.ts');
 const logging=source('src/ui/LoggingModal.tsx');
 const fallback=source('src/ui/NativeSpeech.ts');
 assert.match(android,/ExpoSpeechRecognitionModule/);
 assert.match(android,/export function useNativeSpeech\(\)/);
 assert.match(logging,/nativeSpeechDevice=Platform.OS==='ios'\|\|Platform.OS==='android'/);
 assert.match(logging,/const startVoice=\(\)=>\{\s*if\(nativeSpeechDevice\)/);
 assert.match(logging,/void startNativeSpeech\(\{/);
 assert.match(logging,/if\(Platform.OS!=='web'\|\|typeof window==='undefined'\)/);
 assert.match(fallback,/const unavailable=async/);
});

test('Android recognizer requests permission, waits for inactivity and cancels stale permission results',()=>{
 const s=source('src/ui/NativeSpeech.android.ts');
 assert.match(s,/requestGeneration=useRef\(0\)/);
 assert.match(s,/const generation=\+\+requestGeneration\.current/);
 assert.match(s,/ExpoSpeechRecognitionModule\.isRecognitionAvailable\(\)/);
 assert.match(s,/ExpoSpeechRecognitionModule\.requestPermissionsAsync\(\)/);
 assert.match(s,/requestGeneration\.current!==generation\|\|phase\.current!=='permission'/);
 assert.match(s,/ExpoSpeechRecognitionModule\.getStateAsync\(\)/);
 assert.match(s,/nativeState!=='inactive'/);
 assert.match(s,/ExpoSpeechRecognitionModule\.start\(\{lang:'en-US',interimResults:true,continuous:false\}\)/);
});

test('Android retries serialize after native end and speech callbacks cannot survive closing',()=>{
 const s=source('src/ui/NativeSpeech.android.ts');
 assert.match(s,/phase\.current==='stopping'/);
 assert.match(s,/queued\.current=handlers/);
 assert.match(s,/requestGeneration\.current\+\+/);
 assert.match(s,/ExpoSpeechRecognitionModule\.abort\(\)/);
 assert.match(s,/ExpoSpeechRecognitionModule\.addListener\('end'/);
 assert.match(s,/if\(wasStopping&&queued\.current\)/);
 assert.match(s,/const next=queued\.current;queued\.current=null;/);
 assert.match(s,/void start\(next\)/);
 assert.match(s,/AppState\.addEventListener\('change'/);
 assert.match(s,/if\(next==='background'&&phase\.current!=='idle'\)stop\(\)/);
 assert.match(s,/listeners\.forEach\(listener=>listener\.remove\(\)\)/);
 assert.match(s,/if\(event\.error==='aborted'/);
});

test('Android speech reuses existing permissions configuration and leaves iOS dismissal sequencing untouched',()=>{
 const config=source('app.json');
 const logging=source('src/ui/LoggingModal.tsx');
 const ios=source('src/ui/NativeSpeech.ios.ts');
 assert.match(config,/"expo-speech-recognition"/);
 assert.match(config,/"microphonePermission"/);
 assert.match(config,/"speechRecognitionPermission"/);
 assert.match(logging,/if\(nativeIos\)\{\s*\/\/ Wait for UIKit to finish dismissing the FixedModal/);
 assert.match(logging,/onDismissComplete=\{nativeIos\?voiceDidDismiss:undefined\}/);
 assert.match(ios,/ExpoSpeechRecognitionModule\.addListener\('end'/);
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
