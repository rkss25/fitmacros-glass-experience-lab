#!/usr/bin/env node
// Glass Lab workflow invariant gate. Canonical release procedure is the EXACT
// upstream Git blob, not a local restatement of comforting words.
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';

const errors=[];
const fail=(p,reason)=>errors.push(`${p}: ${reason}`);
const read=p=>readFileSync(p,'utf8');
const exists=p=>existsSync(p);
const upstreamSkill='.agents/skills/github-direct-main-delivery/SKILL.md';
const upstreamSha='e263f21eb5a1d83814d8f521f7df4a473f70558b';
const gitBlobSha=content=>createHash('sha1').update('blob '+Buffer.byteLength(content,'utf8')+'\0').update(content,'utf8').digest('hex');

const roles=exists('.agents/agents')?readdirSync('.agents/agents').filter(x=>x.endsWith('.md')).sort():[];
const skills=exists('.agents/skills')?readdirSync('.agents/skills',{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name).sort():[];
if(roles.length!==8)fail('.agents/agents','expected 8 canonical roles; got '+roles.length);
if(skills.length!==19)fail('.agents/skills','expected 19 canonical skills; got '+skills.length);
for(const p of ['.claude','scripts/sync-agent-adapters.mjs','.agents/skills/git-main-vercel-release']){
 if(exists(p))fail(p,'obsolete mirror/generator or competing release owner');
}
for(const p of [
 upstreamSkill,'docs/dev-rule/engineering-constitution.md',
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
for(const p of active){
 if(!exists(p)){fail(p,'missing active document');continue}
 const txt=read(p);
 if(txt.includes('git-main-vercel-release'))fail(p,'references retired competing release skill');
 if(/(?:agents:sync|sync-agent-adapters\.mjs)/.test(txt)&&!/(?:there is no|retired|obsolete)/i.test(txt))fail(p,'references obsolete adapter generation');
 if(p==='AGENTS.md'||p==='docs/DEVELOPMENT_WORKFLOWS.md'||p==='docs/ACTIVE_ENGINEERING_CONTRACT.md'){
  if(!txt.includes(marker))fail(p,'does not route to exact upstream Workflow A skill');
 }
 const top=txt.slice(0,1800);
 if(/(?:LATEST USER-APPROVED|MOST RECENT USER LOCK|CURRENT NEXT-TICKET AUTHORITY|PREVIOUS MATERIAL BASELINE)/i.test(top))fail(p,'old competing latest/active authority');
 // The checks below are intentionally about real workflow semantics, not a label.
 const lines=txt.split('\n');
 lines.forEach((line,i)=>{
  const t=line.replace(/`/g,'');
  const denied=/\b(?:never|not|no|cannot|do not|don't|without|prohibited|forbidden|avoid|instead of|isn't|not required|NOT TESTED|retired|obsolete|remove)\b/i.test(t);
  if(denied)return;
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
 });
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
console.log('PASS canonical upstream Workflow A blob, dependency routing, 8 roles, 19 skills, no Claude mirrors, no competing release procedure');
