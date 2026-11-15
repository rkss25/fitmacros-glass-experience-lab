import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('browser and E2E scenarios use one frozen test clock, not the Node/CI wall clock',()=>{
 const fixture=src('tests/browser/support/fixtures.ts');
 assert.match(fixture,/export const BROWSER_CLOCK_ISO='2026-10-22T12:00:00\.000Z'/);
 assert.match(fixture,/export const BROWSER_FIXED_DAY=BROWSER_CLOCK_ISO\.slice\(0,10\)/);
 assert.match(fixture,/export function fixedBrowserDayOffset\(days:number\):string/);
 assert.match(fixture,/await page\.clock\.install\(\{time:new Date\(BROWSER_CLOCK_ISO\)\}\)/);
 // Calendar-specific October/November assertions are intentional: the browser
 // clock is fixed. Host-derived expectations would break the controlled fixtures.
 for(const dir of ['tests/browser','tests/e2e']){
  for(const file of readdirSync(dir).filter(f=>f.endsWith('.spec.ts'))){
   const contents=src(dir+'/'+file);
   assert.doesNotMatch(contents,/\bdateKey\s*\(\s*\)|\bnew\s+Date\s*\(\s*\)/,
    dir+'/'+file+' derives expected application dates from the unfrozen runner clock');
  }
 }
});

test('history Move regression targets an actual generated ID on the same frozen date',()=>{
 const t=src('tests/browser/rh0-diary-durability.spec.ts');
 assert.match(t,/const source=fixedBrowserDayOffset\(-12\)/);
 assert.match(t,/const destination=fixedBrowserDayOffset\(-11\)/);
 assert.match(t,/const historicalId='meal-entry-demo-history-12-0'/);
 assert.match(t,/getByTestId\(historicalId\)/);
 assert.doesNotMatch(t,/getByRole\('button',\{name:\/\^Edit \/\}\)\.first\(\)/);
 const history=src('src/data/demoHistory.ts');
 assert.match(history,/for\(let daysBack=364;daysBack>=1;daysBack--\)/);
 assert.match(history,/\bdaysBack\*100\+m/);
 assert.match(history,/'demo-history-'\+daysBack\+'-'\+m/);
});

test('Food Details date picker and current title match the real editor and browser clock',()=>{
 const t=src('tests/browser/today-revision.spec.ts');
 const editor=src('src/ui/FoodDetailsSheet.tsx');
 assert.match(editor,/visible title="Edit Food"/);
 assert.match(t,/getByText\('Edit Food',\{exact:true\}\)/);
 assert.doesNotMatch(t,/getByText\('Food Details'\)/);
 assert.match(t,/const previous=fixedBrowserDayOffset\(-1\)/);
 assert.match(t,/page\.goto\('\/today\?day='\+BROWSER_FIXED_DAY\)/);
 assert.match(t,/new Date\(BROWSER_FIXED_DAY\+'T12:00:00Z'\)\.toLocaleDateString/);
});
