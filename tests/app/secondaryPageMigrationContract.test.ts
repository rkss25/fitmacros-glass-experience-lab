import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('secondary destination links reuse canonical grouped list roles without a second press renderer',()=>{
 const settings=src('src/ui/SettingsPage.tsx');
 const list=src('src/ui/SharedList.tsx');
 const pages=src('app/pages.tsx');
 assert.match(settings,/return <ListRow label=\{title\} index=\{index\} density="compact"/);
 assert.doesNotMatch(settings,/<MatteAction|<Pressable/);
 assert.match(list,/export function ListRow/);
 assert.match(list,/ChevronRight size=\{19\}/);
 assert.match(pages,/items.map\(\(item,index\)=><SettingsNavigationRow/);
 assert.match(pages,/onPress=\{\(\)=>router.push\(item.route\)\}/);
 for(const destination of ['/today','/insights','/library','/outlook'])
  assert.ok(pages.includes("route:'"+destination+"'"),destination);
});

test('unfinished static pages retain their product contract and adopt existing appearance ownership',()=>{
 for(const path of ['app/about.tsx','app/resources.tsx']){
  const code=src(path);
  assert.match(code,/useAppearance\(\)/,path);
  assert.match(code,/<SettingsCard /,path);
 }
 assert.match(src('app/resources.tsx'),/No support service or documentation link is implied/);
 assert.match(src('app/about.tsx'),/not your production account/);
 const simulator=src('app/simulator.tsx');
 assert.match(simulator,/\.\.\.flatCardSurface,borderRadius:radii\.panel,padding:spacing\.lg/);
 assert.match(simulator,/exportSimulatorPdf/);
 assert.doesNotMatch(simulator,/backgroundColor:cardFill/);
});
test('secondary Settings preserves one shared navigation/list owner and does not create a duplicate modal',()=>{
 const settings=src('src/ui/SettingsPage.tsx');
 const more=src('src/ui/MoreSheetContent.tsx');
 const route=src('app/settings-hub.tsx');
 assert.match(settings,/<ListRow label=\{title\}/);
 assert.match(more,/<ListRow/);
 assert.match(route,/<MoreSheetContent onNavigate=\{navigate\}\/>/);
 assert.match(route,/<NativeGroupedList sections=\{moreNavigationSections.map/);
 assert.doesNotMatch(settings,/useMattePress|usePressPop|<GlassSurface/);
});
