import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bottomTaskTabChromeHidden} from '../../src/ui/modalChromeVisibility';

const read=(p:string)=>readFileSync(p,'utf8');

test('native tab chrome is hidden on the first Log Food route render, independent of effect delivery',()=>{
 // Event request is an early hint, not the authoritative route state.
 assert.equal(bottomTaskTabChromeHidden('/today',false),false);
 assert.equal(bottomTaskTabChromeHidden('/today',true),true);
 assert.equal(bottomTaskTabChromeHidden('/log',true),true);
 assert.equal(bottomTaskTabChromeHidden('/log',false),true);
 assert.equal(bottomTaskTabChromeHidden('/insights',false),false);
 assert.equal(bottomTaskTabChromeHidden('/library',false),false);
 // A full-screen secondary route is outside native tabs; native Stack owns it.
 assert.equal(bottomTaskTabChromeHidden('/log-entry',false),false);
});

test('one NativeTabs.hidden prop uses route-plus-pre-entry decision without deferred hide',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 const nativeOwner=read('src/ui/modalChromeVisibility.ts');
 assert.match(tabs,/const taskPresented=bottomTaskTabChromeHidden\(pathname,entryRequested\)/);
 assert.match(tabs,/disableHiddenAnimation hidden=\{taskPresented\}/);
 assert.equal((tabs.match(/hidden=\{taskPresented\}/g)||[]).length,1);
 assert.match(tabs,/listeners=\{\{tabPress:\(\)=>setBottomTaskTabHidden\(logSearchEntryToken,true\)\}\}/);
 assert.match(tabs,/if\(pathname==='\/log'&&entryRequested\)\{/);
 assert.match(tabs,/setBottomTaskTabHidden\(logSearchEntryToken,false\)/);
 assert.doesNotMatch(tabs,/setBottomTaskTabHidden\(logSearchEntryToken,fullScreenFoodSearch\)/);
 assert.doesNotMatch(tabs,/hidden=\{taskPresented\|\|fullScreenFoodSearch\}/);
 assert.doesNotMatch(tabs,/setTimeout|requestAnimationFrame|requestIdleCallback|LayoutAnimation|Animated\.timing/);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search"/);
 assert.match(nativeOwner,/const bottomTasks=new Set<symbol>\(\)/);
 assert.match(nativeOwner,/return pathname==='\/log'\|\|entryRequested/);
 assert.doesNotMatch(tabs,/router\.push|router\.replace|<Stack|opacity:|translateY/);
});
