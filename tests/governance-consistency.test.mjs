import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {checkGovernance,historicalSupersessions} from '../scripts/verify-governance-consistency.mjs';

// These are source/governance assertions, NOT visual, integration or native tests.
const override=(file,mutate)=>checkGovernance({
 read:(path)=>path===file?mutate(readFileSync(path,'utf8')):readFileSync(path,'utf8'),
 exists:existsSync
});

test('canonical current source and governance pass the full preservation check',()=>{
 assert.deepEqual(checkGovernance(),[]);
});

test('rejects a stale native More tab in place of the approved Outlook',()=>{
 const failures=override('app/(main)/_layout.ios.tsx',
  s=>s.replace('name="outlook"','name="more"'));
 assert.ok(failures.some(x=>x.includes('five-position order')));
});

test('rejects a second native SwiftUI glass capsule',()=>{
 const failures=override('src/ui/NativeAdaptiveHeader.ios.tsx',
  s=>s.replace("glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}})",
   "glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}}), glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}})"));
 assert.ok(failures.some(x=>x.includes('one system-owned interactive glass capsule')));
});

test('rejects lost modal geometry preservation even if old documentation still says approved',()=>{
 const failures=override('src/ui/headerMaterialMath.ts',
  s=>s.replace('MODAL_FALLBACK_ACTION_CLEARANCE=16','MODAL_FALLBACK_ACTION_CLEARANCE=12'));
 assert.ok(failures.some(x=>x.includes('cross-modal geometry')));
});

test('rejects stale product UI reference being elevated above current shared contract',()=>{
 const failures=override('docs/PRODUCT_CONTRACT.md',
  s=>s.replace('SHARED_UI_EXPERIENCE_CONTRACT.md','GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md'));
 assert.ok(failures.some(x=>x.includes('current shared authority')));
});

test('rejects historical instructions that lose their current-authority warning',()=>{
 const file=historicalSupersessions[0];
 const failures=override(file,s=>s.split('\n').slice(1).join('\n'));
 assert.ok(failures.some(x=>x.includes('supersession banner')));
});

test('rejects a broken relative link in the current active docs',()=>{
 const failures=override('README.md',
  s=>s+'\n[broken internal link](docs/THIS_FILE_DOES_NOT_EXIST_2026.md)\n');
 assert.ok(failures.some(x=>x.includes('broken relative Markdown link')));
});

test('rejects loss of the shared fallback feedback lifecycle',()=>{
 const failures=override('src/ui/GlassSurface.tsx',
  s=>s.replace('minimumMs:glassActionFeedbackMs','minimumMs:0'));
 assert.ok(failures.some(x=>x.includes('canonical feedback timing')));
});

test('rejects obsolete active guidance that rescinds approved whole-capsule motion',()=>{
 const failures=override('.agents/skills/design-system-and-visual-craft/SKILL.md',
  s=>s.replace('SUPERSEDED 6–7 November','Still active 4 November'));
 assert.ok(failures.some(x=>x.includes('accepted full-capsule motion')));
});

test('rejects reintroduction of four-tab navigation guidance',()=>{
 const failures=override('.agents/skills/adaptive-cross-platform-ui/SKILL.md',
  s=>s.replace('five-slot navigation','four-tab shell'));
 assert.ok(failures.some(x=>x.includes('five-position navigation')));
});

test('rejects restoring the detached Plus instruction',()=>{
 const failures=override('src/ui/SystemGlassAction.tsx',
  s=>s.replace('fifth system NativeTabs trigger','detached Plus'));
 assert.ok(failures.some(x=>x.includes('detached Plus')));
});
