import { execFileSync } from 'node:child_process';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
function enforce(ok,msg){if(!ok) throw new Error(msg)}
try {
  const branch=git('branch','--show-current'),origin=git('remote','get-url','origin'),sha=git('rev-parse','HEAD');
  enforce(branch==='main','Release preflight must target main; got '+branch);
  enforce(/(?:github\.com[:/]rkss25\/fitmacros-glass-experience-lab)(?:\.git)?$/.test(origin),'Release origin must be Lab, not production: '+origin);
  enforce(!git('status','--porcelain'),'Working tree has uncommitted files');
  if(process.argv.includes('--remote')){
    const result=git('ls-remote','origin','refs/heads/main').split(/\s+/)[0];
    enforce(result===sha,'Remote main differs; re-fetch and reconcile without force push: '+result);
  }
  console.log('PASS Lab release preflight HEAD='+sha+' branch=main'+(process.argv.includes('--remote')?' remote matched':' remote NOT TESTED'));
} catch(e) { console.error('BLOCKED '+e.message);process.exit(1); }
