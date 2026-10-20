import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const pkg=JSON.parse(readFileSync('package.json','utf8'));
const app=existsSync('app') || existsSync('src');
if (!app) {
  if (pkg.dependencies?.expo) throw new Error('Expo dependency without app source: inspect repository');
  console.log('NOT APPLICABLE: Expo app absent in Phase 0; web export, lint/types and native runtime NOT TESTED');
} else {
  if (!pkg.dependencies?.expo || !pkg.dependencies?.['expo-router'] || !pkg.dependencies?.['react-native']) throw new Error('App source requires Expo, Expo Router and React Native');
  for (const name of ['lint','typecheck','test:app','build:web','expo:deps:check']) {
    if(!pkg.scripts?.[name]) throw new Error('Missing required app gate: '+name);
    console.log('Running '+name);
    execFileSync('npm',['run',name],{stdio:'inherit'});
  }
  console.log('PASS configured Expo app gates; native runtime and rendered QA require separate evidence');
}
