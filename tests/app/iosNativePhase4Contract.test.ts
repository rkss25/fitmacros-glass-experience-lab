import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');
test('iOS shell stops unnecessary re-renders once native header is saturated',()=>{
 const shell=src('src/ui/Shell.tsx');
 assert.match(shell,/Math\.min\(240,Math\.max\(0,Math\.round\(y\)\)\)/);
 assert.match(shell,/setScrollY\(previous=>previous===next\?previous:next\)/);
 assert.match(shell,/else setScrollY\(y\)/);
});
test('iOS fixed modal clamps only React blur updates, never animated title offset',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(modal,/nativeBlur=Platform.OS==='ios'\?Math.min\(24/);
 assert.match(modal,/setBlurOffset\(previous=>previous===nativeBlur\?previous:nativeBlur\)/);
 assert.match(modal,/scrollY.setValue\(y\)/);
});
test('native selector keeps full tab labels in accessibility while fitting visual text',()=>{
 const tabs=src('src/ui/NativeScrubTabs.ios.tsx');
 assert.match(tabs,/adjustsFontSizeToFit minimumFontScale=\{\.85\}/);
 assert.match(tabs,/accessibilityRole="tab"/);
 assert.match(tabs,/accessibilityState=\{\{selected:active\}\}/);
 assert.match(tabs,/accessibilityHint=\{mode==='bottom'/);
});
