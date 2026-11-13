import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(file:string)=>readFileSync(file,'utf8');

test('Manual Food has one accessible header Check and no duplicate body Save',()=>{
 const s=src('app/manual.tsx');
 assert.match(s,/onConfirm=\{save\}/);
 assert.match(s,/confirmLabel="Save manual food"/);
 assert.doesNotMatch(s,/save-manual-food|<Button\b/);
 assert.match(s,/saveUserFood\(food\)/);
 assert.match(s,/addEntry\(makeEntry\(food,g,meal,selectedDay,/);
 assert.match(s,/dirty=\{Boolean\(/);
 assert.match(s,/if\(!name\.trim\(\)\|\|g<=0/);
 assert.match(s,/<Text accessibilityRole="alert"/);
});
test('Review logging shares its one save handler with the header Check',()=>{
 const s=src('src/ui/LoggingModal.tsx');
 assert.match(s,/onConfirm=\{screen==='review'\?save:undefined\}/);
 assert.match(s,/confirmLabel=\{screen==='review'\?'Confirm food log':'Save changes'\}/);
 assert.doesNotMatch(s,/logging-confirm-save|Confirm & Save/);
 assert.match(s,/items\.forEach\(\(part,i\)=>addEntry\(makeEntry/);
 assert.match(s,/setMessage\('Enter a valid weight or volume \(up to 5000 g equivalent\)\.'\);return;/);
 assert.match(s,/saveGate\.current\.run\(/);
});
test('Food Search editor preserves add/edit via Check and keeps Delete independent',()=>{
 const s=src('app/food-log.tsx');
 assert.match(s,/onClose=\{\(\)=>\{if\(!savePending\.current\)close\(\);\}\} onConfirm=\{save\}/);
 assert.match(s,/confirmDisabled=\{saving\} confirmLabel=\{editing\?'Save changes':'Add to diary'\}/);
 assert.doesNotMatch(s,/testID="save-food"|<Button title=\{editing\?'Save changes':'Add to diary'\}/);
 // The current save flow intentionally uses an awaited ID-preserving upsert
 // for both new and edited food entries. Guard rapid repeat submissions.
 assert.match(s,/if\(!selected\|\|savePending\.current\)return/);
 assert.match(s,/savePending\.current=true;setSaving\(true\)/);
 assert.match(s,/await updateEntry\(entry\)/);
 assert.match(s,/editing\?\.id\?\?stamp\.id,editing\?\.createdAt\?\?stamp\.createdAt/);
 assert.match(s,/finally\{savePending\.current=false;setSaving\(false\);\}/);
 assert.doesNotMatch(s,/if\(editing\)updateEntry\(entry\);else addEntry\(entry\)/);
 assert.match(s,/<Button title="Find barcode"/);
 assert.match(s,/<Button title="Delete this entry" kind="danger"/);
 const t=src('tests/browser/curated-ingredient-ranking.spec.ts');
 assert.match(t,/getByRole\('button',\{name:'Add to diary'\}\)\)\.toHaveCount\(1\)/);
});

test('original FixedModal Check, X and dirty-discard behavior remains authoritative',()=>{
 const s=src('src/ui/ModalPresentation.tsx');
 assert.match(s,/const action=rightAction\?\?\(onConfirm\?'check':'none'\)/);
 assert.match(s,/<GlassControl variant="solidAccent"[\s\S]*?testID="fixed-modal-confirm" label=\{confirmLabel\}/);
 assert.match(src('src/ui/LiquidAccentAction.tsx'),/variant="solidAccent"/);
 assert.match(s,/onPress=\{onConfirm\}/);
 assert.match(s,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} holdPreview=\{false\} style=\{\{width:headerActionSize,height:headerActionSize\}\}>/);
 assert.doesNotMatch(s,/<SystemGlassAction label=\{dismissLabel\}/);
 assert.match(s,/const dismiss=useCallback\(\(\)=>\{\s*if\(dirty\)\{setDiscard\(true\);return;\}\s*onClose\(\);/);
});
test('browser regressions exercise single header Check for both save flows',()=>{
 const s=src('tests/browser/demo.spec.ts');
 assert.match(s,/getByTestId\('logging-fixed-modal'\)\.getByTestId\('fixed-modal-confirm'\)\.click\(\)/);
 assert.match(s,/getByTestId\('manual-food-fixed-modal'\)\.getByTestId\('fixed-modal-confirm'\)\.click\(\)/);
 assert.doesNotMatch(s,/getByTestId\('save-manual-food'\)|getByTestId\('logging-confirm-save'\)/);
});

test('destructive confirmation reuses the one submission gate and resets by dialog visibility',()=>{
 const confirm=src('src/ui/ConfirmationActions.tsx');
 const day=src('app/(main)/today.tsx');
 const fixed=src('src/ui/ModalPresentation.tsx');
 assert.match(confirm,/createSubmissionGate/);
 assert.match(confirm,/gate\.current\.run\(onConfirm\)/);
 assert.match(day,/visible=\{clearDayOpen\}/);
 assert.match(day,/visible=\{pendingDelete!==null\|\|pendingDeleteMeal!==null\}/);
 assert.match(fixed,/<ConfirmationActions visible=\{discard&&visible\}/);
});
