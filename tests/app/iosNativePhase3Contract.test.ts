import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('native repeat reorder highlights follow changed row index',()=>{
 const widget=src('src/ui/WidgetManager.tsx');
 assert.match(widget,/\[index,reordering,moving,reduced,highlight\]/);
 assert.match(widget,/if\(Platform.OS==='ios'\)return;/);
 assert.doesNotMatch(widget,/LayoutAnimation\.configureNext/);
 assert.match(widget,/moveMetric\(old,metric,direction,kind\)/);
});

test('iPhone photo, gallery, and system camera actions are guarded against double dispatch',()=>{
 const camera=src('src/ui/CameraCapture.tsx');
 assert.match(camera,/capturePending=useRef\(false\),galleryPending=useRef\(false\),systemCameraPending=useRef\(false\)/);
 assert.match(camera,/if\(Platform.OS==='ios'&&capturePending\.current\)return/);
 assert.match(camera,/if\(Platform.OS==='ios'&&galleryPending\.current\)return/);
 assert.match(camera,/if\(usingSystemCamera\|\|systemCameraPending\.current\)return/);
 assert.match(camera,/finally\{capturePending\.current=false;\}/);
 assert.match(camera,/finally\{galleryPending\.current=false;\}/);
 assert.match(camera,/systemCameraPending\.current=false/);
 assert.match(camera,/onMountError=/);
});

test('cancelled native microphone permission flows cannot start an outdated recognizer',()=>{
 const speech=src('src/ui/NativeSpeech.ios.ts');
 assert.match(speech,/const requestGeneration=useRef\(0\)/);
 assert.match(speech,/const generation=\+\+requestGeneration\.current/);
 assert.match(speech,/if\(requestGeneration\.current!==generation\|\|active\.current!==handlers\)return false/);
 assert.match(speech,/requestGeneration\.current\+\+;/);
 assert.match(speech,/const invalidatePending=useCallback/);
 assert.match(speech,/return \(\)=>\{\s*invalidatePending\(\)/);
 assert.match(speech,/\},\[invalidatePending\]\);/);
 assert.match(speech,/ExpoSpeechRecognitionModule\.abort\(\)/);
});
