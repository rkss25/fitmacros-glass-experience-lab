#!/usr/bin/env node
// Structural + negative semantic guard. Fail on drift, not merely absence of good slogans.
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import path from 'node:path';

const read=p=>readFileSync(p,'utf8');
const errors=[];
const fail=(p,why)=>errors.push(p+': '+why);
const required=['AGENTS.md','README.md','docs/ACTIVE_ENGINEERING_CONTRACT.md',
 'docs/DEVELOPMENT_WORKFLOWS.md','docs/HANDOFF.md','docs/QUALITY_GATES.md',
 'docs/GOVERNANCE_CONSISTENCY_AUDIT_2026-10-24.md'];
for(const p of required)if(!existsSync(p))fail(p,'missing required active entry');
const aDir='.agents/agents',sDir='.agents/skills';
const agents=existsSync(aDir)?readdirSync(aDir).filter(x=>x.endsWith('.md')).sort():[];
const skills=existsSync(sDir)?readdirSync(sDir,{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name).sort():[];
if(agents.length!==8)fail(aDir,'expected exactly 8 canonical roles, got '+agents.length);
if(skills.length!==17)fail(sDir,'expected exactly 17 canonical skills, got '+skills.length);
const canonical=[...agents.map(x=>aDir+'/'+x),...skills.map(x=>sDir+'/'+x+'/SKILL.md')];
const active=[...required,...canonical];
for(const p of active){
 if(!existsSync(p)){fail(p,'missing');continue}
 const body=read(p),head=body.slice(0,Math.min(2200,body.length));
 if(!body.includes('WORKFLOW_A_STRICT_DIRECT_MAIN') && !p.includes('GOVERNANCE_CONSISTENCY_AUDIT'))fail(p,'missing exclusive workflow authority');
 if(!body.includes('ACTIVE_ENGINEERING_CONTRACT.md') && p!=='docs/ACTIVE_ENGINEERING_CONTRACT.md' && !p.includes('GOVERNANCE_CONSISTENCY_AUDIT'))fail(p,'does not point at active constitution');
 // Older files repeatedly stacked "latest" banners above canonical role text.
 if(/(?:LATEST USER-APPROVED|MOST RECENT USER LOCK|HISTORICAL [0-9]{1,2} OCT|PREVIOUS MATERIAL BASELINE|CURRENT NEXT-TICKET AUTHORITY|SUPERSEDED BY LATER)/i.test(head))fail(p,'historical competing authority at top of active file');
 if(/\b(?:Workflow B\s*[-—:]|two (?:authorized|normal|active) workflows|Codex local as default)/i.test(body))fail(p,'forbidden alternate workflow in active contract');
 const lines=body.split('\n');
 for(let i=0;i<lines.length;i++){
  const line=lines[i];
  if(/(?:Vercel Sandbox|feature branch|pull request|\bPR\b)/i.test(line)
   && /\b(?:use|create|launch|start|require|switch to|perform|develop in)\b/i.test(line)
   && !/\b(?:never|no|don't|do not|prohibit|forbid|reject|without|anti.pattern|avoid)\b/i.test(line)){
   fail(p,'line '+(i+1)+' may authorize a forbidden development route');
  }
 }
}
const fm=/^---\n([\s\S]*?)\n---\n/;
for(const p of canonical){
 if(!existsSync(p))continue;
 const body=read(p),m=fm.exec(body);
 if(!m||!/^name:/m.test(m[1])||!/^description:/m.test(m[1]))fail(p,'invalid YAML frontmatter');
 const sections=p.includes('/agents/')?['## Activation','## Scope and tools','## Inputs and outputs','## Hard stops','## Evidence']:['## Trigger','## Prerequisites','## Procedure','## Output','## Acceptance','## Recovery','## Anti-pattern','## Example'];
 for(const h of sections)if(!body.includes(h))fail(p,'missing '+h);
 const mirror=p.replace('.agents/','.claude/');
 if(!existsSync(mirror)||read(mirror)!==body)fail(mirror,'generated mirror drift');
 if(/\n## 2026-10-\d\d/.test(body))fail(p,'dated competing instruction block inside canonical skill/role');
}
if(existsSync('docs/ACTIVE_ENGINEERING_CONTRACT.md')){
 const c=read('docs/ACTIVE_ENGINEERING_CONTRACT.md');
 for(const term of ['single source of truth','ONE guarded','Vercel Sandbox','matte','glass','chart','Carbohydrates','37','fitmacros-prod','8 canonical','17 canonical']){
  if(!c.toLowerCase().includes(term.toLowerCase()))fail('docs/ACTIVE_ENGINEERING_CONTRACT.md','missing '+term);
 }
}
if(existsSync('AGENTS.md')){
 const body=read('AGENTS.md');
 const link=/\]\(([^)]+)\)/g;let m;
 while((m=link.exec(body))){
  const linkPath=m[1].split('#')[0];
  if(linkPath&&!linkPath.includes('://')&&!existsSync(path.resolve(path.dirname('AGENTS.md'),decodeURIComponent(linkPath))))fail('AGENTS.md','broken link '+linkPath);
 }
}
if(errors.length){console.error('FAIL governance/workflow consistency\n'+errors.map(x=>'- '+x).join('\n'));process.exit(1)}
console.log('PASS exclusive WORKFLOW_A_STRICT_DIRECT_MAIN, 8 agents, 17 skills, 25 exact mirrors, active authority, no forbidden routes');
