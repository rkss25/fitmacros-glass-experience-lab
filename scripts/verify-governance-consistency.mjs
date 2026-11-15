#!/usr/bin/env node
/**
 * Guard lasting repository architecture/workflow safety only.
 * NEVER lock exploratory fallback glass, styling, dwell, radii or motion.
 * This is SOURCE/GOVERNANCE validation, not iOS/browser visual QA.
 */
import {existsSync,readFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const master='docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md';
const active=[
 'AGENTS.md','README.md',master,'docs/ACTIVE_ENGINEERING_CONTRACT.md',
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
 if(!root.includes('Apple-native-controls-first iOS experience')||
  !root.includes('SwiftUI/UIKit')||
  !root.includes('Logs | Insights | Library'))
  fail(master,'current Apple-standard iOS policy or native navigation missing');
 if(!root.includes('NOT COMPLETE')||!root.includes('NOT TESTED'))
  fail(master,'native P1 blockers or unexecuted acceptance gates missing');
 for(const p of active.filter(p=>p.endsWith('.md')&&p!==master)){
  const body=src(p);
  if(!body.includes('APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md'))
    fail(p,'missing current Apple-standard native authority pointer');
 }
 if(src('docs/PRODUCT_CONTRACT.md').includes('Current visual/interaction authority (11 November 2026)'))
  fail('docs/PRODUCT_CONTRACT.md','superseded visual authority claim remains active');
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
 const layout=src('app/(main)/_layout.ios.tsx');
 const tabs=[...layout.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(m=>m[1]);
 if(JSON.stringify(tabs)!==JSON.stringify(['today','insights','library','log'])||
  !layout.includes('<NativeTabs.Trigger name="log" prominent')||
  !layout.includes('assets/nav/plus.png'))
  fail('app/(main)/_layout.ios.tsx','native three-tab capsule plus system-prominent Log trigger missing');
 const shell=src('src/ui/Shell.tsx');
 const nativeToolbar=src('src/ui/NativeMainToolbar.tsx');
 const nativeSheets=src('src/ui/ModalPresentation.tsx');
 const insights=src('app/(main)/insights/index.tsx');
 const simulator=src('app/simulator.tsx');
 const legacyOutlook=src('app/outlook.tsx');
 if(!insights.includes('<SegmentedTabs testID="insights-section-tabs"')||
  !src('app/metric.tsx').includes('<SegmentedTabs testID="metric-period-tabs"')||
  !src('src/ui/SegmentedTabs.tsx').includes('NativePeriodTabs')||
  src('src/ui/SegmentedTabs.tsx').includes('SlidingSelectionFill')||
  exists('src/ui/InsightsSectionTabs.tsx')||
  !insights.includes('<SimulatorPanel ref={simulator}/>')||
  !simulator.includes('export const SimulatorPanel=forwardRef')||
  !legacyOutlook.includes("view:'simulator'")||
  exists('app/(main)/outlook.tsx'))
  fail('app/(main)/insights.tsx','shared segmented selector, Insights Simulator integration or legacy Outlook redirect missing');
 if(!src('app/_layout.tsx').includes("Platform.OS!=='ios'")||
  !src('app/(main)/_layout.tsx').includes('fallback tab navigator has been retired')||
  shell.includes('function PersistentBottomNav')||shell.includes('function NavBar(')||
  shell.includes('function DesktopSidebar')||shell.includes('isDesktopExperience')||
  !src('src/ui/WidgetManager.tsx').includes('InsetPressHighlight'))
  fail('src/ui/Shell.tsx','iOS-only main shell includes a retired platform navigator or lost shared feedback');
 if(!shell.includes('NativeMainToolbar')||shell.includes('PersistentHeaderActions')||
  !nativeToolbar.includes('Stack.Toolbar placement="right"')||
  !nativeToolbar.includes('Stack.Toolbar.MenuAction')||
  !nativeSheets.includes('presentationStyle="formSheet"')||
  !nativeSheets.includes("presentationStyle={contentHeightHint!==undefined?'formSheet':'pageSheet'}")||
  nativeSheets.includes('PanResponder.create('))
  fail('src/ui/NativeMainToolbar.tsx','native navigation and sheet ownership regression');
 for(const name of ['today','insights','library']){
  const layout=src('app/(main)/'+name+'/_layout.tsx');
  if(!layout.includes('headerLargeTitle:true')||
   !src('app/(main)/'+name+'/index.tsx').includes('<ScreenHeader'))
    fail('app/(main)/'+name,'native tab stack/header missing');
 }
 if(!src('src/ui/NativeMainToolbar.tsx').includes('Stack.Toolbar')||
  !src('src/ui/PageHeader.tsx').includes('Stack.Toolbar'))
  fail('src/ui/NativeMainToolbar.tsx','native system toolbar owners not located');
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
 const supported=JSON.parse(src('app.json')).expo;
 if(JSON.stringify(supported.platforms)!==JSON.stringify(['ios'])||supported.web||supported.android)
  fail('app.json','non-iOS platform configuration is active');
 if(!src('vercel.json').includes('ignoreCommand'))
  fail('vercel.json','web deployment skip not configured');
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
 if(exists('scripts/verify-ui-parity-contract.mjs')||exists('tests/ui-parity-contract.test.mjs'))
  fail('tests/ui-parity-contract.test.mjs','obsolete experimental fallback visual lock revived');
 if(exists('.github/workflows'))fail('.github/workflows','GitHub Actions must remain disabled');
 if(exists('.claude'))fail('.claude','legacy agent mirror must remain retired');
 const archive=src('docs/archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md');
 if(!archive.includes('Historical snapshot: docs/ARCHITECTURE.md'))
  fail('docs/archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md','historical governance baseline unavailable');
 return issues;
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const errors=checkGovernance();
 if(errors.length){console.error('FAIL governance consistency:\n'+errors.map(x=>'- '+x).join('\n'));process.exitCode=1}
 else console.log('PASS source-only Apple-standard authority, three tabs plus Plus, Insights Simulator, redirects and governance; native build/device NOT TESTED');
}
