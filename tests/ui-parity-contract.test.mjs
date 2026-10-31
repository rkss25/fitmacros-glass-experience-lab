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
expectRejected('cannot replace native iOS tabs with synthetic tab UI','app/(main)/_layout.ios.tsx',
 s=>s.replace("from 'expo-router/native-tabs'","from 'expo-router'"),
 'genuine Expo Router NativeTabs');
expectRejected('cannot bring back a second system glass accessory row','app/(main)/_layout.ios.tsx',
 s=>s.replace('<NativeTabs.Trigger name="log-food-action" prominent disabled','<NativeTabs.BottomAccessory><NativeTabs.Trigger name="log-food-action" prominent disabled'),
 'extra UIKit bottom accessory glass row must be removed');
expectRejected('cannot restore the white circled Plus','app/(main)/_layout.ios.tsx',
 s=>s.replace('src={require("../../assets/nav/plus-accent.png")} renderingMode="original"','sf="plus.circle.fill"'),
 'prominent Plus must use its accent-green fill');
expectRejected('cannot turn Plus into a selectable fifth destination','app/(main)/_layout.ios.tsx',
 s=>s.replace('name="log-food-action" prominent disabled','name="log-food-action" prominent'),
 'prominent native action, not a selectable destination');
expectRejected('cannot silently drop Plus modal dispatch','app/(main)/_layout.ios.tsx',
 s=>s.replace('if(event.data.isPrevented)logging.open();','if(false)logging.open();'),
 'prominent disabled native tab must invoke the existing Log Food modal');
expectRejected('cannot return custom iOS tab indicator','app/(main)/_layout.ios.tsx',
 s=>s.replace('return <NativeTabs tintColor=',"const unused=withSpring(1);return <NativeTabs tintColor="),
 'native tab optics must not be implemented');
expectRejected('cannot restore custom iOS period scrub','app/metric.tsx',
 s=>s.replace('<NativePeriodTabs items={horizons}', '<NativeScrubTabs items={horizons}'),
 'metric iOS selector must be system-owned');
expectRejected('cannot bring back old tab bar over native','src/ui/Shell.tsx',
 s=>s.replace("const visible=Platform.OS!=='ios'&&nav.some","const visible=nav.some"),
 'legacy bottom navigation must not render');
expectRejected('cannot replace a shared React Native modal glass control with SwiftUI Host','src/ui/GlassSurface.tsx',
 s=>s.replace('const material=<GlassSurface', 'const material=<NativeLiquidButton'),
 'SwiftUI Host must not replace shared React Native button geometry');
expectRejected('cannot break symmetric modal Check width','src/ui/ModalPresentation.tsx',
 s=>s.replace('disabled={confirmDisabled} size={44}', 'disabled={confirmDisabled} size={60}'),
 'FixedModal Check must keep exact 44pt geometry');
expectRejected('cannot replace system glass button with custom motion','src/ui/NativeLiquidButton.ios.tsx',
 s=>s.replace("buttonStyle(accent?'glassProminent':'glass')","buttonStyle('bordered')"),
 'native SwiftUI button must own');
expectRejected('cannot restore artificial native header scaling','src/ui/Shell.tsx',
 s=>s.replace('transform:showNativeActionGlass?undefined:', 'transform:showNativeActionGlass?[{scaleX:scale}]:'),
 'native shared header glass must not be manually scaled');
expectRejected('cannot reintroduce old experiment links','app/pages.tsx',
 s=>s.replace('<SettingsCard title="Explore fitmacros">','<SettingsCard title="Explore fitmacros">native-tabs-pilot'),
 'retired native experiments must not remain');
expectRejected('cannot diverge Simulator PDF export','app/(main)/simulator.tsx',
 s=>s.replace('exportSimulatorPdf','Share.share('),
 'retired Simulator text sharing');
