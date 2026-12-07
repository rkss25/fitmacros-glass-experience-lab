import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(p:string)=>readFileSync(p,'utf8');
test('Search-role Plus retains the content tab and opens the shared fixed modal',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 const log=read('src/ui/LoggingModal.tsx');
 assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','library','outlook','log']);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search" disabled accessibilityLabel="Log Food"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus"\/>/);
 assert.doesNotMatch(tabs,/role="prominent"|prominent disabled|setBottomTaskTabHidden|bottomTaskTabChromeHidden/);
 assert.match(read('app/(main)/log/index.tsx'),/return null/);
 assert.match(tabs,/listeners=\{\{tabPress:\(\)=>logging.open\(\)\}\}/);
 assert.doesNotMatch(log,/router.navigate\(lastMainRoute\)|router.push\('\/log-entry'\)/);
 assert.match(log,/testID="log-food-fixed-modal"/);
 assert.match(read('app/log-entry.tsx'),/return null/);
});
