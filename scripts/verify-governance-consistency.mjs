#!/usr/bin/env node
/**
 * Active governance / latest-source contract audit, not runtime/device QA.
 * Historical documents are allowed to contradict prior approvals when their
 * first lines unambiguously direct readers to the current preservation register.
 * No package network, git mutation, hosted CI, or historical bulk deletion.
 */
import {existsSync,readFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const active=[
 'AGENTS.md','README.md','docs/ACTIVE_ENGINEERING_CONTRACT.md',
 'docs/SHARED_UI_EXPERIENCE_CONTRACT.md','docs/PRODUCT_CONTRACT.md',
 'docs/ARCHITECTURE.md','docs/CURRENT_STATE.md','docs/DECISIONS.md',
 'docs/HANDOFF.md','docs/CLEANUP_LEDGER.md','docs/QUALITY_GATES.md',
 'docs/IMPLEMENTATION_PRESERVATION_REGISTER.md',
 '.agents/skills/repo-audit-and-cleanup/SKILL.md',
 '.agents/agents/01-orchestrator.md',
 '.agents/agents/07-independent-qa.md',
 '.agents/agents/08-repository-release.md'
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
 'docs/IOS_DEVICE_SETUP.md',
 'docs/IOS_PREVIEW_BUILD.md'
];

export function checkGovernance({
 read=(file)=>readFileSync(file,'utf8'),
 exists=(file)=>existsSync(file)
}={}){
 const errors=[];
 const fail=(p,msg)=>errors.push(p+': '+msg);
 const src=(p)=>{if(!exists(p)){fail(p,'missing required file');return ''}
  try{return read(p)}catch(e){fail(p,'unreadable: '+e.message);return ''}};
 const contains=(p,term,why)=>{if(!src(p).includes(term))fail(p,why)};
 const matches=(p,re,why)=>{if(!re.test(src(p)))fail(p,why)};
 for(const p of [...active,...historicalSupersessions])src(p);
 for(const p of active.filter(p=>p.endsWith('.md'))){
  const body=src(p);
  const links=/\[[^\]]*\]\(([^)]+)\)/g;
  let m;
  while((m=links.exec(body))){
   const address=m[1].trim().split('#')[0].split('?')[0];
   if(!address||/^(?:https?:|mailto:|data:|\/)/i.test(address))continue;
   let path;
   try{path=resolve(dirname(p),decodeURIComponent(address))}
   catch{fail(p,'unparseable relative Markdown link '+address);continue}
   if(!exists(path))fail(p,'broken relative Markdown link '+address);
  }
 }
 for(const p of ['AGENTS.md','README.md','docs/ACTIVE_ENGINEERING_CONTRACT.md',
  'docs/SHARED_UI_EXPERIENCE_CONTRACT.md','docs/ARCHITECTURE.md',
  'docs/CURRENT_STATE.md','docs/DECISIONS.md','docs/HANDOFF.md',
  'docs/QUALITY_GATES.md','.agents/skills/repo-audit-and-cleanup/SKILL.md']){
  contains(p,'IMPLEMENTATION_PRESERVATION_REGISTER.md',
   'must route to current decision-to-source preservation register');
 }
 // Reject active instructions that revive rejected capsule, tab or detached-Plus designs.
 const design=src('.agents/skills/design-system-and-visual-craft/SKILL.md');
 if(!design.includes('SUPERSEDED 6–7 November')||!design.includes('entire visible capsule')||
    !design.includes('44pt hit targets remain stationary'))
  fail('.agents/skills/design-system-and-visual-craft/SKILL.md','accepted full-capsule motion must supersede obsolete region-only growth');
 const adaptive=src('.agents/skills/adaptive-cross-platform-ui/SKILL.md');
 if(adaptive.includes('four-tab shell')||!adaptive.includes('five-slot'))
  fail('.agents/skills/adaptive-cross-platform-ui/SKILL.md','active skill must preserve current five-position navigation');
 const isolated=src('src/ui/SystemGlassAction.tsx');
 if(isolated.includes('detached Plus')||!isolated.includes('fifth system NativeTabs trigger'))
  fail('src/ui/SystemGlassAction.tsx','isolated glass helper must not describe a detached Plus');
 const labels=[...src('app/(main)/_layout.ios.tsx').matchAll(
  /<NativeTabs\.Trigger name="([^"]+)"/g)].map(m=>m[1]);
 const expected=['today','insights','log','outlook','library'];
 if(JSON.stringify(labels)!==JSON.stringify(expected))
  fail('app/(main)/_layout.ios.tsx','native tab owner differs from approved five-position order');
 const header=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 if((header.match(/glassEffect\(/g)||[]).length!==1||
    !header.includes("glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}})"))
  fail('src/ui/NativeAdaptiveHeader.ios.tsx','one system-owned interactive glass capsule required');
 const modal=src('src/ui/ModalPresentation.tsx');
 for(const fragment of ['fixedModalTop(insets.top',"headerPill?.top",
  'modalHeaderVerticalPadding','calendarHeaderVertical','const headerActionSize=44',
  "borderCurve:'continuous' as const"])
  if(!modal.includes(fragment))fail('src/ui/ModalPresentation.tsx','protected modal owner missing '+fragment);
 const math=src('src/ui/headerMaterialMath.ts');
 for(const fragment of ['FIXED_MODAL_HEADER_HEIGHT=68',
  'IOS_FIXED_MODAL_HEADER_HEIGHT=78','MODAL_FALLBACK_ACTION_CLEARANCE=16',
  'modalHeaderVerticalPadding'])
  if(!math.includes(fragment))fail('src/ui/headerMaterialMath.ts',
   'protected cross-modal geometry missing '+fragment);
 const shell=src('src/ui/Shell.tsx');
 for(const fragment of ['glassActionFeedbackMs',
  'latestHeaderPath.current===pathname','runAction(',
  "if(action==='share'){release();handle(action);return;}"])
  if(!shell.includes(fragment))fail('src/ui/Shell.tsx',
   'fallback press/current-route guard missing '+fragment);
 contains('src/ui/GlassSurface.tsx','minimumMs:glassActionFeedbackMs',
  'glass control must reuse canonical feedback timing');
 const tokens=src('src/ui/tokens.ts');
 for(const color of ["accent:'#007AFF'","accent:'#0A84FF'",
  "canvas:'#F2F2F6'","canvas:'#000000'","paper:'#1C1C1D'"])
  if(!tokens.includes(color))fail('src/ui/tokens.ts',
   'latest neutral/blue palette source missing '+color);
 matches('docs/DECISIONS.md',/no fixed 90%\/95% height requirement|No fixed 90%\/95% height requirement|No obsolete fixed percentage heights|without.*fixed.*percent|No fixed.*percent/i,
  'current decisions must explicitly reject obsolete percentage-height modal requirements');
 contains('docs/DECISIONS.md','Outlook','current five-tab navigation must include Outlook');
 matches('docs/PRODUCT_CONTRACT.md',/SHARED_UI_EXPERIENCE_CONTRACT\.md/,
  'current product router must route UI to current shared authority');
 const product=src('docs/PRODUCT_CONTRACT.md');
 if(/governs the current UI correction.*GLASS_INTERACTION_THEME_CONSISTENCY/i.test(product))
  fail('docs/PRODUCT_CONTRACT.md','obsolete dated styling document still governs current UI');
 const architecture=src('docs/ARCHITECTURE.md');
 if(/\.claude.{0,90}(?:is a generated|exact mirror)/i.test(architecture))
  fail('docs/ARCHITECTURE.md','legacy Claude mirror stated as current architecture');
 const pkgText=src('package.json');let pkg;
 try{pkg=JSON.parse(pkgText)}catch(e){fail('package.json','invalid JSON: '+e.message)}
 if(pkg){
  if(!/^~58\./.test(pkg.dependencies?.expo||''))
   fail('package.json','current SDK 58 expected; inspect dependency change separately');
  if(!pkg.scripts?.['governance:verify']?.includes('verify-governance-consistency.mjs'))
   fail('package.json','governance:verify must execute active consistency check');
  if(!pkg.scripts?.['agents:verify']?.includes('verify-governance-consistency.mjs'))
   fail('package.json','existing agent gate must include governance check');
 }
 for(const p of historicalSupersessions){
  const head=src(p).slice(0,750);
  if(!/HISTORICAL|SUPERSEDED/.test(head)||
     !head.includes('IMPLEMENTATION_PRESERVATION_REGISTER.md'))
   fail(p,'dated instructions need an upfront explicit current-authority supersession banner');
 }
 const archive='docs/archive/ACTIVE_GOVERNANCE_SNAPSHOTS_2026-11-04.md';
 const archiveContent=src(archive);
 for(const p of ['docs/ARCHITECTURE.md','docs/CURRENT_STATE.md',
  'docs/DECISIONS.md','docs/HANDOFF.md','docs/CLEANUP_LEDGER.md',
  'docs/QUALITY_GATES.md'])
  if(!archiveContent.includes('Historical snapshot: '+p))
   fail(archive,'original active document not retained: '+p);
 for(const forbidden of ['.claude','scripts/sync-agent-adapters.mjs',
  '.github/workflows','scripts/agents:sync']){
  if(forbidden==='.github/workflows'&&exists(forbidden))
   fail(forbidden,'hosted workflow unexpectedly added');
  else if(forbidden!=='.github/workflows'&&exists(forbidden))
   fail(forbidden,'retired agent mirror/sync path reappeared');
 }
 return errors;
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const issues=checkGovernance();
 if(issues.length){console.error('FAIL governance consistency:\n'+issues.map(x=>'- '+x).join('\n'));process.exitCode=1}
 else console.log('PASS current authority routing, source-preservation invariants, historical banners, SDK/agent ownership and active Markdown links (SOURCE ONLY; device/browser NOT TESTED)');
}
