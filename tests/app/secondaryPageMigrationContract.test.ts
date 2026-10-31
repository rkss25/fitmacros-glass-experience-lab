import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('secondary destination links have a single interaction owner without unauthorized fill',()=>{
 const settings=src('src/ui/SettingsPage.tsx');
 assert.match(settings,/export function SettingsNavigationRow/);
 assert.match(settings,/<MatteAction kind="row" immediate label=\{title\} onPress=\{onPress\}/);
 assert.doesNotMatch(settings,/feedback="darken"|feedback="lighten"/);
 assert.match(settings,/<ChevronRight size=\{18\} color=\{colors\.quiet\}\/>/);
 const pages=src('app/pages.tsx');
 assert.match(pages,/<SettingsNavigationRow key=\{x\.route\} title=\{x\.title\}/);
 assert.match(pages,/onPress=\{\(\)=>router\.push\(x\.route\)\}/);
 assert.doesNotMatch(pages,/<Button\b|kind="secondary"/);
 for(const destination of ['/today','/insights','/library','/simulator']){
  assert.ok(pages.includes("route:'"+destination+"'"),destination);
 }
});
test('unfinished static pages retain their product contract and adopt existing appearance ownership',()=>{
 for(const path of ['app/about.tsx','app/resources.tsx']){
  const code=src(path);
  assert.match(code,/useAppearance\(\)/,path);
  assert.match(code,/<SettingsCard /,path);
 }
 assert.match(src('app/resources.tsx'),/No support service or documentation link is implied/);
 assert.match(src('app/about.tsx'),/not your production account/);
 const simulator=src('app/(main)/simulator.tsx');
 assert.match(simulator,/\.\.\.flatCardSurface,borderRadius:26,padding:spacing\.xl/);
 assert.doesNotMatch(simulator,/backgroundColor:cardFill/);
 assert.match(simulator,/Scenario editing and projections are not connected in this demo/);
});
test('protected navigation/modal/glass contracts remain distinct from secondary-page link semantics',()=>{
 const settings=src('src/ui/SettingsPage.tsx');
 const more=src('src/ui/MoreSheet.tsx');
 assert.match(settings,/kind="row" immediate label=\{title\}/);
 assert.match(more,/kind="row" surface="modal-card" feedback="darken"/);
 assert.match(more,/<FixedModal visible=\{visible\} title="More"/);
 assert.doesNotMatch(settings,/useMattePress|usePressPop|<GlassSurface/);
});
