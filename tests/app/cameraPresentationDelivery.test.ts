import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('the immersive camera stops forwarding at native close, before retained content unmounts',()=>{
 const camera=readFileSync('src/ui/FullscreenCamera.tsx','utf8');
 const modal=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 assert.match(modal,/onIsPresentedChange=\{next=>\{if\(!next&&visible.*\)onClose\(\);/);
 const native=camera.slice(camera.indexOf("if(Platform.OS==='ios')return <FixedModal"),camera.indexOf('return <Modal'));
 assert.match(native,/onClose=\{closeNative\}/);
 assert.match(native,/onPhoto=\{relay\(/);
 assert.match(native,/onBarcode=\{relay\(onBarcode\)\}/);
 assert.match(native,/onMessage=\{report\}/);
 assert.match(camera,/const report=relay\(/);
 assert.match(camera,/if\(!deliveryGate\.close\(presentation\)\)return;\s*onClose\(\)/);
});

test('a deferred camera result from a closing or older presentation cannot reach the new one',async()=>{
 const {createCameraDeliveryGate}=await import('../../src/ui/cameraDeliveryGate');
 const gate=createCameraDeliveryGate(),first=Symbol(),second=Symbol();
 const received:string[]=[];
 const callback=(token:symbol)=>Promise.resolve().then(()=>{if(gate.accepts(token))received.push('photo');});
 gate.open(first);
 assert.equal(gate.accepts(first),true);
 const late=callback(first);
 assert.equal(gate.close(first),true);
 assert.equal(gate.close(first),false);
 assert.equal(gate.accepts(first),false);
 gate.open(second);
 assert.equal(gate.close(first),false);
 await late;
 assert.deepEqual(received,[]);
 await callback(second);
 assert.deepEqual(received,['photo']);
 gate.open(null);
 assert.equal(gate.accepts(second),false);
 assert.equal(gate.accepts(null),false);
});
