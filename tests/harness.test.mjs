import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {frontmatter} from '../scripts/verify-agent-system.mjs';

test('parses required role frontmatter',()=>{
 assert.equal(frontmatter('---\nname: demo\ndescription: test\n---\n').name,'demo');
 assert.throws(()=>frontmatter('missing'),/frontmatter/);
 assert.throws(()=>frontmatter('---\nname: demo\n---\n'),/requires/);
});
test('agent and skill system passes structural checks',()=>{
 const out=spawnSync(process.execPath,['scripts/verify-agent-system.mjs'],{encoding:'utf8'});
 assert.equal(out.status,0,out.stderr+'\n'+out.stdout);
});
test('canonical workflow contract passes without retired Claude adapter generation',()=>{
 const out=spawnSync(process.execPath,['scripts/verify-workflow-contract.mjs'],{encoding:'utf8'});
 assert.equal(out.status,0,out.stderr+'\n'+out.stdout);
});
test('deployment validator fails closed for an app with missing Vercel credentials',()=>{
 const out=spawnSync(process.execPath,['scripts/verify-deployment.mjs'],{
  encoding:'utf8',
  env:{...process.env,LAB_VERCEL_PROJECT_ID:'',LAB_VERCEL_TEAM_ID:'',LAB_DEPLOYMENT_URL:'',VERCEL_TOKEN:''}
 });
 assert.notEqual(out.status,0,'Expected a blocked deployment validation');
 assert.match(out.stderr,/BLOCKED deployment verification.*Missing LAB_VERCEL_PROJECT_ID/);
});
test('main entrypoints do not revive rejected design-only prohibitions',()=>{
 for(const path of ['AGENTS.md','README.md']){
  const txt=readFileSync(path,'utf8');
  assert.doesNotMatch(txt,/design discussion repository|no app implementation has been approved|design and discussion only/i);
 }
});
