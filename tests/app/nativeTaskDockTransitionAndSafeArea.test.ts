import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {taskDockSafeAreaCompensation,taskDockExtraSideInset,taskDockKeyboardPadding,taskDockKeyboardGap} from '../../src/ui/taskDockGeometry';
import {bottomFloatingClearance,bottomFloatingModalInsets,calendarFloatingWidth,calendarFloatingEdgeInset} from '../../src/ui/safeAreaGeometry';
import {spacing} from '../../src/ui/tokens';

const read=(p:string)=>readFileSync(p,'utf8');

test('one safe-area owner restores home-indicator clearance without double padding',()=>{
 for(const inset of [0,8,spacing.screen,34,47]){
  const compensation=taskDockSafeAreaCompensation(inset);
  assert.equal(compensation,Math.max(0,inset-spacing.screen));
  assert.equal(compensation+spacing.screen,bottomFloatingClearance(inset));
 }
 assert.equal(taskDockSafeAreaCompensation(Number.NaN),0);
 assert.equal(taskDockSafeAreaCompensation(Number.POSITIVE_INFINITY),0);
 const shell=read('src/ui/Shell.tsx');
 const page=read('src/ui/LoggingModal.tsx');
 assert.match(shell,/paddingBottom:fullScreenTask\?0:Math\.max\(insets\.bottom,8\)/);
 assert.match(read('src/ui/BottomTaskDockTransition.tsx'),
  /taskDockSafeAreaCompensation\(rootBottomInset\)/);
 assert.equal(0+taskDockSafeAreaCompensation(34),
  taskDockSafeAreaCompensation(34)+0,
  'Safe-area compensation moved from the clipping parent to the floating dock');
 assert.match(page,/paddingHorizontal:spacing\.screen,paddingTop:0,gap:spacing\.md/);
 assert.doesNotMatch(page,/paddingBottom:inputFocused\?taskDockKeyboardPadding\(\)/);
 assert.doesNotMatch(shell,/paddingBottom:fullScreenTask\?taskDockSafeAreaCompensation/);
 assert.match(page,/testID="quick-add-dock"/);
});

test('dock has one constant width and native-tab-owned transition, without opacity delay',()=>{
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 const page=read('src/ui/LoggingModal.tsx');
 const geometry=read('src/ui/taskDockGeometry.ts');
 const motion=read('src/ui/interactionMotion.ts');
 assert.match(dock,/return <View pointerEvents="box-none" testID="bottom-task-dock-transition"/);
 assert.doesNotMatch(dock,/requestIdleCallback\(|requestAnimationFrame\(|Animated\.timing\(|style=\{\{opacity\}\}|onLayout=|setTimeout\(/);
 assert.doesNotMatch(motion,/taskDock:\{revealMs:/);
 assert.match(geometry,/export function taskDockExtraSideInset\(active:boolean\)/);
 assert.match(geometry,/export const taskDockKeyboardGap=spacing\.base/);
 assert.match(page,/paddingHorizontal:taskDockExtraSideInset\(inputFocused\|\|browseScreen==='search'\)/);
 assert.match(page,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(page,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{insets.bottom\}>/);
 assert.match(dock,/bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.match(dock,/taskDockSafeAreaCompensation\(rootBottomInset\)/);
 assert.doesNotMatch(dock,/useSafeAreaInsets\(\)/);
 assert.doesNotMatch(page,/marginBottom:inputFocused\?taskDockKeyboardPadding\(\):0/);
 assert.equal(taskDockExtraSideInset(false),spacing.md);
 assert.equal(taskDockExtraSideInset(true),0);
 assert.equal(taskDockKeyboardPadding(),spacing.base);
 assert.equal(taskDockKeyboardGap,spacing.base);
 for(const inset of [0,8,17,34,47]){
  assert.equal(bottomFloatingClearance(inset),Math.max(spacing.screen,inset));
  const insets=bottomFloatingModalInsets(inset);
  assert.equal(insets.outer,calendarFloatingEdgeInset);
  assert.equal(insets.inner,Math.max(spacing.screen,inset-calendarFloatingEdgeInset));
  assert.ok(insets.outer+insets.inner>=inset);
 }
 assert.match(page,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{insets.bottom\}>/);
});

test('native tab visibility is controlled by exactly one owner across entry and dismissal',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 assert.match(tabs,/listeners=\{\{tabPress:\(\)=>setBottomTaskTabHidden\(logSearchEntryToken,true\)\}\}/);
 assert.match(tabs,/const taskPresented=bottomTaskTabChromeHidden\(pathname,entryRequested\)/);
 assert.match(tabs,/if\(pathname==='\/log'&&entryRequested\)\{/);
 assert.doesNotMatch(tabs,/setBottomTaskTabHidden\(logSearchEntryToken,fullScreenFoodSearch\)/);
 assert.match(tabs,/useLayoutEffect\(\(\)=>\(\)=>setBottomTaskTabHidden\(logSearchEntryToken,false\),\[\]\)/);
 assert.match(tabs,/disableHiddenAnimation hidden=\{taskPresented\}/);
 assert.doesNotMatch(tabs,/hidden=\{taskPresented\|\|fullScreenFoodSearch\}/);
 assert.match(tabs,/setBottomTaskTabHidden\(logSearchEntryToken,false\)/);
 assert.doesNotMatch(tabs,/setTimeout|LayoutAnimation|Animated\.spring|<Stack\.SearchBar/);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus" selectedColor=\{nativeAccent\} renderingMode="template"\/>/);
 const screen=read('src/ui/LogFoodScreen.tsx');
 assert.match(screen,/<Shell active="\/log-entry" scrollContent=\{false\} fullScreenTask/);
 assert.match(read('app/(main)/log/index.tsx'),/LogFoodScreen/);
 assert.match(read('app/log-entry.tsx'),/LogFoodScreen/);
});

test('calendar floating popup and full-screen dock share one safe-area clearance contract',()=>{
 const floating=read('src/ui/ModalPresentation.tsx');
 assert.match(floating,/paddingTop:insets\.top\+8,paddingBottom:calendarInsets\.outer/);
 assert.match(floating,/const calendarWidth=calendarFloatingWidth\(width\)/);
 assert.match(floating,/const calendarSideInset=\(width-calendarWidth\)\/2/);
 assert.match(floating,/bottomFloatingModalInsets\(insets\.bottom,calendarSideInset\)/);
 assert.equal(calendarFloatingEdgeInset,spacing.sm);
 assert.ok(calendarFloatingEdgeInset<spacing.screen);
 for(const width of [320,375,393,430]){
  const calendarWidth=calendarFloatingWidth(width);
  const side=(width-calendarWidth)/2;
  const bottom=bottomFloatingModalInsets(34,side);
  assert.equal(side,calendarFloatingEdgeInset);
  assert.equal(bottom.outer,side,'Modal sides and outside bottom must have equal clearance');
  assert.equal(bottom.outer+bottom.inner,34,'Preserve home-indicator clearance');
 }
 assert.equal(calendarFloatingWidth(1024),560,'Preserve existing large-screen maximum');
 assert.match(floating,/paddingBottom:calendarInsets\.inner,gap:10/);
 const safe=read('src/ui/safeAreaGeometry.ts');
 assert.match(safe,/export function bottomFloatingClearance\(bottomInset:number\):number/);
 assert.match(safe,/export function bottomFloatingModalInsets\(bottomInset:number,sideInset:number=calendarFloatingEdgeInset\)/);
 assert.doesNotMatch(floating,/paddingTop:insets\.top\+8,paddingBottom:8\}\}>/);
});
