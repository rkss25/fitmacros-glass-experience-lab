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

test('native Search-role Plus preserves system-owned tint and shared destination accent',()=>{
 const native=read('app/(main)/_layout.ios.tsx');
 const palette=read('src/ui/tokens.ts');
 assert.match(palette,/export function accentColorForAppearance\(dark:boolean\)/);
 assert.match(native,/DynamicColorIOS\(\{\s*light:accentColorForAppearance\(false\),dark:accentColorForAppearance\(true\)/);
 assert.match(native,/<NativeTabs tintColor=\{nativeAccent\}/);
 assert.match(native,/<NativeTabs.Trigger name="log" role="search" accessibilityLabel="Log Food"/);
 assert.match(native,/<NativeTabs.Trigger.Icon sf="plus"\/>/);
 assert.doesNotMatch(native,/#007AFF|#0A84FF|backgroundColor:.*accent|disableAutomaticSearchActivation/);
});

test('one native tab visibility owner and stationary safe-area compensated dock',()=>{
 const tabs=read('app/(main)/_layout.ios.tsx');
 const shell=read('src/ui/Shell.tsx');
 const content=read('src/ui/LoggingModal.tsx'),quick=read('src/ui/QuickSearch.tsx');
 assert.doesNotMatch(tabs,/bottomTaskTabChromeHidden|setBottomTaskTabHidden|prominent disabled/);
 assert.match(content,/testID="log-food-fixed-modal"/);
 assert.match(content,/nativeScrollBody=\{geometry=>/);
 assert.match(shell,/paddingBottom:nativeDockOwnsBottomInset\?0:fullScreenTask\?0:Math\.max\(insets.bottom,8\)/);
 assert.match(read('src/ui/BottomTaskDockTransition.tsx'),/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(read('src/ui/BottomTaskDockTransition.tsx'),/return <View pointerEvents="box-none" testID="bottom-task-dock-transition"/);
 assert.match(content,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"[\s\S]*?rootBottomInset=\{geometry.safeAreaBottom\}/);
 assert.match(content,/<View testID="logging-avoiding-viewport" style=\{\{flex:1\}\}>/);
 assert.match(read('src/ui/BottomTaskDockTransition.tsx'),
  /taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.match(content,/paddingHorizontal:geometry.horizontalInset,gap:spacing\.md/);
 assert.match(quick,/minHeight:controlSizes\.confirmation,gap:spacing\.sm/);
 assert.doesNotMatch(content,/marginBottom:inputFocused\?taskDockKeyboardPadding\(\):0/);
 assert.match(quick,/testID="quick-search-glass-group"/);
 assert.match(quick,/testID="quick-search-action-row"/);
 assert.match(quick,/stacked\?\{\}:\{position:'absolute'/);
 assert.doesNotMatch(content,/bottom:\d+,\s*position:'absolute'/);
 assert.doesNotMatch(tabs,/setTimeout|Animated\.spring|<Stack\.SearchBar|<NativeTabs\.BottomAccessory/);
});
