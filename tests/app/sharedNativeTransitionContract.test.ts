import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('one root navigator owns appearance-matched native scene backgrounds',()=>{
 const root=source('app/_layout.tsx');
 const palette=source('src/ui/tokens.ts');
 assert.match(root,/import \{DarkTheme,DefaultTheme,Stack,ThemeProvider\} from 'expo-router'/);
 assert.match(root,/navigationSurface=navigationCanvasColor\(isDark\)/);
 assert.match(root,/<ThemeProvider value=\{navigationTheme\}>/);
 assert.match(root,/background:navigationSurface,card:navigationSurface/);
 assert.match(root,/contentStyle:\{backgroundColor:navigationSurface\}/);
 assert.match(palette,/export function navigationCanvasColor\(dark:boolean\)\{return dark\?DARK\.canvas:LIGHT\.canvas;\}/);
 assert.doesNotMatch(root,/contentStyle:\{backgroundColor:isDark\?/);
});
test('every secondary route inherits a single Stack push preset, while main tabs remain native',()=>{
 const root=source('app/_layout.tsx'),motion=source('src/ui/interactionMotion.ts');
 assert.match(root,/screenOptions=\{\{headerShown:false,\.\.\.transitions\.detailPage,/);
 assert.match(root,/<Stack.Screen name="\(main\)" options=\{transitions\.tabRoot\}\/>/);
 assert.match(motion,/tabRoot:\{animation:'none' as const\}/);
 assert.match(motion,/detailPage:Platform.OS==='ios'\?/);
 assert.match(motion,/animation:'simple_push' as const,animationDuration:290/);
 const screens=[...root.matchAll(/<Stack.Screen name="([^"]+)"([^>]*)\/>/g)];
 assert.ok(screens.length>=16,'expected canonical registered secondary destinations');
 for(const [,name,options] of screens){
  if(name==='(main)'||name==='log-entry')continue;
  assert.ok(options!==undefined,'registered screen must contain the captured attribute group');
  assert.doesNotMatch(options,/animation:|options=/,'secondary screen '+name+' must inherit root shared preset');
 }
 assert.match(root,/<Stack.Screen name="log-entry" options=\{\{animation:'none',gestureEnabled:false\}\}\/>/);
});
test('Search-role Plus trial routes through the shared fixed-modal recovery path',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 const log=source('src/ui/LoggingModal.tsx');
 assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','outlook','library','log']);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search" accessibilityLabel="Log Food"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus"\/>/);
 assert.doesNotMatch(tabs,/role="prominent"|prominent disabled|setBottomTaskTabHidden|bottomTaskTabChromeHidden/);
 assert.match(source('app/(main)/log/index.tsx'),/return null/);
 assert.doesNotMatch(tabs,/listeners=\{\{tabPress:\(\)=>logging.open\(\)\}\}/);
 assert.doesNotMatch(log,/router.navigate\(lastMainRoute\)|router.push\('\/log-entry'\)/);
 assert.match(log,/testID="log-food-fixed-modal"/);
 assert.match(log,/router\.replace\(restoreMainRoute\(lastMainRoute,diary\.getSnapshot\(\)\)\)/);
 assert.match(log,/if\(legacyPending\.current\)\{legacyPending\.current=false;start\(\);\}/);
 assert.match(source('app/log-entry.tsx'),/return null/);
});
