import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('iOS header delegates menu actions to system controls without JS press delays',()=>{
 const shell=src('src/ui/Shell.tsx'),native=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(native,/<Menu key=\{item.id\}/);
 assert.match(native,/const signature=items\.map\(item=>item\.id\)\.join\('\|'\)\.split\(''\)\.reduce/);
 assert.match(native,/Math\.imul\(value,31\).*>>>0/);
 assert.match(native,/animation\(Animation\.spring\(\{duration:0\.36\}\),signature\)/);
 assert.doesNotMatch(native,/useMattePress|setTimeout|onPressIn/);
});
test('iOS meal bulk and long-press entry menus use actual native Menu and ContextMenu',()=>{
 const meal=src('src/ui/MealSection.tsx');
 const native=src('src/ui/NativeMealActionMenu.ios.tsx');
 const fallback=src('src/ui/NativeMealActionMenu.tsx');
 assert.match(meal,/<NativeMealActionMenu items=\{actionsFor\(null\)\}>/);
 assert.match(meal,/<NativeMealActionMenu shouldOpenOnLongPress items=\{actionsFor\(entry\)\}/);
 assert.match(meal,/onPrimaryAction=\{\(\)=>onDetails\(entry\)\}/);
 assert.match(native,/from '.\/NativeActionMenu'/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/from '@expo\/ui\/community\/menu'/);
 assert.match(native,/longPress=\{shouldOpenOnLongPress\}/);
 assert.match(native,/onPrimaryAction=\{onPrimaryAction\}/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/onPrimaryAction=\{onPrimaryAction\}/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/if\(Platform.OS==='ios'&&longPress\)/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/<Menu label=\{<RNHostView matchContents>/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/buttonStyle\('plain'\)/);
 assert.doesNotMatch(src('src/ui/MealSection.tsx'),/onLongPress=\{Platform.OS==='ios'\?\(\)=>/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/const item=items.find\(item=>item.id===event.nativeEvent.event\)/);
 assert.match(src('src/ui/NativeActionMenu.tsx'),/attributes:\{destructive:item.destructive,disabled:item.disabled\}/);
 assert.match(meal,/visible=\{Platform.OS!=='ios'&&\(menuOpen\|\|entryMenu!==null\)\}/);
 assert.doesNotMatch(fallback,/<(?:MenuView|Modal)\b|import[\s\S]*?from ['"]@expo\/ui/);
});
test('Destination/Source use the same option set with native single and multi semantics',()=>{
 const sheet=src('src/ui/MealDestinationSheet.tsx'),copy=src('src/ui/CopyDaySheet.tsx');
 const field=src('src/ui/MealChoiceField.tsx'),value=src('src/ui/NativeValueMenu.ios.tsx');
 assert.match(sheet,/<MealChoiceField label="Destination"/);
 assert.match(copy,/<MealChoiceField label="Source Meals"/);
 assert.match(field,/<NativeValueMenu<Meal>/);
 assert.match(field,/multiple=\{multiple\}/);
 assert.match(value,/<Picker label=\{trigger\}/);
 assert.match(value,/multiple\?<Menu label=\{trigger\}/);
 assert.match(value,/onIsOnChange=\{nextSelected=>onSelect\(option.value,nextSelected\)\}/);
});
