import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('iOS header owns one interactive native glass capsule, not four glass buttons',()=>{
 const shell=src('src/ui/Shell.tsx');
 const native=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(shell,/width:showNativeActionGlass\?209:glassWidth/);
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(shell,/if\(!actions.length\|\|showNativeActionGlass\)return/);
 assert.doesNotMatch(shell,/<GlassView glassEffectStyle/);
 assert.match(native,/glassEffect\(\{shape:'capsule',glass:\{variant:'regular',interactive:true\}\}\)/);
 assert.match(native,/frame\(\{width:capsuleWidth,height:SIZE\}\)/);
 assert.match(native,/buttonStyle\('plain'\)/);
 assert.equal((native.match(/glassEffect\(/g)||[]).length,1);
 assert.doesNotMatch(native,/GlassEffectContainer|glassEffectId|buttonStyle\('glass'\)/);
 assert.match(native,/animation\(Animation.spring/);
 assert.doesNotMatch(native,/Animated\.|Pressable|setTimeout|onPressIn/);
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
test('destination meal choices are native Menu rows, with persistent Copy toggles',()=>{
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 const native=src('src/ui/NativeDestinationMealPicker.ios.tsx');
 assert.match(sheet,/<NativeDestinationMealPicker/);
 assert.match(sheet,/multiple=\{copy\} onSelect=\{toggleMeal\}/);
 assert.match(native,/<Menu label=\{<RNHostView/);
 assert.match(native,/ChevronsUpDown/);
 assert.match(native,/<Toggle key=\{meal\}/);
 assert.match(native,/menuActionDismissBehavior\('disabled'\)/);
 assert.match(native,/<Button key=\{meal\} label=\{meal\}/);
 assert.doesNotMatch(native,/<Popover|<MatteAction|Animated\.|setTimeout/);
 assert.match(sheet,/if\(copy\)setSelectedMeals\(previous=>previous.includes\(value\)\?/);
 assert.match(sheet,/else\{setSelectedMeals\(\[value\]\);setMealPickerOpen\(false\);\}/);
 assert.match(sheet,/visible=\{Platform.OS!=='ios'&&visible&&mealPickerOpen\}/);
});
