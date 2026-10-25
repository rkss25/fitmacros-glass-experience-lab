#!/usr/bin/env node
// Glass Lab workflow invariant gate. Canonical release procedure is the EXACT
// upstream Git blobs A and B, not local restatements of comforting words.
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';

const errors=[];
const fail=(p,reason)=>errors.push(`${p}: ${reason}`);
const read=p=>readFileSync(p,'utf8');
const exists=p=>existsSync(p);
const upstreamSkill='.agents/skills/github-direct-main-delivery/SKILL.md';
const upstreamSha='e263f21eb5a1d83814d8f521f7df4a473f70558b';
const localWorkflowSkill='.agents/skills/github-connected-local-delivery/SKILL.md';
const localWorkflowSha='fbb513f43b0c3e73fa2c28b9d0978a5efcb4c9b2';
const gitBlobSha=content=>createHash('sha1').update('blob '+Buffer.byteLength(content,'utf8')+'\0').update(content,'utf8').digest('hex');

const roles=exists('.agents/agents')?readdirSync('.agents/agents').filter(x=>x.endsWith('.md')).sort():[];
const skills=exists('.agents/skills')?readdirSync('.agents/skills',{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name).sort():[];
if(roles.length!==8)fail('.agents/agents','expected 8 canonical roles; got '+roles.length);
if(skills.length!==20)fail('.agents/skills','expected 20 canonical skills; got '+skills.length);
// Zero-cost hosted CI policy: no GitHub Actions workflow definitions are allowed.
if(exists('.github/workflows'))fail('.github/workflows','GitHub Actions are deliberately disabled for free-tier cost control; do not add hosted workflow files');
for(const p of ['.claude','scripts/sync-agent-adapters.mjs','.agents/skills/git-main-vercel-release']){
 if(exists(p))fail(p,'obsolete mirror/generator or competing release owner');
}
for(const p of [
 upstreamSkill,localWorkflowSkill,'docs/dev-rule/engineering-constitution.md',
 '.agents/skills/fitmacros-development-alignment/SKILL.md',
 '.agents/skills/fitmacros-incremental-delivery/SKILL.md',
 'docs/ACTIVE_ENGINEERING_CONTRACT.md','docs/DEVELOPMENT_WORKFLOWS.md',
 'AGENTS.md','README.md','docs/QUALITY_GATES.md','docs/HANDOFF.md','package.json'
])if(!exists(p))fail(p,'required canonical dependency missing');
if(exists(upstreamSkill)){
 const skill=read(upstreamSkill);
 if(gitBlobSha(skill)!==upstreamSha)fail(upstreamSkill,'not byte-for-byte identical to upstream production Git blob '+upstreamSha);
 for(const phrase of [
 'docs/dev-rule/engineering-constitution.md',
 '../fitmacros-development-alignment/SKILL.md',
 '../fitmacros-incremental-delivery/SKILL.md',
 'Create one detached candidate commit','Compare candidate against the pinned base',
 'Fast-forward `main` exactly once','non-force'
 ])if(!skill.includes(phrase))fail(upstreamSkill,'upstream procedure content missing: '+phrase);
}
if(exists(localWorkflowSkill)){
 const skill=read(localWorkflowSkill);
 if(gitBlobSha(skill)!==localWorkflowSha)fail(localWorkflowSkill,'not byte-for-byte identical to upstream production Git blob '+localWorkflowSha);
 for(const phrase of [
 'docs/dev-rule/engineering-constitution.md',
 '../fitmacros-development-alignment/SKILL.md',
 '../fitmacros-incremental-delivery/SKILL.md',
 'Inspect repository root, branch, status','normal non-force push',
 'Preserve valid tracked and untracked local work'
 ])if(!skill.toLowerCase().includes(phrase.toLowerCase()))fail(localWorkflowSkill,'upstream B procedure content missing: '+phrase);
}


let pkg={};
if(exists('package.json')){
 try{pkg=JSON.parse(read('package.json'))}catch(e){fail('package.json','invalid JSON: '+e.message)}
 if(pkg.scripts?.['agents:sync'])fail('package.json','retired Claude mirror sync still registered');
 for(const n of ['agents:verify','workflow:verify','test'])if(!pkg.scripts?.[n])fail('package.json','missing '+n);
}
const canonical=[...roles.map(n=>'.agents/agents/'+n),...skills.map(n=>'.agents/skills/'+n+'/SKILL.md')];
const active=['AGENTS.md','README.md','docs/ACTIVE_ENGINEERING_CONTRACT.md',
 'docs/DEVELOPMENT_WORKFLOWS.md','docs/QUALITY_GATES.md','docs/HANDOFF.md',
 'docs/OCT24_CONTROLLED_CORRECTIONS.md','docs/GLASS_INTERACTION_THEME_CONSISTENCY_2026-10-24.md',
 'docs/LOCKED_2026-10-23_FINAL_GLASS_MOTION_AND_MEAL_ACTIONS.md',
 'docs/NATIVE_IOS_FIRST_MATERIAL_MOTION_CONTRACT.md',...canonical];
const marker='github-direct-main-delivery/SKILL.md';
const localMarker='github-connected-local-delivery/SKILL.md';
for(const p of active){
 if(!exists(p)){fail(p,'missing active document');continue}
 const txt=read(p);
 if(txt.includes('git-main-vercel-release'))fail(p,'references retired competing release skill');
 if(/(?:agents:sync|sync-agent-adapters\.mjs)/.test(txt)&&!/(?:there is no|retired|obsolete)/i.test(txt))fail(p,'references obsolete adapter generation');
 if(p==='AGENTS.md'||p==='docs/DEVELOPMENT_WORKFLOWS.md'||p==='docs/ACTIVE_ENGINEERING_CONTRACT.md'){
  if(!txt.includes(marker))fail(p,'does not route to exact upstream Workflow A skill');
  if(!txt.includes(localMarker))fail(p,'does not route to exact upstream Workflow B skill');
 }
 // Only CURRENT active governance can select workflows; historical design snapshots
 // may accurately describe a past A-only delivery without granting future authority.
 if((p.startsWith('.agents/')&&!['.agents/skills/github-direct-main-delivery/SKILL.md','.agents/skills/github-connected-local-delivery/SKILL.md'].includes(p))
    ||['AGENTS.md','README.md','docs/ACTIVE_ENGINEERING_CONTRACT.md',
      'docs/DEVELOPMENT_WORKFLOWS.md','docs/QUALITY_GATES.md','docs/HANDOFF.md'].includes(p)){
  if(/WORKFLOW_A_STRICT_DIRECT_MAIN.{0,100}(?:is mandatory|is the sole|only workflow)|(?:Workflow A|ChatGPT Direct GitHub).{0,100}(?:sole Lab workflow|sole workflow|only authorized workflow|only normal workflow)/i.test(txt))
    fail(p,'universal A-only authority contradicts explicit Workflow B selection');
  if(/\bWorkflow C\b/i.test(txt))fail(p,'third competing workflow authority');
 }
 const top=txt.slice(0,1800);
 if(/(?:LATEST USER-APPROVED|MOST RECENT USER LOCK|CURRENT NEXT-TICKET AUTHORITY|PREVIOUS MATERIAL BASELINE)/i.test(top))fail(p,'old competing latest/active authority');
 // The checks below are intentionally about real workflow semantics, not a label.
 const lines=txt.split('\n');
 lines.forEach((line,i)=>{
  // Treat denials only as applying to their own clause, not to the entire line.
  // This preserves real prohibitions yet detects 'Never X; require unsafe Y'.
  const clauses=line.replace(/`/g,'').split(/;\s*|[.!?]\s+(?=[A-Z])|,\s*(?=(?:but|however|yet|require|must|use|allow|perform|create|launch|mark|report|treat|switch)\b)|\s+(?:but|however|yet)\s+|\s+and\s+(?=(?:require|must|use|allow|perform|create|launch|mark|report|treat|switch)\b)/i);
  for(const t of clauses){
   const denied=/\b(?:never|not|no|cannot|do not|don't|without|prohibited|forbidden|avoid|instead of|isn't|not required|NOT TESTED|retired|obsolete|remove)\b/i.test(t);
   if(denied)continue;
  const localClone=/(?:workflow a|chatgpt direct github).{0,130}(?:require|must|mandatory|only).{0,100}(?:git clone|shell.clone|local checkout|laptop|user.s mac)|(?:require|mandatory|must|always).{0,100}(?:git clone|shell.clone|local checkout|laptop).{0,100}(?:workflow a|chatgpt direct github)/i;
  const autoB=/(?:workflow b).{0,90}(?:auto|fallback|default|when workflow a fails)|(?:workflow a).{0,110}(?:fallback|switch).{0,100}(?:workflow b)/i;
  const dangerous=/(?:(?<!non-)force.push|(?<!non-)force update|force.with.lease|rewrite published history|unguarded main|file.by.file main).{0,110}(?:allow|required|must|use|perform)|(?:allow|required|must|use|perform).{0,110}(?:(?<!non-)force.push|(?<!non-)force update|rewrite published history|unguarded main|file.by.file main)/i;
  const fakePass=/(?:unexecuted|unrun|not.run|source.only|source.level).{0,70}(?:test|validation).{0,70}(?:pass|success)|(?:mark|report|call|treat).{0,70}(?:unrun|unexecuted).{0,70}(?:passed|pass)/i;
  const fakePublished=/(?:detached candidate|candidate commit).{0,100}(?:is published|counts as published|is live main)/i;
  const badSandbox=/(?:use|create|launch|start|develop in|require).{0,90}(?:vercel sandbox|new cloud dev environment)/i;
  const repeatedMain=/(?:use|allow|require|perform).{0,95}(?:update_file|create_file|multiple updates|file.by.file).{0,80}(?:main)|(?:main).{0,95}(?:multiple commits|file.by.file updates)/i;
  if(localClone.test(t))fail(p,'line '+(i+1)+' requires a clone/laptop for Workflow A');
  if(autoB.test(t))fail(p,'line '+(i+1)+' makes Workflow B an automatic fallback');
  if(dangerous.test(t))fail(p,'line '+(i+1)+' permits unguarded/force release');
  if(fakePass.test(t))fail(p,'line '+(i+1)+' conflates source checks with executed tests');
  if(fakePublished.test(t))fail(p,'line '+(i+1)+' treats candidate as published');
  if(badSandbox.test(t))fail(p,'line '+(i+1)+' authorizes Vercel Sandbox/alternate environment');
  if(repeatedMain.test(t))fail(p,'line '+(i+1)+' authorizes incremental main edits');
  }
 });
}
// Lock default selection and explicit opt-in in central routing documents.
for(const p of ['AGENTS.md','README.md','docs/ACTIVE_ENGINEERING_CONTRACT.md',
 'docs/DEVELOPMENT_WORKFLOWS.md','docs/QUALITY_GATES.md','docs/dev-rule/engineering-constitution.md']){
 if(!exists(p))continue;
 const txt=read(p);
 if(!(/\bworkflow a\b.{0,260}\bdefault\b|\bdefault\b.{0,260}\bworkflow a\b/i.test(txt)))
   fail(p,'Workflow A default not declared');
 if(!(/\bworkflow b\b.{0,260}\bexplicit(?:ly)?\b|\bexplicit(?:ly)?\b.{0,260}\bworkflow b\b/i.test(txt)))
   fail(p,'Workflow B explicit user selection not declared');
}
for(const p of ['.agents/agents/01-orchestrator.md','.agents/agents/08-repository-release.md',
 '.agents/skills/fitmacros-incremental-delivery/SKILL.md']){
 if(!exists(p))continue;
 const txt=read(p);
 for(const name of ['github-direct-main-delivery','github-connected-local-delivery'])
  if(!txt.includes(name))fail(p,'selection-aware routing missing '+name);
}
if(exists('AGENTS.md')){
 const entry=read('AGENTS.md');
 const links=/\]\(([^)]+)\)/g;let m;
 while((m=links.exec(entry))){
  const target=m[1].split('#')[0];
  if(!target||target.includes('://')||target.startsWith('mailto:'))continue;
  if(!exists(path.resolve(path.dirname('AGENTS.md'),decodeURIComponent(target))))fail('AGENTS.md','broken internal link '+target);
 }
}
// Only one active publisher skill; all frontmatter references must resolve.
for(const p of canonical){
 if(!exists(p))continue;
 const body=read(p);
 const fm=/^---\n([\s\S]*?)\n---\n/.exec(body);
 if(!fm)fail(p,'missing frontmatter');
 else{
  const names=(fm[1].match(/^  - (.+)$/gm)||[]).map(x=>x.trim().slice(2).trim());
  for(const n of names)if(!skills.includes(n))fail(p,'missing referenced skill '+n);
 }
}
if(errors.length){console.error('FAIL Workflow A governance drift:\n'+errors.map(s=>'- '+s).join('\n'));process.exit(1)}
console.log('PASS exact upstream Workflow A/B blobs, A default/B explicit selection, 8 roles, 20 skills, shared prerequisites, no Claude mirrors or third release procedure');
