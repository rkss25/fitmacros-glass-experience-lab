// User-authorized narrow exception to the hosted-runner prohibition, 26 November 2026.
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
const folder='.github/workflows';
const name='curated-catalog-acquisition.yml';
// Any modification to the approved workflow requires deliberate review of the runner/cost policy.
const approved='759e71f0e1f0fdd0d03114587336c3d6a4473810';
export function catalogWorkflowIssues({exists=existsSync,read=p=>readFileSync(p,'utf8'),list=p=>readdirSync(p)}={}){
 if(!exists(folder))return [];
 const entries=list(folder);
 const issues=entries.filter(n=>n!==name).map(n=>'GitHub Actions are deliberately disabled except for the approved catalog acquisition: '+n);
 if(entries.includes(name)){
  const p=folder+'/'+name;
  try{
   const content=read(p);
   const sha=createHash('sha1').update('blob '+Buffer.byteLength(content,'utf8')+'\0').update(content,'utf8').digest('hex');
   if(sha!==approved)issues.push('Unreviewed catalog acquisition workflow change: '+p);
  }catch(e){issues.push('Unreadable catalog acquisition workflow: '+p);}
 }
 return issues;
}
