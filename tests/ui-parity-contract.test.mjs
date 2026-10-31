import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verifyUiParity} from '../scripts/verify-ui-parity-contract.mjs';

const file=p=>readFileSync(p,'utf8');
const withChange=(path,mutate)=>name=>name===path?mutate(file(name)):file(name);
const expectRejected=(label,path,mutate,reason)=>test(label,()=>{
 const before=file(path),after=mutate(before);
 assert.notEqual(after,before,'mutation must actually change source');
 const issues=verifyUiParity(withChange(path,mutate));
 assert.ok(issues.some(x=>x.includes(reason)),issues.join('\n'));
});

test('active UI parity contracts pass',()=>assert.deepEqual(verifyUiParity(),[]));
expectRejected('cannot lose active UI contract','AGENTS.md',
 s=>s.replace('docs/SHARED_UI_EXPERIENCE_CONTRACT.md','docs/OBSOLETE_UI.md'),
 'AGENTS.md does not route agents');
expectRejected('cannot bypass approval-first UI workflow','AGENTS.md',
 s=>s.replace('first discuss **1–3 issues**','change all UI without approval'),
 'explicit approval before UI implementation');
expectRejected('cannot round internal widget rows','src/ui/WidgetManager.tsx',
 s=>s.replace("style={[style,{overflow:'hidden',backgroundColor:fixedModalCardFill,",
 "style={[style,{borderRadius:12,overflow:'hidden',backgroundColor:fixedModalCardFill,"),
 'internal reorder row');
expectRejected('cannot square temporary widget highlight','src/ui/WidgetManager.tsx',
 s=>s.replace('borderRadius:12,backgroundColor:fill','borderRadius:0,backgroundColor:fill'),
 'moving-row feedback must');
expectRejected('cannot restore NativeTabs accessory that rejects approved geometry','app/(main)/_layout.ios.tsx',
 s=>s.replace('return <Slot/>','return <NativeTabs/>'),
 'iOS main routes must remain');
expectRejected('cannot remove the shared iOS capsule','src/ui/Shell.tsx',
 s=>s.replace('<NativeGlassTabs mode="bottom"','<NativeScrubTabs mode="bottom"'),
 'corrected shared glass selection');
expectRejected('cannot remove the independent Plus','src/ui/Shell.tsx',
 s=>s.replace('<LiquidPlusAction testID="today-log-food"','<Button testID="today-log-food"'),
 'Plus must remain separate');
expectRejected('cannot fake refractive lens stretching','src/ui/NativeGlassTabs.ios.tsx',
 s=>s.replace('const SETTLE=', 'const lensScaleX=1;const SETTLE='),
 'must not reintroduce synthetic lens stretching');
expectRejected('cannot replace native 44pt glass period control','src/ui/NativePeriodTabs.ios.tsx',
 s=>s.replace('mode="period" height={44}', 'mode="period" height={58}'),
 '44pt glass control');
expectRejected('cannot remove the iOS period selection owner','app/metric.tsx',
 s=>s.replace('<NativePeriodTabs items={horizons}', '<NativeScrubTabs items={horizons}'),
 'approved period owner');
expectRejected('cannot exaggerate native Plus growth','src/ui/LiquidPlusAction.ios.tsx',
 s=>s.replace('outputRange:[1,1.04]','outputRange:[1,1.28]'),
 'native Plus growth must stay small');
expectRejected('cannot reintroduce old experiment links','app/pages.tsx',
 s=>s.replace('<SettingsCard title="Explore fitmacros">','<SettingsCard title="Explore fitmacros">native-tabs-pilot'),
 'retired native experiments must not remain');
expectRejected('cannot diverge Simulator PDF export','app/(main)/simulator.tsx',
 s=>s.replace('exportSimulatorPdf','Share.share('),
 'retired Simulator text sharing');
