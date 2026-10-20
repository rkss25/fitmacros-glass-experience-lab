import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const app=existsSync('app') || existsSync('src');
if(!app) { console.log('NOT APPLICABLE: Phase 0 has no deployable app; Vercel project/linkage NOT TESTED'); process.exit(0); }
function requireEnv(k){const value=process.env[k];if(!value) throw new Error('Missing '+k+'; deployment unverified');return value}
try {
  const sha=git('rev-parse','HEAD'),project=requireEnv('LAB_VERCEL_PROJECT_ID'),team=requireEnv('LAB_VERCEL_TEAM_ID'),token=requireEnv('VERCEL_TOKEN'),url=new URL(requireEnv('LAB_DEPLOYMENT_URL'));
  if(!/^fitmacros-glass-experience-[a-z0-9-]+\.vercel\.app$/.test(url.hostname) && url.hostname!=='fitmacros-glass-experience-lab.vercel.app') throw new Error('Not an approved Lab Vercel host');
  const auth={Authorization:'Bearer '+token};
  const q=new URL('https://api.vercel.com/v6/deployments');q.searchParams.set('projectId',project);q.searchParams.set('teamId',team);q.searchParams.set('limit','20');q.searchParams.set('sha',sha);
  const response=await fetch(q,{headers:auth,signal:AbortSignal.timeout(15000)});
  if(!response.ok) throw new Error('Vercel authorization/deployment query HTTP '+response.status);
  const data=await response.json();
  const matching=(data.deployments||[]).find(d=>d.readyState==='READY' && (d.meta?.githubCommitSha===sha || d.gitSource?.sha===sha));
  if(!matching) throw new Error('No READY Vercel deployment linked to exact commit '+sha);
  if(matching.projectId && matching.projectId!==project) throw new Error('Deployment project mismatch');
  for(const route of ['/','/login','/onboarding','/food-log']){
    const r=await fetch(new URL(route,url),{redirect:'follow',signal:AbortSignal.timeout(15000)});
    if(!r.ok) throw new Error('Route '+route+' HTTP '+r.status);
    const body=await r.text();
    if(!body.includes('<html') && !body.includes('<!DOCTYPE')) throw new Error('Route '+route+' not HTML');
  }
  console.log('PASS verified READY deployment for '+sha+' and Lab routes at '+url.origin);
} catch(e){console.error('BLOCKED deployment verification: '+e.message);process.exit(1)}
