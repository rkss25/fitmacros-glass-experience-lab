import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const pkg=JSON.parse(readFileSync('package.json','utf8'));
const app=existsSync('app') || existsSync('src');
if (!app) {
  if (pkg.dependencies?.expo) throw new Error('Expo dependency without app source: inspect repository');
  console.log('NOT APPLICABLE: Expo app absent in Phase 0; iOS JS bundle, lint/types and native runtime NOT TESTED');
} else {
  if (!pkg.dependencies?.expo || !pkg.dependencies?.['expo-router'] || !pkg.dependencies?.['react-native']) throw new Error('App source requires Expo, Expo Router and React Native');
  for (const name of ['lint','typecheck','test:ios:core','ios:bundle','expo:deps:check']) {
    if(!pkg.scripts?.[name]) throw new Error('Missing required app gate: '+name);
    console.log('Running '+name);
    execFileSync('npm',['run',name],{stdio:'inherit'});
  }
  console.log('PASS iOS JS bundle gating; Xcode/native rendering remains separate and NOT TESTED');
}
