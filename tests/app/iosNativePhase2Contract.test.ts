import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('one iOS selection owner handles tabs without a competing navigator',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 const native=src('src/ui/NativeGlassTabs.ios.tsx');
 assert.match(tabs,/return <Slot\/>/);
 assert.doesNotMatch(tabs,/<NativeTabs|Gesture\.Pan\(|withSpring\(/);
 assert.match(shell,/<NativeGlassTabs mode="bottom"/);
 assert.match(native,/const gesture=Gesture.Pan\(\)/);
 assert.doesNotMatch(shell,/<NativeScrubTabs/);
});

test('glass optics honor native Reduce Transparency and keep light palette',()=>{
 const chrome=src('src/ui/HeaderChrome.tsx');
 assert.match(chrome,/const reduceTransparency=useReduceTransparency\(\)/);
 assert.match(chrome,/Platform.OS==='ios'&&!reduceTransparency&&isGlassEffectAPIAvailable\(\)/);
 assert.match(chrome,/glassEffectStyle=\{\{style:amount>\.2\?'regular':'none',animate:true/);
 assert.match(chrome,/colorScheme=\{isDark\?'dark':'light'\}/);
 assert.doesNotMatch(chrome,/tintColor/);
});

test('native floating popups do not scale dramatically while existing non-iOS springs remain',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const presets=src('src/ui/interactionMotion.ts');
 assert.match(modal,/appearScale\.setValue\(reduceMotion\?1:floatingPreset\.enterScale\)/);
 assert.match(modal,/floatingPreset=Platform.OS==='ios'\?transitions\.floating\.ios/);
 assert.match(modal,/Animated\.spring\(appearScale/);
 assert.match(modal,/duration:floatingPreset\.exitMs/);
 assert.match(presets,/ios:\{enterY:6,enterScale:1,enterMs:145,exitY:6,exitScale:1,exitMs:105/);
});
