import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {taskDockSafeAreaCompensation} from '../../src/ui/taskDockGeometry';
import {spacing} from '../../src/ui/tokens';

const read=(p:string)=>readFileSync(p,'utf8');

test('one safe-area owner restores home-indicator clearance without double padding',()=>{
 for(const inset of [0,8,spacing.screen,34,47]){
  const compensation=taskDockSafeAreaCompensation(inset);
  assert.equal(compensation,Math.max(0,inset-spacing.screen));
  assert.equal(compensation+spacing.screen,Math.max(inset,spacing.screen));
 }
 assert.equal(taskDockSafeAreaCompensation(Number.NaN),0);
 assert.equal(taskDockSafeAreaCompensation(Number.POSITIVE_INFINITY),0);
 const shell=read('src/ui/Shell.tsx');
 const page=read('src/ui/LoggingModal.tsx');
 assert.match(shell,/paddingBottom:fullScreenTask\?taskDockSafeAreaCompensation\(insets\.bottom\):Math\.max\(insets\.bottom,8\)/);
 assert.match(page,/paddingHorizontal:spacing\.screen,paddingTop:spacing\.sm,\s*paddingBottom:spacing\.screen,gap:spacing\.md/);
 assert.doesNotMatch(shell,/paddingBottom:fullScreenTask\?0:/);
 assert.match(page,/testID="quick-add-dock"/);
});

test('one shared post-navigation dock reveal cannot compete with tab-bar or keyboard positioning',()=>{
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 const page=read('src/ui/LoggingModal.tsx');
 const motion=read('src/ui/interactionMotion.ts');
 assert.match(dock,/requestIdleCallback/);
 assert.match(dock,/onLayout=\{scheduleReveal\}/);
 assert.doesNotMatch(dock,/InteractionManager\.runAfterInteractions/);
 assert.match(dock,/requestAnimationFrame/);
 assert.match(dock,/useReducedMotion\(\)/);
 assert.match(dock,/fromNativeSearchTab=Platform\.OS==='ios'&&pathname==='\/log'/);
 assert.match(dock,/Animated\.timing\(opacity,/);
 assert.match(dock,/useNativeDriver:true/);
 assert.match(dock,/transitions\.taskDock\.revealMs/);
 assert.match(dock,/return <Animated\.View testID="bottom-task-dock-transition" style=\{\{opacity\}\}>/);
 assert.match(motion,/taskDock:\{revealMs:145\}/);
 assert.match(page,/<BottomTaskDockTransition>/);
 assert.match(page,/<\/BottomTaskDockTransition>/);
 assert.doesNotMatch(dock,/translateY|translateX|scale|setTimeout|position:'absolute'|paddingBottom:/);
});

test('native tab visibility is controlled by exactly one owner across entry and dismissal',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 assert.match(tabs,/listeners=\{\{tabPress:\(\)=>setBottomTaskTabHidden\(logSearchEntryToken,true\)\}\}/);
 assert.match(tabs,/setBottomTaskTabHidden\(logSearchEntryToken,fullScreenFoodSearch\)/);
 assert.match(tabs,/useLayoutEffect\(\(\)=>\(\)=>setBottomTaskTabHidden\(logSearchEntryToken,false\),\[\]\)/);
 assert.match(tabs,/disableHiddenAnimation hidden=\{taskPresented\}/);
 assert.doesNotMatch(tabs,/hidden=\{taskPresented\|\|fullScreenFoodSearch\}/);
 assert.doesNotMatch(tabs,/setTimeout|LayoutAnimation|Animated\.spring|<Stack\.SearchBar/);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus" selectedColor=\{nativeAccent\} renderingMode="template"\/>/);
 const screen=read('src/ui/LogFoodScreen.tsx');
 assert.match(screen,/<Shell active="\/log-entry" scrollContent=\{false\} fullScreenTask/);
 assert.match(read('app/(main)/log/index.tsx'),/LogFoodScreen/);
 assert.match(read('app/log-entry.tsx'),/LogFoodScreen/);
});
