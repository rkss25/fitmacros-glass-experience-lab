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
test('approved Lucide tab labels remain complete and exactly four',()=>{
 const shell=src('src/ui/Shell.tsx');
 for(const label of ['Logs','Insights','Library','Simulator'])
  assert.match(shell,new RegExp("label:'"+label+"'"));
 assert.equal((shell.match(/route:'\/(?:today|insights|library|simulator)' as const/g)||[]).length,4);
 assert.match(shell,/<NativeGlassTabs mode="bottom"/);
});
