import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cpSync,mkdtempSync,readFileSync,writeFileSync,rmSync,mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const root=process.cwd();
const checker=path.resolve(root,'scripts/verify-workflow-contract.mjs');
const sourcePaths=['AGENTS.md','README.md','docs','.agents','package.json','.github'];
function fixture(mutate){
 const dir=mkdtempSync(path.join(tmpdir(),'glass-workflow-'));
 try{
  for(const p of sourcePaths)cpSync(path.join(root,p),path.join(dir,p),{recursive:true});
  if(mutate)mutate(dir);
  const result=spawnSync(process.execPath,[checker],{cwd:dir,encoding:'utf8'});
  return {success:result.status===0,output:result.stdout+'\n'+result.stderr};
 }finally{rmSync(dir,{recursive:true,force:true})}
}
const modify=(dir,p,change)=>{
 const file=path.join(dir,p);
 writeFileSync(file,change(readFileSync(file,'utf8')));
};
function rejects(title,change,pattern){
 test(title,()=>{
  const r=fixture(change);
  assert.equal(r.success,false,r.output);
  assert.match(r.output,pattern);
 });
}
test('canonical governance source passes',()=>{
 const r=fixture();
 assert.equal(r.success,true,r.output);
});
rejects('upstream skill edit breaks exact byte identity',dir=>{
 modify(dir,'.agents/skills/github-direct-main-delivery/SKILL.md',t=>t+'\n// local edit\n');
},/byte-for-byte/);
rejects('Workflow B upstream skill edit breaks exact byte identity',dir=>{
 modify(dir,'.agents/skills/github-connected-local-delivery/SKILL.md',t=>t+'\n// local edit\n');
},/byte-for-byte/);
rejects('Workflow B upstream skill cannot disappear',dir=>{
 rmSync(path.join(dir,'.agents/skills/github-connected-local-delivery/SKILL.md'));
},/canonical dependency missing/);
rejects('Workflow A must remain default',dir=>{
 modify(dir,'AGENTS.md',t=>{
  // Remove ALL default-workflow declarations in this document. Editing only the
  // first occurrence leaves valid A-default statements and must not be rejected.
  const changed=t.replace(/\bdefault\b/gi,'optional');
  assert.notEqual(changed,t,'the fixture must change the source');
  return changed;
 });
},/Workflow A default not declared/);
rejects('Workflow B requires explicit selection',dir=>{
 modify(dir,'docs/DEVELOPMENT_WORKFLOWS.md',t=>t.replace(/explicit/gi,'optional'));
},/Workflow B explicit user selection not declared/);
rejects('universal A-only wording is rejected',dir=>{
 modify(dir,'.agents/skills/liquid-glass/SKILL.md',t=>t.replace(
  'Workflow A (`github-direct-main-delivery`) is the default',
  'WORKFLOW_A_STRICT_DIRECT_MAIN is the sole Lab workflow'));
},/universal A-only authority/);
rejects('third competing workflow is rejected',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nWorkflow C allows a custom release path.\n');
},/third competing workflow authority/);
rejects('unapproved GitHub Actions workflows cannot return',dir=>{
 const folder=path.join(dir,'.github/workflows');
 mkdirSync(folder,{recursive:true});
 writeFileSync(path.join(folder,'expensive.yml'),'name: expensive\\non: push\\njobs: {}\\n');
},/GitHub Actions are deliberately disabled/);
rejects('approved acquisition workflow cannot be expanded without review',dir=>{
 modify(dir,'.github/workflows/curated-catalog-acquisition.yml',t=>t.replace('timeout-minutes: 15','timeout-minutes: 60'));
},/Unreviewed catalog acquisition workflow change/);
// Regression: a prohibition in one clause must not hide a later unsafe command.
rejects('same-line negation cannot hide mandatory Workflow A clone',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nNever use branches; Require git clone before Workflow A.\n');
},/requires a clone\/laptop for Workflow A/);
rejects('same-line negation cannot hide automatic Workflow B fallback',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nDo not force push; Workflow B automatically starts when Workflow A fails.\n');
},/makes Workflow B an automatic fallback/);
rejects('same-line negation cannot hide force push',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nNever create branches; Use force-push to update main.\n');
},/permits unguarded\/force release/);
rejects('same-line negation cannot hide Vercel Sandbox',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nNo feature branches; Use Vercel Sandbox for development.\n');
},/authorizes Vercel Sandbox/);
rejects('same-line negation cannot hide false executed-test PASS',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nNever claim fake device QA; Mark unrun tests as passed.\n');
},/conflates source checks with executed tests/);
rejects('same-line comma negation cannot hide unguarded main edits',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nNever force-push, use update_file repeatedly on main.\n');
},/authorizes incremental main edits/);
rejects('Claude mirror may not return',dir=>mkdirSync(path.join(dir,'.claude/agents'),{recursive:true}),/obsolete mirror/);
rejects('competing release skill may not return',dir=>mkdirSync(path.join(dir,'.agents/skills/git-main-vercel-release'),{recursive:true}),/competing release/);
rejects('Workflow A does not require a shell clone',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nRequire git clone before Workflow A.\n');
},/clone\/laptop/);
rejects('Workflow B cannot automatically replace A',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nWorkflow B automatically starts when Workflow A fails.\n');
},/automatic fallback/);
rejects('no force push policy regression',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nUse force-push to update main.\n');
},/unguarded\/force/);
rejects('unexecuted tests cannot be called PASS',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nMark unrun tests as passed.\n');
},/conflates source checks/);
rejects('candidate is not yet published',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nA detached candidate commit is published.\n');
},/candidate as published/);
rejects('multiple unguarded main edits are forbidden',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nUse update_file repeatedly on main.\n');
},/incremental main edits/);
rejects('sandbox use is prohibited',dir=>{
 modify(dir,'AGENTS.md',t=>t+'\nUse Vercel Sandbox for development.\n');
},/authorizes Vercel Sandbox/);
rejects('required prerequisite cannot disappear',dir=>{
 rmSync(path.join(dir,'docs/dev-rule/engineering-constitution.md'));
},/canonical dependency missing/);
rejects('sync npm command cannot return',dir=>{
 modify(dir,'package.json',t=>{const j=JSON.parse(t);j.scripts['agents:sync']='node scripts/sync-agent-adapters.mjs';return JSON.stringify(j)});
},/retired Claude mirror sync/);
