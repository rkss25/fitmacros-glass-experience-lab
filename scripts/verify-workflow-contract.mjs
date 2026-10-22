// Lightweight, network-free workflow-drift gate. No Git, npm install, browser or sandbox required.
import {existsSync,readFileSync,readdirSync} from 'node:fs';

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
// Native iOS first is a user-locked visual design policy, not a different release workflow.
// Fail closed if the canonical material/motion authority or any generated role/skill adapter drifts.
const nativePolicy='NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT';
const nativeDocs=[
 'docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md',
 'docs/DEVELOPMENT_WORKFLOWS.md','docs/ARCHITECTURE.md','docs/DECISIONS.md',
 'docs/HANDOFF.md','docs/CURRENT_STATE.md','docs/QUALITY_GATES.md',
 'docs/PRODUCT_CONTRACT.md','docs/IOS_PREVIEW_BUILD.md',
 'AGENTS.md','README.md',
 '.agents/skills/liquid-glass/SKILL.md',
];
for(const file of nativeDocs){
 if(!existsSync(file)){console.error('FAIL native-first authority missing: '+file);failed=true;continue;}
 if(!readFileSync(file,'utf8').includes(nativePolicy)){
  console.error('FAIL native-first policy drift in '+file);failed=true;
 }
}
const materialContract=existsSync(nativeDocs[0])?readFileSync(nativeDocs[0],'utf8'):'';
for(const term of [
 'WORKFLOW_A_STRICT_DIRECT_MAIN','GlassContainer','Reduce Motion','Reduce Transparency',
 'REMOVE the separate bottom blur-fade','gradual progressive top blur',
 'silver-gray','no shadow','USER VISUAL REVIEW PENDING'
]){
 if(!materialContract.toLowerCase().includes(term.toLowerCase())){
  console.error('FAIL native-first decision missing: '+term);failed=true;
 }
}
for(const file of readdirSync('.agents/agents').filter(f=>f.endsWith('.md')).map(f=>'.agents/agents/'+f)
 .concat(readdirSync('.agents/skills',{withFileTypes:true}).filter(d=>d.isDirectory())
  .map(d=>'.agents/skills/'+d.name+'/SKILL.md'))){
 if(!readFileSync(file,'utf8').includes(nativePolicy)){
  console.error('FAIL role/skill native-first drift: '+file);failed=true;
 }
 const mirror=file.replace('.agents/','.claude/');
 if(!existsSync(mirror)||readFileSync(file,'utf8')!==readFileSync(mirror,'utf8')){
  console.error('FAIL native-first adapter mismatch: '+mirror);failed=true;
 }
}

// User-approved two public modal presentations plus one dedicated camera exception.
// Governance is canonical; this does NOT pretend modal code migration has happened.
const modalPolicy='TWO_MODAL_TYPES_PLUS_CAMERA';
const modalDocs=[
 'docs/MODAL_PRESENTATION_CONTRACT_2026-10-22.md',
 'docs/MODAL_ARCHITECTURE_IMPLEMENTATION_PLAN_2026-10-22.md',
 'docs/DEVELOPMENT_WORKFLOWS.md',
 'docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md',
 'docs/ARCHITECTURE.md','docs/DECISIONS.md',
 'docs/CURRENT_STATE.md','docs/HANDOFF.md','docs/QUALITY_GATES.md',
 'docs/PRODUCT_CONTRACT.md','docs/IOS_PREVIEW_BUILD.md',
 'AGENTS.md','README.md',
 '.agents/skills/liquid-glass/SKILL.md'
];
for(const file of modalDocs){
 if(!existsSync(file)){console.error('FAIL modal policy missing: '+file);failed=true;continue;}
 if(!readFileSync(file,'utf8').includes(modalPolicy)){
  console.error('FAIL modal decision drift in '+file);failed=true;
 }
}
if(existsSync(modalDocs[0])){
 const contract=readFileSync(modalDocs[0],'utf8');
 for(const required of ['FloatingModal','FixedModal','FullscreenCamera','90%','no X',
  'anchored','outside','Delete All','dirty','glossy reflective rim']){
  if(!contract.toLowerCase().includes(required.toLowerCase())){
   console.error('FAIL modal contract missing '+required);failed=true;
  }
 }
}
for(const file of readdirSync('.agents/agents').filter(f=>f.endsWith('.md')).map(f=>'.agents/agents/'+f)
 .concat(readdirSync('.agents/skills',{withFileTypes:true}).filter(d=>d.isDirectory())
  .map(d=>'.agents/skills/'+d.name+'/SKILL.md'))){
 if(!readFileSync(file,'utf8').includes(modalPolicy)){
  console.error('FAIL agent/skill modal decision drift: '+file);failed=true;
 }
}

if(failed)process.exit(1);
console.log('PASS WORKFLOW_A_STRICT_DIRECT_MAIN across canonical docs, release skill, role and generated adapters');
