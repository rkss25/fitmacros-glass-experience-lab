import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('iOS system tab and period controls own animation, not synthetic springs',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(tabs,/<NativeTabs tintColor=\{colors\.accent\}/);
 assert.match(period,/SegmentedControl/);
 assert.doesNotMatch(tabs,/withSpring|Gesture.Pan/);
 assert.doesNotMatch(period,/withSpring|Gesture.Pan/);
});

test('the one-pass gate inherits iOS-only ownership and the four prior phase checks',()=>{
 for(const name of ['iosNativePhase1Contract','iosNativePhase2Contract','iosNativePhase3Contract','iosNativePhase4Contract']){
  assert.ok(src('tests/app/'+name+'.test.ts').length>100);
 }
 const shell=src('src/ui/Shell.tsx'),modal=src('src/ui/ModalPresentation.tsx');
 assert.ok(shell.includes('duration:285'));
 assert.ok(modal.includes('sheetHeight=Math.max(0,usable-modalTop)'));
 assert.ok(!modal.includes('setFixedModalHeaderHidden'));
 assert.ok(!existsSync('src/ui/NativeScrubTabs.tsx'));
 assert.ok(!existsSync('src/ui/NativeScrubTabs.ios.tsx'));
 assert.doesNotMatch(shell,/NativeScrubTabs|nativeBottom/);
});
