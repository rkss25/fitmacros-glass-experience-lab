import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
const git = (...args) => execFileSync('git',args,{encoding:'utf8'}).trim();
const paths = git('ls-files').split('\n').filter(Boolean).sort();
const inventory = {
  repository: git('remote','get-url','origin'),
  sha: git('rev-parse','HEAD'),
  branch: git('branch','--show-current'),
  trackedCount: paths.length,
  paths: paths.map(p=>({ path:p, category:p.startsWith('docs/')?'documentation':p.startsWith('.agents/')?'canonical-agent-source':p.startsWith('.claude/')?'generated-agent-adapter':p.startsWith('scripts/')?'validation-script':p.startsWith('.github/')?'ci':'repo-foundation'})),
  status:git('status','--porcelain'),
  hasApp: existsSync('app') || existsSync('src'),
  expoDependency: existsSync('package.json') && Boolean(JSON.parse(readFileSync('package.json','utf8')).dependencies?.expo)
};
console.log(process.argv.includes('--json')?JSON.stringify(inventory,null,2):
  'HEAD '+inventory.sha+' branch '+inventory.branch+'\nTracked files '+inventory.trackedCount+'\nApp source present: '+inventory.hasApp+'\nWorking tree: '+(inventory.status||'clean')+'\n'+paths.join('\n'));
