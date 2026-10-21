// Lightweight, network-free workflow-drift gate. No Git, npm install, browser or sandbox required.
import {existsSync,readFileSync} from 'node:fs';

const assertions=[
 ['docs/DEVELOPMENT_WORKFLOWS.md',[
  'WORKFLOW_A_STRICT_DIRECT_MAIN','No feature branches','one final Git commit object',
  'No preview deployment','user visual','desktop','Workflow B']],
 ['AGENTS.md',['WORKFLOW_A_STRICT_DIRECT_MAIN','No feature branches','ONE commit directly']],
 ['docs/QUALITY_GATES.md',['WORKFLOW_A_STRICT_DIRECT_MAIN','USER']],
 ['.agents/skills/git-main-vercel-release/SKILL.md',[
  'WORKFLOW_A_STRICT_DIRECT_MAIN','ONE commit directly','No feature branches','NOT TESTED']],
 ['.agents/agents/08-repository-release.md',[
  'WORKFLOW_A_STRICT_DIRECT_MAIN','ONE guarded non-force commit']],
 ['docs/HANDOFF.md',['WORKFLOW_A_STRICT_DIRECT_MAIN','one commit directly to main']],
 ['docs/CURRENT_STATE.md',['WORKFLOW_A_STRICT_DIRECT_MAIN']],
];
let failed=false;
for(const [file,terms] of assertions){
 if(!existsSync(file)){console.error('FAIL required workflow file missing: '+file);failed=true;continue;}
 const body=readFileSync(file,'utf8');
 for(const term of terms){
  if(!body.toLowerCase().includes(term.toLowerCase())){
   console.error('FAIL workflow contract drift: '+file+' missing '+JSON.stringify(term));
   failed=true;
  }
 }
}
for(const [canonical,adapter] of [
 ['.agents/skills/git-main-vercel-release/SKILL.md','.claude/skills/git-main-vercel-release/SKILL.md'],
 ['.agents/agents/08-repository-release.md','.claude/agents/08-repository-release.md'],
]){
 if(!existsSync(adapter)||readFileSync(canonical,'utf8')!==readFileSync(adapter,'utf8')){
  console.error('FAIL generated agent adapter drift: '+adapter);failed=true;
 }
}
if(failed)process.exit(1);
console.log('PASS WORKFLOW_A_STRICT_DIRECT_MAIN across canonical docs, release skill, role and generated adapters');
