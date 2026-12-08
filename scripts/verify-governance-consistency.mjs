#!/usr/bin/env node
/**
 * Guard lasting repository architecture/workflow safety only.
 * NEVER lock exploratory fallback glass, styling, dwell, radii or motion.
 * This is SOURCE/GOVERNANCE validation, not iOS/browser visual QA.
 */
import {existsSync,readFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {catalogWorkflowIssues} from './catalog/workflow-policy.mjs';

const master='docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md';
const ownership='docs/SHARED_COMPONENT_OWNERSHIP_CONTRACT.md';
const registry='docs/CANONICAL_SHARED_COMPONENT_REGISTRY.md';
const active=[
 'AGENTS.md','README.md',master,ownership,registry,'docs/ACTIVE_ENGINEERING_CONTRACT.md',
 'docs/SHARED_UI_EXPERIENCE_CONTRACT.md','docs/PRODUCT_CONTRACT.md',
 'docs/ARCHITECTURE.md','docs/CURRENT_STATE.md','docs/DECISIONS.md',
 'docs/HANDOFF.md','docs/CLEANUP_LEDGER.md','docs/QUALITY_GATES.md',
 'docs/IMPLEMENTATION_PRESERVATION_REGISTER.md',
 ...['01-orchestrator','02-experience','03-design-system','04-cross-platform',
 '05-domain-data','06-backend-security','07-independent-qa','08-repository-release']
 .map(x=>'.agents/agents/'+x+'.md'),
 ...['repo-audit-and-cleanup','project-memory-and-handoff','architecture-and-typescript',
 'apple-hig-ux','design-system-and-visual-craft','adaptive-cross-platform-ui',
 'auth-and-onboarding-flows','nutrition-and-food-logging','firebase-sync-security',
 'food-catalog-and-ai-boundaries','native-integrations','visual-accessibility-functional-qa',
 'performance-cost-and-reliability','fitmacros-development-alignment',
 'fitmacros-incremental-delivery','incident-debug-and-recovery','icon-system-design','liquid-glass']
 .map(x=>'.agents/skills/'+x+'/SKILL.md')
];
export const historicalSupersessions=[
 'docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md',
 'docs/SHARED_BOTTOM_TASK_AND_MODAL_CHROME_2026-11-01.md',
 'docs/NEUTRAL_FIVE_TAB_NAVIGATION_2026-10-31.md',
 'docs/UNIFIED_NEUTRAL_GLASS_NAV_CORRECTIVE_2026-10-31.md',
 'docs/NATIVE_GLASS_LIBRARY_CORRECTIVE_2026-11-01.md',
 'docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md',
 'docs/OCT24_CONTROLLED_CORRECTIONS.md',
 'docs/IOS_DETACHED_PLUS_MODAL_ALIGNMENT_2026-10-31.md',
 'docs/GLASS_VISUAL_CORRECTIVE_2026-10-24.md',
 'docs/SETTINGS_APPEARANCE_AND_MORE_2026-10-24.md',
 'docs/CIRCULAR_NAV_ICONS_REVISION.md',
 'docs/IOS_NATIVE_GLASS_POLISH_2026-10-30.md',
 'docs/IOS_DEVICE_SETUP.md','docs/IOS_PREVIEW_BUILD.md'
];
export function checkGovernance({read=(file)=>readFileSync(file,'utf8'),exists=(file)=>existsSync(file)}={}){
 const issues=[];
 const fail=(p,s)=>issues.push(p+': '+s);
 const src=p=>{if(!exists(p)){fail(p,'missing required file');return '';}
  try{return read(p)}catch(e){fail(p,'unreadable: '+e.message);return ''}};
 for(const path of [...active,...historicalSupersessions])src(path);
 const root=src(master);
 if(!root.includes('One premium fitmacros identity')||!root.includes('Native iOS')||!root.includes('Fallback'))
  fail(master,'premium cross-platform/native-first policy missing');
 if(!root.includes('No routine visual-contract test')||!root.includes('Contextual')&& !root.includes('contextual'))
  fail(master,'test-delock or contextual-menu separation missing');
 for(const p of active.filter(p=>p.endsWith('.md')&&p!==master)){
  const body=src(p);
  if(!body.includes('NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md')&&
   p!=='docs/PRODUCT_CONTRACT.md')
    fail(p,'missing current native-first authority pointer');
 }
 const ownerPolicy=src(ownership);
 const components=src(registry);
 if(!ownerPolicy.includes('CANONICAL_SHARED_COMPONENT_REGISTRY.md')||
  !components.includes('ONE SOURCE iOS RENDERER')||
  !components.includes('DateCalendar.ios.tsx')||
  !components.includes('ModalPresentation.tsx'))
  fail(registry,'canonical shared component registry or ownership pointer missing');
 for(const rule of ['ONE CANONICAL COMPONENT PER SEMANTIC ROLE','No silent native-to-RN fallback','Migrate and verify all consumers','NOT DEVICE-VERIFIED']){
  // The owner contract is source governance, not a substitute for native QA.
  if(!ownerPolicy.toLowerCase().includes(rule.toLowerCase()))
   fail(ownership,'missing shared component principle: '+rule);
 }
 const ownershipReaders=[
  'AGENTS.md','README.md','docs/dev-rule/engineering-constitution.md',
  'docs/ACTIVE_ENGINEERING_CONTRACT.md','docs/SHARED_UI_EXPERIENCE_CONTRACT.md',
  'docs/QUALITY_GATES.md','docs/IMPLEMENTATION_PRESERVATION_REGISTER.md',
  'docs/CURRENT_STATE.md','docs/HANDOFF.md','docs/ARCHITECTURE.md',
  'docs/DECISIONS.md',master,
  ...['01-orchestrator','02-experience','03-design-system','04-cross-platform','07-independent-qa']
   .map(x=>'.agents/agents/'+x+'.md'),
  ...['fitmacros-development-alignment','fitmacros-incremental-delivery',
   'liquid-glass','apple-hig-ux','architecture-and-typescript','native-integrations',
   'design-system-and-visual-craft','adaptive-cross-platform-ui',
   'repo-audit-and-cleanup','visual-accessibility-functional-qa']
   .map(x=>'.agents/skills/'+x+'/SKILL.md')
 ];
 for(const p of ownershipReaders){
  if(!src(p).includes('SHARED_COMPONENT_OWNERSHIP_CONTRACT.md'))
   fail(p,'missing mandatory shared owner/consumer policy pointer');
 }
 for(const p of active.filter(p=>p.endsWith('.md'))){
  const body=src(p);const links=/\[[^\]]*\]\(([^)]+)\)/g;
  let hit;
  while((hit=links.exec(body))){
   const uri=hit[1].trim().split('#')[0].split('?')[0];
   if(!uri||/^(?:https?:|mailto:|data:|\/)/i.test(uri))continue;
   let dest;
   try{dest=resolve(dirname(p),decodeURIComponent(uri));}
   catch{fail(p,'invalid relative link '+uri);continue}
   if(!exists(dest))fail(p,'broken relative Markdown link '+uri);
  }
 }
 // These are functional/native integration invariants, not experimental
 // appearance or pixel-contract locks. Rendered iPhone QA remains separate.
 const nativeCalendar=src('src/ui/DateCalendar.ios.tsx');
 const calendarContract=src('src/ui/DateCalendar.types.ts');
 const nativePodspec=src('modules/fitmacros-calendar/ios/FitmacrosCalendar.podspec');
 if(nativeCalendar.includes('DateCalendarFallback')||
  !nativeCalendar.includes("from './DateCalendar.types'")||
  !nativeCalendar.includes('native-calendar-module-unavailable')||
  !calendarContract.includes('export type DateCalendarProps')||
  !nativePodspec.includes("s.name           = 'FitmacrosCalendar'")||
  !nativePodspec.includes("s.dependency 'ExpoModulesCore'")||
  !src('scripts/prepare-ios.cjs').includes("podLock.includes('  - FitmacrosCalendar (')"))
  fail('src/ui/DateCalendar.ios.tsx','shared native iOS calendar integration/one-owner contract missing');
 const layout=src('app/(main)/_layout.ios.tsx');
 const tabs=[...layout.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(m=>m[1]);
 if(JSON.stringify(tabs)!==JSON.stringify(['today','insights','outlook','library','log'])||
  !layout.includes('<NativeTabs.Trigger name="log" role="search" accessibilityLabel="Log Food"')||
  !layout.includes('<NativeTabs.Trigger.Icon sf="plus"/>')||
  layout.includes('listeners={{tabPress:()=>logging.open()}}')||
  layout.includes('disableAutomaticSearchActivation')||
  /role="prominent"|prominent disabled|NativeDetachedLogAction/.test(layout))
  fail('app/(main)/_layout.ios.tsx','native four content tabs and Search-role Plus contract missing');
 const log=src('src/ui/LoggingModal.tsx');
 if(!log.includes('router.replace(restoreMainRoute(lastMainRoute,diary.getSnapshot()))')||!log.includes('if(legacyPending.current){legacyPending.current=false;start();}'))
  fail('src/ui/LoggingModal.tsx','native Search activation trial must recover before opening');
 if(!src('app/(main)/log/index.tsx').includes('return null')||
  !log.includes('testID="log-food-fixed-modal"')||
  !log.includes('nativeScrollBody={geometry=>')||
  log.includes("router.push('/log-entry')")||exists('src/ui/LogFoodScreen.tsx')||
  !src('app/log-entry.tsx').includes('return null')||
  !src('app/(main)/log/_layout.tsx').includes('<Slot/>'))
  fail('src/ui/LoggingModal.tsx','shared logging presentation contract broken');
 const insights=src('app/(main)/insights.tsx');
 const outlook=src('app/(main)/outlook.tsx');
 if(insights.includes('<SimulatorPanel')||!outlook.includes('<SimulatorPanel')||
  !src('src/ui/SimulatorPanel.tsx').includes('export const SimulatorPanel=forwardRef')||
  !src('app/simulator.tsx').includes('/outlook')||exists('app/outlook.tsx')||
  !src('app/metric.tsx').includes('<SegmentedTabs testID="metric-period-tabs"')||
  !src('src/ui/SegmentedTabs.tsx').includes('NativePeriodTabs')||
  !src('src/ui/SegmentedTabs.tsx').includes('SlidingSelectionFill')||
  exists('src/ui/InsightsSectionTabs.tsx'))
  fail('app/(main)/outlook.tsx','single Outlook owner or legacy route contract broken');
 if(src('src/ui/Shell.tsx').includes('<NativeDetachedLogAction/>')||
  !src('src/ui/WidgetManager.tsx').includes('GroupedPressHighlight'))
  fail('src/ui/Shell.tsx','detached action or missing shared widget feedback');
 if(!src('src/ui/NativeAdaptiveHeader.ios.tsx').includes('@expo/ui/swift-ui'))
  fail('src/ui/NativeAdaptiveHeader.ios.tsx','real native SwiftUI owner not located');
 for(const p of historicalSupersessions){
  const head=src(p).slice(0,750);
  if(!/HISTORICAL|SUPERSEDED/.test(head)||
   !head.includes('IMPLEMENTATION_PRESERVATION_REGISTER.md'))
   fail(p,'dated document must warn readers it is historical');
 }
 for(const p of ['AGENTS.md','README.md','docs/ACTIVE_ENGINEERING_CONTRACT.md',
  'docs/SHARED_UI_EXPERIENCE_CONTRACT.md','docs/QUALITY_GATES.md',
  'docs/HANDOFF.md']){
  if(!src(p).includes('IMPLEMENTATION_PRESERVATION_REGISTER.md'))
   fail(p,'preservation register pointer missing');
 }
 const pkgString=src('package.json');
 let pkg;
 try{pkg=JSON.parse(pkgString)}catch(e){fail('package.json','invalid JSON');}
 if(pkg){
  if(!/^~58\./.test(pkg.dependencies?.expo||''))
   fail('package.json','Expo SDK58 unexpected; investigate');
  if(!pkg.scripts?.['agents:verify']?.includes('verify-governance-consistency.mjs'))
   fail('package.json','agent governance check missing');
  if(pkg.scripts?.['agents:verify']?.includes('verify-ui-parity-contract.mjs')||
   Object.hasOwn(pkg.scripts||{},'parity:verify'))
   fail('package.json','obsolete fallback visual enforcement revived');
 }
 const appConfig=JSON.parse(src('app.json')).expo;
 if(JSON.stringify(appConfig.platforms)!==JSON.stringify(['ios'])||
  Object.hasOwn(appConfig,'android')||Object.hasOwn(appConfig,'web'))
  fail('app.json','iOS-only platform configuration missing or obsolete platform block active');
 if(pkg&&(['web','build:web','serve:web','test:browser','test:e2e'].some(x=>Object.hasOwn(pkg.scripts||{},x))||
  !pkg.scripts?.['ios:doctor']))
  fail('package.json','iOS-only source validation or obsolete web workflow detected');
 const dob=src('src/ui/DateOfBirthPicker.ios.tsx');
 if(!dob.includes("datePickerStyle('wheel')")||dob.includes("datePickerStyle('graphical')"))
  fail('src/ui/DateOfBirthPicker.ios.tsx','native wheel DOB must replace graphical calendar');
 if(!src('modules/fitmacros-calendar/package.json').includes('"fitmacros-calendar"'))
  fail('modules/fitmacros-calendar/package.json','Expo local calendar package manifest missing');
 if(exists('src/ui/DateCalendarFallback.tsx')||exists('src/ui/MonthYearWheelPicker.tsx'))
  fail('src/ui/DateCalendar.tsx','retired non-iOS calendar renderer still present');
 if(exists('scripts/verify-ui-parity-contract.mjs')||exists('tests/ui-parity-contract.test.mjs'))
  fail('tests/ui-parity-contract.test.mjs','obsolete experimental fallback visual lock revived');
 for(const issue of catalogWorkflowIssues({exists,read}))fail('.github/workflows',issue);
 if(exists('.claude'))fail('.claude','legacy agent mirror must remain retired');
 const archive=src('docs/archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md');
 if(!archive.includes('Historical snapshot: docs/ARCHITECTURE.md'))
  fail('docs/archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md','historical governance baseline unavailable');
 return issues;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const errors=checkGovernance();
 if(errors.length){console.error('FAIL governance consistency:\n'+errors.map(x=>'- '+x).join('\n'));process.exitCode=1}
 else console.log('PASS source-only four native content tabs, Search-role Plus activation trial, shared Log Food, dedicated Outlook, redirect and governance; native build/device NOT TESTED');
}
