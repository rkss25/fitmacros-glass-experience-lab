import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('Copy and Move acquire one synchronous submission gate before invoking either operation',()=>{
 const sheet=source('src/ui/MealDestinationSheet.tsx');
 const gate=source('src/ui/submissionGate.ts');
 assert.match(sheet,/const gate=useRef\(createSubmissionGate\(\)\)/);
 assert.match(sheet,/if\(!valid\|\|gate.current.locked\)return/);
 assert.match(sheet,/await gate.current.run\(\(\)=>copy\?/);
 assert.match(gate,/if\(status!=='idle'\)return false/);
 assert.match(gate,/status='completed'/);
 assert.match(gate,/catch\(error\)\{status='idle';throw error;\}/);
 assert.doesNotMatch(sheet,/if\(copy\)\{onCopy\?/);
});
test('native camera asynchronous results cannot be delivered from invalidated sessions',()=>{
 const camera=source('src/ui/CameraCapture.tsx');
 assert.match(camera,/const mounted=useRef\(true\),session=useRef\(0\)/);
 assert.match(camera,/return \(\)=>\{mounted.current=false;invalidateSession\(\);\}/);
 assert.match(camera,/const invalidateSession=useCallback\(\(\)=>\{session.current\+\+;\},\[\]\)/);
 assert.match(camera,/useEffect\(\(\)=>\{if\(Platform.OS==='ios'\)invalidateSession\(\);\},\[mode,invalidateSession\]\)/);
 assert.match(camera,/!systemCameraPending.current&&!galleryPending.current/);
 assert.match(camera,/!result.canceled&&result.assets\[0\]&&mounted.current&&session.current===started/);
 assert.match(camera,/!picked.canceled&&picked.assets\[0\]&&mounted.current&&session.current===started/);
 assert.match(camera,/picture\?\.uri&&mounted.current&&session.current===started/);
});
test('native speech serializes retries using a real native end signal',()=>{
 const speech=source('src/ui/NativeSpeech.ios.ts');
 assert.match(speech,/type Phase='idle'\|'permission'\|'starting'\|'listening'\|'finishing'\|'stopping'/);
 assert.match(speech,/if\(phase==='stopping'\)/);
 assert.match(speech,/queued=session/);
 assert.match(speech,/ExpoSpeechRecognitionModule.getStateAsync\(\)/);
 assert.match(speech,/ExpoSpeechRecognitionModule.addListener\('end'/);
 assert.match(speech,/if\(next\)void begin\(next\)/);
 assert.match(speech,/if\(phase==='idle'\|\|phase==='permission'\)return/);
 assert.match(speech,/if\(next!=='background'\)return/);
});
test('retired pilots cannot own native selection or a competing gesture',()=>{
 const native=source('app/(main)/_layout.ios.tsx');
 const metric=source('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(native,/from 'expo-router\/native-tabs'/);
 assert.match(metric,/community\/segmented-control/);
 assert.doesNotMatch(native,/Gesture.Pan|SlidingSelectionFill|withSpring/);
});
