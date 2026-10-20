import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {frontmatter} from '../scripts/verify-agent-system.mjs';
test('parses required role frontmatter',()=>{
 assert.equal(frontmatter('---\nname: demo\ndescription: test\n---\n').name,'demo');
 assert.throws(()=>frontmatter('missing'),/frontmatter/);
 assert.throws(()=>frontmatter('---\nname: demo\n---\n'),/requires/);
});
test('agent and skill system passes all structural checks',()=>{
 const out=spawnSync(process.execPath,['scripts/verify-agent-system.mjs'],{encoding:'utf8'});
 assert.equal(out.status,0,out.stderr+out.stdout);
});
test('generated adapters are identical to canonical source',()=>{
 const out=spawnSync(process.execPath,['scripts/sync-agent-adapters.mjs','--check'],{encoding:'utf8'});
 assert.equal(out.status,0,out.stderr);
});
test('deployment verification is explicitly not applicable before app exists',()=>{
 const out=spawnSync(process.execPath,['scripts/verify-deployment.mjs'],{encoding:'utf8',env:{...process.env,LAB_DEPLOYMENT_URL:''}});
 assert.equal(out.status,0,out.stderr);
 assert.match(out.stdout,/NOT APPLICABLE/);
});
test('forbidden design-only text not present in main entrypoints',()=>{
 const fs=require=>null;
 const out=spawnSync(process.execPath,['scripts/verify-platform-gates.mjs'],{encoding:'utf8'});
 assert.equal(out.status,0,out.stderr);
 assert.match(out.stdout,/NOT APPLICABLE/);
});
