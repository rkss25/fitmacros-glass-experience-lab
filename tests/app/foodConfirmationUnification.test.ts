import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(path:string)=>readFileSync(path,'utf8');
test('ordinary Widget Manager feedback uses the shared full-row plane without changing native reorder',()=>{
 const widget=read('src/ui/WidgetManager.tsx'),matte=read('src/ui/MatteAction.tsx');
 assert.doesNotMatch(widget,/InsetPressHighlight|insetPress/);
 assert.match(widget,/<GroupedPressHighlight opacity=\{press.tone\}/);
 assert.match(matte,/<GroupedPressHighlight opacity=\{tone\}/);
 assert.match(matte,/top:0,bottom:0,left:0,right:0,backgroundColor:color,opacity/);
 assert.match(widget,/<List.ForEach data=\{movable\}/);
 assert.match(widget,/onMove=\{\(indices,destination\)=>onMove\(movable,indices,destination\)\}/);
});
test('Confirm Food owns one native fixed sheet and retains its browsing page until dismissal',()=>{
 const log=read('src/ui/LoggingModal.tsx');
 assert.match(log,/<FixedModal visible=\{reviewVisible\} title="Confirm Food"/);
 assert.match(log,/onDismissComplete=\{finishReviewDismissal\}/);
 assert.match(log,/onConfirm=\{save\} dirty=\{dirty\?true:undefined\}/);
 assert.match(log,/const reviewVisible=open&&screen==='review'&&cameraPhase==='idle'/);
 assert.match(log,/cancelSearchSpeech\(\);Keyboard.dismiss\(\);\s*const portions=/);
 assert.match(log,/enabled=\{open&&screen!=='review'&&cameraPhase==='idle'\}/);
 assert.match(log,/const browseScreen=screen==='review'\?reviewOrigin:screen/);
 assert.match(log,/pendingComposerRoute.current=\{day:exit.savedDay\};closeComposer\(\)/);
 assert.match(log,/const \[reviewBaseline,setReviewBaseline\]=useState/);
 assert.match(log,/setReviewBaseline\(\{day,meal,portions:next\.flatMap/);
 assert.match(log,/day!==reviewBaseline\.day/);
 assert.match(log,/reviewExit\.current=\{savedDay,restoreDay:reviewBaseline\.day,restoreMeal:reviewBaseline\.meal\}/);
 assert.match(log,/setDay\(exit\.restoreDay\);setMeal\(exit\.restoreMeal\)/);
 assert.doesNotMatch(log,/reviewBaseline\.current/);
 assert.doesNotMatch(log,/logging-page-discard|savePage|<ShellContentScrollView[^>]*>\s*\{items.map/);
 assert.doesNotMatch(log,/savePage|LoggingPage/);
});
test('all copy/move confirmations share compact destination controls and exact source snapshot review',()=>{
 const summary=read('src/ui/LogTaskSummary.tsx'),fields=read('src/ui/FormDropdowns.tsx'),native=read('src/ui/NativeValueMenu.ios.tsx');
 for(const path of ['src/ui/MealDestinationSheet.tsx','src/ui/CopyDaySheet.tsx']){
  const body=read(path);
  assert.match(body,/<FixedModal visible=\{visible\}/);
  assert.match(body,/<LogTaskTotal items=/);
  assert.match(body,/<DateSelectionField /);
  assert.match(body,/<MealChoiceField /);
  assert.match(body,/createSubmissionGate\(\)/);
 }
 assert.match(summary,/<ConfirmationContent items=/);
 assert.match(summary,/applyLoggedPortion/);
 assert.match(read('src/domain/confirmationDraft.ts'),/original.nutrients/);
 assert.doesNotMatch(summary,/makeEntry\(|makeNutrients\(|<PortionFields/);
 assert.match(fields,/multiple\?draft:selectedDays/);
 assert.match(fields,/onConfirm=\{multiple\?\(\)=>\{onChange\(draft\);setOpen\(false\);\}/);
 assert.match(native,/multiple\?nextSelected:true/);
 assert.match(native,/modifiers=\{multiple\?\[menuActionDismissBehavior\('disabled'\)\]:undefined\}/);
});
