import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('one native iOS SwiftUI capsule has the same 1-4 action geometry as fallback',()=>{
 const native=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 const fallback=src('src/ui/Shell.tsx');
 const widths=[1,2,3,4].map(n=>n===1?44:n*44+(n-1)*7+12);
 assert.deepEqual(widths,[44,107,158,209]);
 assert.match(native,/capsuleWidth=items.length===1\?SIZE:items.length\*SIZE\+\(items.length-1\)\*GAP\+12/);
 assert.doesNotMatch(native,/items.length>1\?HOST_WIDTH:SIZE/);
 assert.equal((native.match(/glassEffect\(/g)||[]).length,1);
 assert.match(native,/glass:\{variant:'regular',interactive:true\}/);
 assert.match(native,/<Menu key=\{item.id\}/);
 assert.doesNotMatch(native,/Animated\.|onPressIn=|new Animated|usePressPop/);
 assert.match(fallback,/const headerPillWidth=/);
 assert.match(fallback,/testID="header-fallback-material"/);
 assert.match(fallback,/testID="header-fallback-hit-targets"/);
});

test('supported iOS system tabs, compact Toggle menus, and graphical dates stay native',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
 const menu=src('src/ui/NativeValueMenu.ios.tsx');
 assert.match(menu,/<Toggle key=\{option.value\}/);
 assert.match(menu,/menuActionDismissBehavior\(multiple\?'disabled':'enabled'\)/);
 const calendar=src('src/ui/DateCalendar.ios.tsx');
 assert.match(calendar,/datePickerStyle\('graphical'\)/);
 assert.match(calendar,/NativeMultiCalendar/);
 const meal=src('src/ui/NativeMealActionMenu.ios.tsx');
 assert.match(meal,/NativeActionMenu/);
});

test('modal retains X/Check geometry but fallback no longer mounts a second dirty modal',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const motion=src('src/ui/interactionMotion.ts');
 assert.match(modal,/const modalTop=fixedModalTop\(insets.top,Platform.OS==='ios',headerPill\?\.top\)/);
 assert.match(modal,/const headerActionSize=44/);
 assert.match(modal,/<Animated.Text \{\.\.\.pan.panHandlers\} accessibilityRole="header"/);
 assert.match(modal,/\{discard&&visible&&<View testID="native-inline-discard-confirmation"/);
 assert.doesNotMatch(modal,/visible=\{Platform.OS!=='ios'&&discard&&visible\}/);
 assert.match(modal,/onDismiss=\{Platform.OS==='ios'\?reportDismiss:undefined\}/);
 assert.match(modal,/\{\.\.\.\(!open\?pan.panHandlers:\{\}\)\}/);
 assert.match(modal,/onMoveShouldSetPanResponder:\(_,g\)=>!open&&scrollAtTop/);
 assert.match(motion,/anchored:\{enterY:0,enterScale:1/);
});

test('fallback food long press delegates cancellation to Pressability',()=>{
 const meal=src('src/ui/MealSection.tsx');
 assert.match(meal,/onLongPress=\{Platform.OS==='ios'\?undefined/);
 assert.match(meal,/delayLongPress=\{400\}/);
 assert.doesNotMatch(meal,/holdTimer.current|setTimeout\(\(\)=>\{didHold/);
 assert.match(meal,/<NativeMealActionMenu shouldOpenOnLongPress/);
});

test('ordinary rows and selection colors are semantic, not separately rounded or green',()=>{
 const list=src('src/ui/SharedList.tsx');
 const kit=src('src/ui/kit.tsx');
 assert.match(list,/return <MatteAction grouped/);
 assert.match(list,/borderTopWidth:index===0\?0:1/);
 assert.match(list,/kind="accent" feedback="darken" onPress=\{onCreate\}/);
 assert.match(kit,/selected&&\{color:colors.accent\}/);
 assert.doesNotMatch(kit,/selected&&\{color:colors.accent,fontWeight:'700'/);
 assert.match(src('src/ui/FullscreenCamera.tsx'),/value===mode\?flatSelectionColor:colors.paper/);
 assert.doesNotMatch(src('app/food-log.tsx'),/#8A968F|#9BA69F/);
 assert.match(src('src/ui/TrendChart.tsx'),/backgroundColor:colors.line/);
});

test('desktop, widget, meals and general actions share perceptible press owners',()=>{
 const shell=src('src/ui/Shell.tsx');
 const widgets=src('src/ui/WidgetManager.tsx');
 const meal=src('src/ui/MealSection.tsx');
 assert.match(shell,/kind="selection" feedback="darken"/);
 assert.match(shell,/kind="accent" feedback="darken" onPress=\{\(\)=>logging.open\(\)\}/);
 assert.match(widgets,/surface="modal-sheet" feedback="darken"/);
 assert.match(widgets,/surface="modal-card" feedback="darken"/);
 assert.match(meal,/feedback="darken" label=\{'Add food to '/);
 assert.match(src('src/ui/kit.tsx'),/onPress=\{onPress\} feedback="darken" disabled=\{disabled\}/);
});
