import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');

test('one compact two-column native wheel stays in the same calendar slot (device review pending)',()=>{
 const swift=read('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 assert.equal((swift.match(/private struct CombinedMonthYearWheel:/g)||[]).length,1);
 assert.match(swift,/private struct CombinedMonthYearWheel: UIViewRepresentable/);
 assert.match(swift,/func makeUIView\(context: Context\) -> UIPickerView/);
 assert.match(swift,/func numberOfComponents\(in pickerView: UIPickerView\) -> Int \{ 2 \}/);
 assert.match(swift,/widthForComponent component: Int\) -> CGFloat \{ 135 \}/);
 assert.match(swift,/rowHeightForComponent component: Int\) -> CGFloat \{ 36 \}/);
 assert.match(swift,/pickerView\.reloadComponent\(0\)/);
 assert.match(swift,/else if previousYear != year \{/);
 assert.match(swift,/UIFont\.preferredFont\(forTextStyle: \.title3\)/);
 assert.match(swift,/\.frame\(width: 270, height: 224\)/);
 assert.match(swift,/\.frame\(width: 292, height: 292\)/);
 assert.match(swift,/\.frame\(height: 292, alignment: \.top\)/);
 assert.doesNotMatch(swift,/\.pickerStyle\(\.wheel\)|FlatWheelColumn|picker\.subviews|selectionIndicator|showsSelectionIndicator/);
 assert.match(read('src/ui/DateCalendar.ios.tsx'),/const calendarHeight=350/);
 assert.doesNotMatch(read('src/ui/GoToDateSheet.tsx'),/LayoutAnimation|resizePickerShell/);
});

test('native Search-role Plus draws a monochrome selected icon with the shared theme accent',()=>{
 const native=read('app/(main)/_layout.ios.tsx');
 const palette=read('src/ui/tokens.ts');
 assert.match(palette,/export function accentColorForAppearance\(dark:boolean\)/);
 assert.match(native,/DynamicColorIOS\(\{\s*light:accentColorForAppearance\(false\),dark:accentColorForAppearance\(true\)/);
 assert.match(native,/<NativeTabs tintColor=\{nativeAccent\}/);
 assert.match(native,/<NativeTabs.Trigger name="log" role="search"/);
 assert.match(native,/<NativeTabs.Trigger.Icon sf="plus" selectedColor=\{nativeAccent\} renderingMode="template"\/>/);
 assert.doesNotMatch(native,/#007AFF|#0A84FF|backgroundColor:.*accent|disableAutomaticSearchActivation/);
});

test('one native tab visibility owner and stationary safe-area compensated dock',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 const shell=read('src/ui/Shell.tsx');
 const screen=read('src/ui/LogFoodScreen.tsx');
 const content=read('src/ui/LoggingModal.tsx');
 assert.match(tabs,/listeners=\{\{tabPress:\(\)=>setBottomTaskTabHidden\(logSearchEntryToken,true\)\}\}/);
 assert.match(tabs,/const taskPresented=bottomTaskTabChromeHidden\(pathname,entryRequested\)/);
 assert.match(tabs,/disableHiddenAnimation hidden=\{taskPresented\}/);
 assert.doesNotMatch(tabs,/hidden=\{taskPresented\|\|fullScreenFoodSearch\}/);
 assert.match(screen,/<Shell active="\/log-entry" scrollContent=\{false\} fullScreenTask/);
 assert.match(shell,/paddingBottom:fullScreenTask\?0:Math\.max\(insets.bottom,8\)/);
 assert.match(read('src/ui/BottomTaskDockTransition.tsx'),/taskDockSafeAreaCompensation\(rootBottomInset\)/);
 assert.match(read('src/ui/BottomTaskDockTransition.tsx'),/return <View pointerEvents="box-none" testID="bottom-task-dock-transition"/);
 assert.match(content,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} rootBottomInset=\{insets\.bottom\}>/);
 assert.match(content,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(read('src/ui/BottomTaskDockTransition.tsx'),
  /bottom:keyboardFocused\?taskDockKeyboardPadding\(\):/);
 assert.match(content,/paddingHorizontal:spacing\.screen,paddingTop:0,gap:spacing\.md/);
 assert.match(content,/minHeight:controlSizes\.confirmation,gap:spacing\.sm/);
 assert.doesNotMatch(content,/marginBottom:inputFocused\?taskDockKeyboardPadding\(\):0/);
 assert.match(content,/testID="quick-add-dock"/);
 assert.match(content,/testID="quick-search-action-row"/);
 assert.match(content,/composerStacked\?\{\}:\{position:'absolute'/);
 assert.doesNotMatch(content,/bottom:\d+,\s*position:'absolute'/);
 assert.doesNotMatch(tabs,/setTimeout|Animated\.spring|<Stack\.SearchBar|<NativeTabs\.BottomAccessory/);
});
