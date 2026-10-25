import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
const must = (ok, why) => { if (!ok) throw new Error(why); };
const read = (p) => readFileSync(p, 'utf8');
const roles = ['01-orchestrator','02-experience','03-design-system','04-cross-platform','05-domain-data','06-backend-security','07-independent-qa','08-repository-release'];
const skills = ['repo-audit-and-cleanup','project-memory-and-handoff','architecture-and-typescript','apple-hig-ux','design-system-and-visual-craft','adaptive-cross-platform-ui','auth-and-onboarding-flows','nutrition-and-food-logging','firebase-sync-security','food-catalog-and-ai-boundaries','native-integrations','visual-accessibility-functional-qa','performance-cost-and-reliability','github-direct-main-delivery','github-connected-local-delivery','fitmacros-development-alignment','fitmacros-incremental-delivery','incident-debug-and-recovery','icon-system-design','liquid-glass'];
export function frontmatter(s) {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(s);
  if (!match) throw new Error('Missing YAML frontmatter');
  const entries = Object.fromEntries(match[1].split('\n').filter(l=>/^[a-z][a-z-]*:/.test(l)).map(l=>{const idx=l.indexOf(':');return [l.slice(0,idx),l.slice(idx+1).trim()]}));
  must(Boolean(entries.name && entries.description), 'Agent/skill frontmatter requires name and description');
  return entries;
}
function main() {
  must(readdirSync('.agents/agents').filter(x=>x.endsWith('.md')).length===8,'Exactly eight canonical role files required');
  must(readdirSync('.agents/skills',{withFileTypes:true}).filter(x=>x.isDirectory()).length===20,'Exactly twenty canonical skill directories required');
  for (const role of roles) {
    const src='.agents/agents/'+role+'.md';
    must(existsSync(src), 'Missing '+src);
    const a=read(src), fm=frontmatter(a);
    must(fm.name==='fitmacros-'+role.replace(/^\d+-/,'') || fm.name===role,'Agent name mismatch '+role);
    for(const section of ['## Activation','## Scope and tools','## Inputs and outputs','## Hard stops','## Evidence']) must(a.includes(section),role+' lacks '+section);
    must(fm.tools,'Missing real tools frontmatter '+role);
  }
  for(const skill of skills) {
    const file='.agents/skills/'+skill+'/SKILL.md';
    must(existsSync(file),'Missing '+file);
    const s=read(file),fm=frontmatter(s);
    must(fm.name===skill,'Skill name mismatch '+skill);
    // The two unmodified production skills have native upstream section shapes.
    // verify-workflow-contract.mjs independently enforces their exact Git blob hashes.
    if(!['github-direct-main-delivery','github-connected-local-delivery'].includes(skill)){
      for(const section of ['## Trigger','## Prerequisites','## Procedure','## Output','## Acceptance','## Recovery','## Anti-pattern','## Example']) must(s.includes(section),skill+' lacks '+section);
    }
  }
  for(const file of ['AGENTS.md','README.md','docs/PRODUCT_CONTRACT.md','docs/HANDOFF.md','docs/ARCHITECTURE.md','docs/DECISIONS.md','docs/QUALITY_GATES.md','docs/CURRENT_STATE.md']) must(existsSync(file),'Missing '+file);
  for(const p of ['AGENTS.md','README.md','docs/PRODUCT_CONTRACT.md']) {
    const txt=read(p); const pattern=/\]\(([^)]+)\)/g; let m;
    while((m=pattern.exec(txt))) {
      const url=m[1].split('#')[0];
      if (!url||url.includes('://')||url.startsWith('mailto:')) continue;
      must(existsSync(path.resolve(path.dirname(p),decodeURIComponent(url))),p+' broken link: '+url);
    }
  }
  for (const p of ['AGENTS.md','README.md']) must(!/design discussion repository|no app implementation has been approved|design and discussion only/i.test(read(p)),'Stale design-only prohibition in '+p);
  must(!existsSync('.claude'),'Unwanted Claude mirror reintroduced');
  must(!existsSync('scripts/sync-agent-adapters.mjs'),'Obsolete Claude sync generator reintroduced');
  must(!existsSync('.agents/skills/git-main-vercel-release'),'Competing release skill reintroduced');
  must(!('agents:sync' in JSON.parse(read('package.json')).scripts),'Obsolete agents:sync npm command reintroduced');
  for(const file of ['docs/dev-rule/engineering-constitution.md',
    '.agents/skills/fitmacros-development-alignment/SKILL.md',
    '.agents/skills/fitmacros-incremental-delivery/SKILL.md',
    '.agents/skills/github-direct-main-delivery/SKILL.md',
    '.agents/skills/github-connected-local-delivery/SKILL.md']) must(existsSync(file),'Missing exact upstream skill prerequisite: '+file);
  console.log('PASS 8 agents, 20 canonical skills, both upstream skill paths, links, prerequisites and no Claude mirrors or competing release skill');
}
if(process.argv[1] && path.resolve(process.argv[1])===path.resolve('scripts/verify-agent-system.mjs')) { try{ main(); }catch(e){ console.error('FAIL '+e.message);process.exit(1); } }
