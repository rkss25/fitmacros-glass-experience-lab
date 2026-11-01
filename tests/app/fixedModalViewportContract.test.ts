import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {monthCells} from '../../src/ui/monthCalendarMath';

const source=(file:string)=>readFileSync(file,'utf8');

test('FixedModal covers header with 96% native iOS height and keeps 95% fallback',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(modal,/const sheetHeight=Math\.round\(usable\*\(Platform\.OS==='ios'\?0\.96:0\.95\)\)/);
 assert.match(modal,/const topRadius=Platform.OS==='ios'\?Math.max\(38,Math.min\(48,Math.round\(width\*0.108\)\)\):radii.fixedModalTop/);
 assert.match(modal,/const usable=Math\.max\(320,height-keyboardHeight\)/);
 assert.doesNotMatch(modal,/compactHeight/);
 assert.match(modal,/height:sheetHeight,width:'100%'/);
 assert.match(modal,/justifyContent:'flex-end'/);
 assert.match(modal,/borderTopLeftRadius:topRadius,borderTopRightRadius:topRadius/);
 assert.match(modal,/backgroundColor:fixedModalFill/);
 assert.match(modal,/paddingBottom:Math\.max\(insets\.bottom,8\)/);
 assert.match(modal,/onRequestClose=\{dismiss\}/);
 assert.match(modal,/scrollContent\?<ScrollView/);
});
test('Copy and Move delegate all outer geometry to FixedModal in every month',()=>{
 const c=source('src/ui/MealDestinationSheet.tsx');
 assert.match(c,/<FixedModal visible=\{visible\} onDismissComplete=\{onDismissComplete\} title=\{title\}/);
 assert.match(c,/testID="meal-destination-fixed-modal"/);
 assert.doesNotMatch(c,/compactHeight|weekCount|sheetHeight|scrollContent=\{height<680\}/);
 assert.match(c,/<DateCalendar multiple=\{copy\} selectedDays=\{days\}/);
 assert.doesNotMatch(c,/const dates=monthCells\(month\)|onPress=\{\(\)=>setMonth/);
 for(const month of ['2021-02','2026-10','2026-11','2026-12']){
  assert.equal(monthCells(month).length,42,month);
 }
 assert.match(c,/testID="destination-calendar-card"/);
});
test('Copy/Move destination actions, selection and anchored meal picker are preserved',()=>{
 const s=source('src/ui/MealDestinationSheet.tsx');
 assert.match(s,/const valid=count>0&&\(copy\?copies>0/);
 assert.match(s,/if\(!valid\|\|gate\.current\.locked\)return;/);
 assert.match(s,/onConfirm=\{confirm\} confirmDisabled=\{!valid\|\|saving\}/);
 assert.match(s,/<NativeDestinationMealPicker/);
 const native=source('src/ui/NativeDestinationMealPicker.ios.tsx');
 assert.match(native,/from '@expo\/ui\/swift-ui'/);
 assert.match(native,/<Menu label=\{<RNHostView/);
 assert.match(native,/ChevronsUpDown/);
 assert.match(native,/<Toggle key=\{meal\}/);
 assert.match(native,/menuActionDismissBehavior\('disabled'\)/);
 assert.match(s,/<FloatingModal visible=\{Platform.OS!=='ios'&&visible&&mealPickerOpen\}/);
 assert.match(s,/placement="anchored" anchorRef=\{anchorRef\}/);
 assert.match(s,/accessibilityState=\{\{selected\}\}/);
});
