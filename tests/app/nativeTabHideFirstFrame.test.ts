import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(p:string)=>readFileSync(p,'utf8');
test('Search-role Plus trial routes through the shared fixed-modal recovery path',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 const log=read('src/ui/LoggingModal.tsx');
 assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','outlook','library','log']);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search" accessibilityLabel="Log Food"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus"\/>/);
 assert.doesNotMatch(tabs,/role="prominent"|prominent disabled|setBottomTaskTabHidden|bottomTaskTabChromeHidden/);
 assert.match(read('app/(main)/log/index.tsx'),/return null/);
 assert.doesNotMatch(tabs,/listeners=\{\{tabPress:\(\)=>logging.open\(\)\}\}/);
 assert.doesNotMatch(log,/router.navigate\(lastMainRoute\)|router.push\('\/log-entry'\)/);
 assert.match(log,/testID="log-food-fixed-modal"/);
 assert.match(log,/router\.replace\(restoreMainRoute\(lastMainRoute,diary\.getSnapshot\(\)\)\)/);
 assert.match(log,/if\(legacyPending\.current\)\{legacyPending\.current=false;start\(\);\}/);
 assert.match(read('app/log-entry.tsx'),/return null/);
});
