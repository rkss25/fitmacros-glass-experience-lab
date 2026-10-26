import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {monthCells} from '../../src/ui/monthCalendarMath';

const source=(file:string)=>readFileSync(file,'utf8');

test('FixedModal uses one 95%-viewport outer height regardless of content',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(modal,/const sheetHeight=Math\.round\(usable\*\.95\)/);
 assert.match(modal,/const usable=Math\.max\(320,height-keyboardHeight\)/);
 assert.doesNotMatch(modal,/compactHeight/);
 assert.match(modal,/height:sheetHeight,width:'100%'/);
 assert.match(modal,/justifyContent:'flex-end'/);
 assert.match(modal,/borderTopLeftRadius:28,borderTopRightRadius:28/);
 assert.match(modal,/backgroundColor:fixedModalFill/);
 assert.match(modal,/paddingBottom:Math\.max\(insets\.bottom,8\)/);
 assert.match(modal,/onRequestClose=\{dismiss\}/);
 assert.match(modal,/scrollContent\?<ScrollView/);
});
test('Copy and Move delegate all outer geometry to FixedModal in every month',()=>{
 const c=source('src/ui/MealDestinationSheet.tsx');
 assert.match(c,/<FixedModal visible title=\{title\}/);
 assert.match(c,/testID="meal-destination-fixed-modal"/);
 assert.doesNotMatch(c,/compactHeight|weekCount|sheetHeight|scrollContent=\{height<680\}/);
 assert.match(c,/const dates=monthCells\(month\)/);
 assert.match(c,/onPress=\{\(\)=>setMonth\(v=>shiftMonth\(v,1\)\)\}/);
 assert.match(c,/onPress=\{\(\)=>setMonth\(v=>shiftMonth\(v,-1\)\)\}/);
 assert.equal(monthCells('2021-02').length,28);
 assert.equal(monthCells('2026-10').length,35);
 assert.equal(monthCells('2026-11').length,42);
 assert.equal(monthCells('2026-12').length,35);
});
test('Copy/Move destination actions, selection and anchored meal picker are preserved',()=>{
 const s=source('src/ui/MealDestinationSheet.tsx');
 assert.match(s,/const valid=count>0&&\(copy\?copies>0/);
 assert.match(s,/if\(!valid\)return;/);
 assert.match(s,/onConfirm=\{confirm\} confirmDisabled=\{!valid\}/);
 assert.match(s,/<FloatingModal visible=\{mealPickerOpen\}/);
 assert.match(s,/placement="anchored" anchorRef=\{anchorRef\}/);
 assert.match(s,/accessibilityState=\{\{selected\}\}/);
});
