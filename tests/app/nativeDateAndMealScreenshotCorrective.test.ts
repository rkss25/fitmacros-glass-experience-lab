import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('an older iOS binary uses Expo UI graphical date picker, never the custom grid',()=>{
 const ios=src('src/ui/DateCalendar.ios.tsx');
 assert.match(ios,/from '@expo\/ui\/swift-ui'/);
 assert.match(ios,/SystemDatePicker/);
 assert.match(ios,/datePickerStyle\('graphical'\)/);
 assert.doesNotMatch(ios,/<DateCalendarFallback/);
 assert.match(ios,/if\(multiple&&NativeMultiCalendar\)/);
 assert.match(ios,/selectedDays.map\(day=>/);
 assert.match(ios,/onPress=\{\(\)=>onChange\(selectedDays.filter\(d=>d!==day\)\)\}/);
 assert.match(ios,/date.getFullYear\(\)/);
 assert.match(ios,/new Date\(year,month-1,day,12/);
});
test('Copy Day defaults all populated meals without inserting All Meals as an option',()=>{
 const day=src('src/ui/CopyDaySheet.tsx');
 const field=src('src/ui/MealChoiceField.tsx');
 assert.match(day,/useState<Meal\[\]>\(\(\)=>available\)/);
 assert.match(day,/const available=meals.filter\(meal=>entries.some/);
 assert.match(day,/<MealChoiceField label="Source Meals"/);
 assert.doesNotMatch(field,/__all|allowAll|label:'All Meals'/);
 assert.doesNotMatch(day,/__all|allowAll|All available meals/);
 assert.match(field,/const choices=options.map\(value=>\(\{value,label:value\}\)\)/);
 assert.match(field,/selected.length\+' selected'/);
});
test('menu stays mounted in a fixed width native anchor while selection count changes',()=>{
 const native=src('src/ui/NativeValueMenu.ios.tsx');
 assert.match(native,/frame\(\{width:controlWidth-34,height:44,alignment:'trailing'\}\)/);
 assert.match(native,/font\(\{textStyle:'subheadline',weight:'medium'\}\)/);
 assert.match(native,/menuActionDismissBehavior\(multiple\?'disabled':'enabled'\)/);
 assert.doesNotMatch(native,/systemImage=\{selected.includes/);
});
test('compact modal roles are changed locally instead of resizing global typography',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const go=src('src/ui/GoToDateSheet.tsx');
 const field=src('src/ui/SelectionField.tsx');
 assert.match(modal,/textAlign:'center',fontSize:16,fontWeight:'600'/);
 assert.match(go,/height:60,alignItems:'center'/);
 assert.match(field,/fontSize:compact\?14:15/);
 assert.match(modal,/maxHeight:calendarMaxHeight/);
 assert.match(modal,/<View testID="go-to-date-calendar-content">\{children\}<\/View>/);
 assert.match(go,/variant="calendar" scrollContent=\{false\}/);
 assert.doesNotMatch(modal,/bottom-task-scroll-content|height:taskHeight/);
});
