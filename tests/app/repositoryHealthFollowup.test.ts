import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,colors,cardFill,flatSelectionColor,fixedModalCardFill} from '../../src/ui/tokens';
const src=(path:string)=>readFileSync(path,'utf8');

// Source contract checks are not replacements for browser, TypeScript or native execution.
test('first-frame expanded disclosures retain natural height until a genuine user toggle',()=>{
 const d=src('src/ui/Disclosure.tsx');
 assert.match(d,/useLayoutEffect/);
 assert.match(d,/lastExpanded\.current!==expanded/);
 assert.match(d,/setHistory\(\{expanded,hasToggled:true\}\)/);
 assert.match(d,/const animationOwnsHeight=history\.hasToggled&&natural>0/);
 assert.doesNotMatch(d,/everToggled\.current|lastExpanded\.current!==expanded\)\s*&&natural>0/);
 assert.match(d,/animationOwnsHeight\?height:expanded\?undefined:0/);
 assert.doesNotMatch(d,/setMeasured\(true\)/);
});
test('shared matte actions support both immediate taps and appearance-aware material feedback',()=>{
 const m=src('src/ui/MatteAction.tsx');
 assert.match(m,/mattePaint\(kind,surface,isSelected,selectionTone,feedback\)/);
 assert.match(m,/immediate\|\|!tap\?onPress\(\):runAction\(onPress\)/);
 assert.match(m,/useMattePress\(150,rest,pressed,pressMode,selectedFill\)/);
 assert.doesNotMatch(m,/touchOnly|settleBeforeAction/);
 assert.match(m,/accessibilityState=\{\{\.\.\.accessibilityState,disabled\}\}/);
 const kit=src('src/ui/kit.tsx');
 assert.match(kit,/export function Button/);
 assert.match(kit,/export function Chip/);
 assert.match(kit,/kind==='primary'\?'accent'/);
 assert.match(kit,/kind==='secondary'\?'neutral'/);
 assert.match(kit,/kind="chip"/);
 assert.doesNotMatch(kit,/pressFeedback\(|<Pressable/);
});
test('migrated matte surfaces use the same owner and keep their selected-versus-pressed roles',()=>{
 const form=src('src/ui/FormDropdowns.tsx');
 const move=src('src/ui/MealDestinationSheet.tsx');
 const manager=src('src/ui/WidgetManager.tsx');
 const theme=src('app/appearance.tsx');
 const profile=src('app/profile.tsx');
 for(const [name,s] of [['form',form],['move',move],['manager',manager],['theme',theme]] as const){
  assert.match(s,/<MatteAction/,name);
  assert.doesNotMatch(s,/<Pressable|pressFeedback\(/,name);
 }
 assert.match(profile,/<TextAction role="inline-edit"/);
 assert.doesNotMatch(profile,/<MatteAction|<Pressable|pressFeedback\(/);
 assert.match(form,/selectionTone="accent"/,
  'existing date-picker active green remains intentional');
 assert.match(move,/kind="selection" surface="modal-card" indicatorSize=\{35\}/,
  'date indicator remains persistently neutral');
 assert.match(move,/copies=count\*days\.length\*selectedMeals\.length/);
 assert.match(move,/valid=count>0/);
 assert.match(manager,/accessibilityState=\{\{disabled:first\}\}/);
 assert.match(manager,/accessibilityState=\{\{disabled:last\}\}/);
 assert.match(theme,/accessibilityRole="radio"/);
 assert.match(theme,/accessibilityState=\{\{checked:selected\}\}/);
 assert.match(profile,/label=\{\(open\?'Done editing ':'Edit '\)\+section\}/);
});
test('chart selected interval is a durable neutral surface with unchanged axis logic',()=>{
 const chart=src('src/ui/TrendChart.tsx');
 const axis=src('src/ui/chartAxis.ts');
 assert.match(chart,/backgroundColor:selected\?flatSelectionColor:'transparent'/);
 assert.match(chart,/accessibilityState=\{\{selected\}\}/);
 assert.match(chart,/chartAxis\(points,target\)/);
 assert.match(axis,/export function chartAxis/);
});
test('theme press tones change but approved resting surface materials never change',()=>{
 try{
  applyAppearancePalette(false);
  assert.equal(cardFill,'#FBFCFD');
  assert.equal(flatSelectionColor,'rgba(100,108,117,.24)');
  assert.equal(colors.accent,'#16A34A');
  assert.equal(colors.accentPressed,'#13883E');
  assert.equal(colors.modalCardPressed,'#E0E2E5');
  applyAppearancePalette(true);
  assert.equal(cardFill,'#202023');
  assert.equal(fixedModalCardFill,'#2C2C2F');
  assert.equal(colors.accent,'#16A34A');
  assert.equal(colors.selectionPressed,'rgba(5,5,7,.62)');
  assert.equal(colors.modalCardPressed,'#242427');
 }finally{applyAppearancePalette(false);}
});
test('repo health audit now inventories JSX controls with location and classification evidence',()=>{
 const script=src('scripts/audit-repository.mjs');
 assert.match(script,/ts\.createSourceFile/);
 assert.match(script,/directGestureControls:unclassified/);
 assert.match(script,/withoutExplicitLabelNeedsSemanticReview/);
 assert.match(script,/sourceGuardFailures/);
 assert.match(script,/parseFailures\.length\|\|sourceGuardFailures\.length/);
});