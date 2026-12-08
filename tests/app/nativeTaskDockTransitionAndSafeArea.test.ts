import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {taskDockSafeAreaCompensation,taskDockExtraSideInset,taskDockKeyboardPadding,taskDockKeyboardGap,taskDockBottomClearance} from '../../src/ui/taskDockGeometry';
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
 assert.match(shell,/paddingBottom:nativeDockOwnsBottomInset\?0:fullScreenTask\?0:Math\.max\(insets\.bottom,8\)/);
 assert.match(read('src/ui/BottomTaskDockTransition.tsx'),
  /taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.equal(0+taskDockSafeAreaCompensation(34),
  taskDockSafeAreaCompensation(34)+0,
  'Safe-area compensation moved from the clipping parent to the floating dock');
 assert.match(page,/paddingHorizontal:geometry.horizontalInset,gap:spacing\.md/);
 assert.doesNotMatch(page,/paddingBottom:inputFocused\?taskDockKeyboardPadding\(\)/);
 assert.doesNotMatch(shell,/paddingBottom:fullScreenTask\?taskDockSafeAreaCompensation/);
 assert.match(page,/<QuickSearch ref=\{quickSearch\}/);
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
 assert.match(geometry,/export const taskDockKeyboardGap=spacing\.sm/);
 assert.match(dock,/paddingHorizontal:taskDockExtraSideInset\(active\)/);
 assert.match(page,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(page,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"[\s\S]*?rootBottomInset=\{geometry.safeAreaBottom\}/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.doesNotMatch(dock,/useSafeAreaInsets\(\)/);
 assert.doesNotMatch(page,/marginBottom:inputFocused\?taskDockKeyboardPadding\(\):0/);
 assert.equal(taskDockExtraSideInset(false),spacing.md);
 assert.equal(taskDockExtraSideInset(true),0);
 assert.equal(taskDockKeyboardPadding(),spacing.sm);
 assert.equal(taskDockKeyboardGap,spacing.sm);
 for(const inset of [0,8,17,34,47]){
  assert.equal(bottomFloatingClearance(inset),Math.max(spacing.screen,inset));
  const insets=bottomFloatingModalInsets(inset);
  assert.equal(insets.outer,calendarFloatingEdgeInset);
  assert.equal(insets.inner,Math.max(spacing.screen,inset-calendarFloatingEdgeInset));
  assert.ok(insets.outer+insets.inner>=inset);
 }
 assert.match(page,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"[\s\S]*?rootBottomInset=\{geometry.safeAreaBottom\}/);
});

test('Search-role Plus trial routes through the shared fixed-modal recovery path',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 const log=read('src/ui/LoggingModal.tsx');
 assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','outlook','library','log']);
 assert.match(tabs,/<NativeTabs.Trigger name="log" role="search" accessibilityLabel="Log Food"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus"\/>/);
 assert.doesNotMatch(tabs,/role="prominent"|prominent disabled|setBottomTaskTabHidden|bottomTaskTabChromeHidden/);
 assert.match(read('app/(main)/log/index.tsx'),/return null/);
 assert.doesNotMatch(tabs,/listeners=\{\{tabPress:\(\)=>logging.open\(\)\}\}/);
 assert.doesNotMatch(log,/router.navigate\(lastMainRoute\)|router.push\('\/log-entry'\)/);
 assert.match(log,/testID="log-food-fixed-modal"/);
 assert.match(log,/router\.replace\(restoreMainRoute\(lastMainRoute,diary\.getSnapshot\(\)\)\)/);
 assert.match(log,/if\(legacyPending\.current\)\{legacyPending\.current=false;start\(\);\}/);
 assert.match(read('app/log-entry.tsx'),/return null/);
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

test('shared dock separates physical resting clearance from compact keyboard clearance',()=>{
 const field=read('src/ui/QuickSearch.tsx'),page=read('src/ui/LoggingModal.tsx'),dock=read('src/ui/BottomTaskDockTransition.tsx');
 for(const inset of [0,8,17,34,47]){
  assert.equal(taskDockBottomClearance(inset,true),spacing.sm);
  assert.equal(taskDockBottomClearance(inset,false,false),Math.max(spacing.screen+taskDockExtraSideInset(false),taskDockSafeAreaCompensation(inset)));
  assert.equal(taskDockBottomClearance(inset,false,true),Math.max(spacing.screen,taskDockSafeAreaCompensation(inset)));
  assert.equal(taskDockBottomClearance(inset,true,true),8);
 }
 assert.match(field,/<BottomTaskDockTransition placement=\{placement\} keyboardPresented=\{enabled&&keyboardPresented\}\s*active=\{active\} rootBottomInset=\{rootBottomInset\}>/);
 assert.match(page,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"/);
 assert.match(dock,/paddingHorizontal:taskDockExtraSideInset\(active\)/);
 assert.match(dock,/placement==='inline'\?\{paddingBottom:clearance\}:\{position:'absolute',left:0,right:0,zIndex:1,bottom:clearance\}/);
 assert.match(field,/onFocus=\{focus\} onBlur=\{blur\}/);
 assert.doesNotMatch(field,/setKeyboardFocused/);
 assert.match(field,/useQuickSearchKeyboardPresented\(\)/);
});

test('resting bottom equals both side gutters on standard iPhone safe areas',()=>{
 for(const inset of [0,8,17,34]) assert.equal(taskDockBottomClearance(inset,false,false),29);
 assert.equal(taskDockBottomClearance(47,false,false),30);
 assert.equal(taskDockBottomClearance(34,false,true),17);
 assert.equal(taskDockBottomClearance(34,true,true),8);
});
