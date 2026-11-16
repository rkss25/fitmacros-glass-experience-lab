import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('Copy Food, Copy Meal, Move Food and Move Meal share the header-aligned FixedModal',()=>{
 const task=source('src/ui/MealDestinationSheet.tsx');
 const shell=source('src/ui/ModalPresentation.tsx');
 const logs=source('app/(main)/today.tsx');
 assert.match(task,/import \{FixedModal\} from '\.\/ModalPresentation'/);
 assert.match(task,/<FixedModal scrollToEndSignal=\{scrollRequest\} visible=\{visible\}/);
 assert.doesNotMatch(task,/<FloatingModal/);
 assert.match(task,/mode:'copy'\|'move'/);
 assert.match(task,/const title=\(copy\?'Copy ':'Move '\)\+\(single\?'Food':sourceMeal\)/);
 assert.match(task,/await gate\.current\.run\(\(\)=>copy\?/);
 assert.match(task,/<MealChoiceField label="Destination"/);
 assert.match(logs,/useFixedModalRetention\(copyMealChoice\)/);
 assert.match(logs,/useFixedModalRetention\(moveChoice\)/);
 assert.match(shell,/maximumSheetHeight=Math\.max\(0,usable-modalTop\)/);
});

test('Copy Day uses the same FixedModal while preserving source-meal and duplicate-write rules',()=>{
 const day=source('src/ui/CopyDaySheet.tsx');
 assert.match(day,/import \{FixedModal\} from '\.\/ModalPresentation'/);
 assert.match(day,/<FixedModal scrollToEndSignal=\{scrollRequest\} visible=\{visible\} title="Copy Day"/);
 assert.doesNotMatch(day,/<FloatingModal/);
 assert.match(day,/const available=meals\.filter\(meal=>entries\.some/);
 assert.match(day,/useState<Meal\[\]>\(\(\)=>available\)/);
 assert.match(day,/<MealChoiceField label="Source Meals"/);
 assert.match(day,/await gate\.current\.run\(\(\)=>onCopy\(/);
});

test('FixedModal can scroll to expanded Total details without growing or relocating the sheet',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const summary=source('src/ui/LogTaskSummary.tsx');
 assert.match(modal,/scrollToEndSignal\?:number/);
 assert.match(modal,/const contentScrollRef=useRef<ScrollView>\(null\)/);
 assert.match(modal,/if\(scrollToEndSignal>lastScrollRequest\.current\)/);
 assert.match(modal,/contentScrollRef\.current\?\.scrollToEnd\(\{animated:true\}\)/);
 assert.match(modal,/onContentSizeChange=\{onFixedContentSizeChange\}/);
 assert.match(modal,/maximumSheetHeight=Math\.max\(0,usable-modalTop\)/);
 assert.match(summary,/<LogTaskSourceDetails entries=\{entries\}/);
});

test('Go to Date alone uses a large, content-sized, non-scrollable floating calendar',()=>{
 const go=source('src/ui/GoToDateSheet.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(go,/<FloatingModal variant="calendar" scrollContent=\{false\}/);
 assert.doesNotMatch(go,/<FixedModal/);
 assert.match(go,/setDraft\(selected\)/);
 assert.match(go,/onSelect\(draft\)/);
 assert.match(go,/<DateCalendar multiple=\{false\}/);
 assert.match(modal,/variant\?:'default'\|'calendar'/);
 assert.match(modal,/maxHeight:calendarMaxHeight/);
 assert.match(modal,/<View testID="go-to-date-calendar-content">\{children\}<\/View>/);
 assert.doesNotMatch(modal,/height:taskHeight|bottom-task-scroll-content/);
});

test('native picker controls and app navigation remain untouched by modal ownership migration',()=>{
 const native=source('src/ui/DateCalendar.ios.tsx');
 const choices=source('src/ui/NativeValueMenu.ios.tsx');
 const tabs=source('app/(main)/_layout.ios.tsx');
 assert.match(native,/requireNativeViewManager<CalendarViewProps>/);
 assert.match(native,/NativeCalendarView/);
 assert.match(choices,/<Toggle key=\{option.value\}/);
 assert.match(choices,/onIsOnChange=\{nextSelected=>onSelect\(option.value,nextSelected\)\}/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.match(tabs,/<NativeTabs.Trigger name="log" prominent/);
});
