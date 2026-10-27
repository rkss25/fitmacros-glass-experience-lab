import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('a failed unactivated Pan cannot override a native tap',()=>{
 const s=src('src/ui/NativeScrubTabs.ios.tsx');
 assert.match(s,/const panActive=useSharedValue\(false\),didPan=useSharedValue\(false\)/);
 assert.match(s,/if\(success\|\|!activated\)return/);
 assert.match(s,/if\(didPan\.get\(\)\|\|panActive\.get\(\)\)return/);
 assert.match(s,/onPressIn=\{\(\)=>\{if\(!panActive\.get\(\)\)didPan\.set\(false\);\}\}/);
 assert.doesNotMatch(s,/suppressTap|setSuppressTap|Date\.now/);
});

test('glass optics honor native Reduce Transparency and keep light palette',()=>{
 const chrome=src('src/ui/HeaderChrome.tsx');
 assert.match(chrome,/const reduceTransparency=useReduceTransparency\(\)/);
 assert.match(chrome,/Platform.OS==='ios'&&!reduceTransparency&&amount>\.2/);
 assert.match(chrome,/colorScheme=\{isDark\?'dark':'light'\}/);
 assert.doesNotMatch(chrome,/tintColor/);
});

test('native floating popups do not scale dramatically while existing non-iOS springs remain',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(modal,/appearScale\.setValue\(reduceMotion\|\|Platform.OS==='ios'\?1:/);
 assert.match(modal,/Platform.OS==='ios'\?6:open\?16:12/);
 assert.match(modal,/Animated\.spring\(appearScale/);
 assert.match(modal,/Platform.OS==='ios'\?105:motion\.floatingExit/);
});
