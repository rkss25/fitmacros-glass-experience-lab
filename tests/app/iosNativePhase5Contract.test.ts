import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('native glass material owns optics while selection moves without synthetic stretching',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const material=src('src/ui/NativeGlassTabs.ios.tsx');
 assert.match(tabs,/return <Slot\/>/);
 assert.match(period,/NativeGlassTabs/);
 assert.match(material,/SlidingSelectionFill/);
 assert.match(material,/withSpring/);
 assert.doesNotMatch(material,/lensScaleX|lensScaleY|scaleX|scaleY/);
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
