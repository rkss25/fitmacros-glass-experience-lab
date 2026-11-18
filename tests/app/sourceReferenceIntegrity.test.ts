import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';

/** Catch orphaned source references before an old source-contract test can
 * demand restoration of a retired native route, module or fallback.
 * Only literal file reads are inspected; intentional existsSync absence
 * checks and dynamic domain fixtures are not source dependencies.
 */
test('static source reads in app contract tests resolve to tracked paths',()=>{
 const directory='tests/app';
 const reads=/\b(?:readFileSync|src|source|code)\(\s*['"]([^'"]+)['"]/g;
 const sourcePath=/^(?:app\/|src\/|ios\/|modules\/|scripts\/|docs\/|tests\/|package\.json$|app\.json$|tsconfig\.json$)/;
 for(const file of readdirSync(directory).filter(name=>name.endsWith('.test.ts'))){
  const body=readFileSync(join(directory,file),'utf8');
  for(const match of body.matchAll(reads)){
   const referenced=match[1];
   if(!referenced||!sourcePath.test(referenced))continue;
   assert.ok(existsSync(referenced),file+' reads missing source: '+referenced);
  }
 }
});

test('navigation source contracts reference the current native Search-role route',()=>{
 const tabs=readFileSync('app/(main)/_layout.ios.tsx','utf8');
 const tabRoute=readFileSync('app/(main)/log/index.tsx','utf8');
 const directRoute=readFileSync('app/log-entry.tsx','utf8');
 const tabLayout=readFileSync('app/(main)/log/_layout.tsx','utf8');
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus" selectedColor=\{nativeAccent\} renderingMode="template"\/>/);
 assert.doesNotMatch(tabs,/disableAutomaticSearchActivation/);
 assert.match(tabRoute,/from '..\/..\/..\/src\/ui\/LogFoodScreen'/);
 assert.match(directRoute,/from '..\/src\/ui\/LogFoodScreen'/);
 assert.match(tabLayout,/<Slot\/>/);
 assert.doesNotMatch(tabLayout,/<Stack.SearchBar/);
});
