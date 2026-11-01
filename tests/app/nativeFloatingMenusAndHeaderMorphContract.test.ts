import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('one persistent Liquid Glass header morphs between 44pt circle and four-action capsule',()=>{
 const header=src('src/ui/Shell.tsx');
 assert.match(header,/const headerPillWidth=\(count:number\)=>count===1\?44/);
 assert.match(header,/const \[glassWidth\]=useState\(\(\)=>new Animated.Value\(headerPillWidth/);
 assert.match(header,/Animated.spring\(glassWidth,\{toValue:pillWidth/);
 assert.match(header,/overshootClamping:false,useNativeDriver:false/);
 assert.match(header,/right,width:glassWidth,height:HEADER_ACTION_PILL_HEIGHT/);
 assert.match(header,/gap:actions.length===1\?0:7/);
 assert.match(header,/paddingHorizontal:actions.length===1\?0:6/);
 assert.match(header,/<GlassView glassEffectStyle="regular" isInteractive/);
 assert.doesNotMatch(header,/width:pillWidth,height:HEADER_ACTION_PILL_HEIGHT/);
});
test('iOS meal bulk and long-press entry menus use actual native Menu and ContextMenu',()=>{
 const meal=src('src/ui/MealSection.tsx');
 const native=src('src/ui/NativeMealActionMenu.ios.tsx');
 const fallback=src('src/ui/NativeMealActionMenu.tsx');
 assert.match(meal,/<NativeMealActionMenu items=\{nativeItems\(\)\}>/);
 assert.match(meal,/<NativeMealActionMenu shouldOpenOnLongPress items=\{nativeItems\(entry\)\}>/);
 assert.match(native,/from '.\/NativeActionMenu'/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/from '@expo\/ui\/community\/menu'/);
 assert.match(native,/longPress=\{shouldOpenOnLongPress\}/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/items.find\(item=>item.id===event.nativeEvent.event\)\?\.onPress\(\)/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/attributes:\{destructive:true\}/);
 assert.match(meal,/visible=\{Platform.OS!=='ios'&&\(menuOpen\|\|entryMenu!==null\)\}/);
 assert.doesNotMatch(fallback,/MenuView|Modal/);
});
test('destination selection uses a native anchored Popover, retaining Copy multi-select',()=>{
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 const native=src('src/ui/NativeDestinationMealPicker.ios.tsx');
 assert.match(sheet,/<NativeDestinationMealPicker/);
 assert.match(sheet,/multiple=\{copy\} onSelect=\{toggleMeal\}/);
 assert.match(native,/Host,Popover,Button,RNHostView/);
 assert.match(native,/attachmentAnchor="bottom" arrowEdge="top"/);
 assert.match(native,/onIsPresentedChange=\{onOpenChange\}/);
 assert.match(native,/selectedMeals.includes\(value\)/);
 assert.match(native,/multiple\?'selection':'tap'/);
 assert.match(sheet,/if\(copy\)setSelectedMeals\(previous=>previous.includes\(value\)\?/);
 assert.match(sheet,/else\{setSelectedMeals\(\[value\]\);setMealPickerOpen\(false\);\}/);
 assert.match(sheet,/visible=\{Platform.OS!=='ios'&&visible&&mealPickerOpen\}/);
 assert.doesNotMatch(sheet,/floatingOverlay=\{Platform.OS==='ios'\?picker/);
});
