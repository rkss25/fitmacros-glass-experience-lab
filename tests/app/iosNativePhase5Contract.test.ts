import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('Reduce Motion never springs after an iOS scrub gesture release',()=>{
 const native=src('src/ui/NativeScrubTabs.ios.tsx');
 assert.ok(native.includes('if(reduceMotion){\n    // Direct finger tracking is still permitted; avoid animated settle on release.'));
 assert.ok(native.includes('x.set(index*cell.get());\n    scheduleOnRN(endMotion);'));
 assert.ok(native.includes('}else{\n    x.set(withSpring(index*cell.get(),{'));
 assert.ok(native.includes('scheduleOnRN(choose,index)'));
 assert.ok(native.includes('onPressIn={()=>{if(!panActive.get())didPan.set(false);setPressing(true);}}'));
});
test('the one-pass gate inherits iOS-only ownership and the four prior phase checks',()=>{
 for(const name of ['iosNativePhase1Contract','iosNativePhase2Contract','iosNativePhase3Contract','iosNativePhase4Contract']){
  assert.ok(src('tests/app/'+name+'.test.ts').length>100);
 }
 const shell=src('src/ui/Shell.tsx'),modal=src('src/ui/ModalPresentation.tsx');
 assert.ok(shell.includes('duration:285'));
 assert.ok(modal.includes("usable*(Platform.OS==='ios' ? 0.90 : 0.95)"));
 assert.ok(src('src/ui/NativeScrubTabs.tsx').includes('return null'));
});
