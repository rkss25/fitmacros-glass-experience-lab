import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {checkGovernance} from '../scripts/verify-governance-consistency.mjs';

// Durable architecture/safety guard only. No UI pixel/animation implementation locks.
const inspect=(path,mutate)=>checkGovernance({
 read:p=>p===path?mutate(readFileSync(p,'utf8')):readFileSync(p,'utf8'),
 exists:existsSync
});
test('current native-first governance/source safety passes',()=>assert.deepEqual(checkGovernance(),[]));
test('missing current Apple-standard iOS policy is rejected',()=>{
 const issues=inspect('docs/APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md',
  s=>s.replace('Apple-native-controls-first iOS experience','unapproved browser-first experience'));
 assert.ok(issues.some(x=>x.includes('current Apple-standard iOS policy or native navigation missing')));
});
test('product router cannot restore obsolete visual authority',()=>{
 const issues=inspect('docs/PRODUCT_CONTRACT.md',s=>s.replace(
  'APPLE_STANDARD_NATIVE_IOS_RESET_2026-11-14.md','obsolete-visual-plan.md'));
 assert.ok(issues.some(x=>x.includes('missing current Apple-standard native authority pointer')));
});
test('historical November 11 plan no longer governs Apple-native checks',()=>{
 const issues=inspect('docs/NATIVE_FIRST_SHARED_EXPERIENCE_AUDIT_PLAN_2026-11-11.md',
  s=>s.replace('One premium fitmacros identity','Historical plan'));
 assert.deepEqual(issues,[]);
});
test('native navigation destinations remain reachable',()=>{
 const issues=inspect('app/(main)/_layout.ios.tsx',s=>s.replace('name="library"','name="obsolete"'));
 assert.ok(issues.some(x=>x.includes('native three-tab capsule plus system-prominent Log trigger missing')));
});
test('broken active-doc pointers are reported',()=>{
 const issues=inspect('README.md',s=>s+'\n[Missing](docs/THIS_FILE_DOES_NOT_EXIST.md)\n');
 assert.ok(issues.some(x=>x.includes('broken relative Markdown link')));
});
test('workflow and styling-test cleanup cannot silently be reversed',()=>{
 const issues=inspect('package.json',s=>{
  const j=JSON.parse(s);j.scripts['parity:verify']='node scripts/verify-ui-parity-contract.mjs';return JSON.stringify(j);
 });
 assert.ok(issues.some(x=>x.includes('obsolete fallback visual enforcement')));
});
