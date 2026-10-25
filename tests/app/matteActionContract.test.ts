import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=(p:string)=>readFileSync(p,'utf8');

// Structural regression guards only: these do not replace real press/device testing.
test('matte interaction family owns temporary fill without changing resting cards',()=>{
 const primitive=source('src/ui/MatteAction.tsx');
 const hook=source('src/ui/useMattePress.ts');
 const tokens=source('src/ui/tokens.ts');
 assert.match(primitive,/useMattePress\(150,rest,pressed\)/);
 assert.match(primitive,/onPressIn=\{trigger\} onPressOut=\{release\}/);
 assert.match(primitive,/onPress=\{\(\)=>runAction\(onPress\)\}/);
 assert.match(primitive,/kind==='selection'\?flatSelectionColor/);
 assert.match(primitive,/kind==='row'|:pressOverlayFill/);
 assert.match(hook,/outputRange:\[restColor,pressedColor\]/);
 assert.match(tokens,/selectionPressed:'rgba\(100,108,117,\.36\)'/);
 assert.match(tokens,/selectionPressed:'rgba\(5,5,7,\.62\)'/);
 assert.match(tokens,/cardFill=dark\?'#202023':'#FBFCFD'/);
});
test('confirmation actions share a single matte owner, with no glass bloom or destructive fill',()=>{
 for(const path of ['app/today.tsx','app/food-log.tsx','src/ui/ModalPresentation.tsx']){
  const s=source(path);
  assert.match(s,/<MatteAction label=/,path);
  assert.doesNotMatch(s,/<FlatSelectionFill radius=\{22\}/,path);
  assert.match(s,/color:colors\.danger/,path);
 }
});
test('matte row/navigation actions do not call the glass press hook',()=>{
 const more=source('src/ui/MoreSheet.tsx');
 const period=source('src/ui/PeriodNavPill.tsx');
 const meal=source('src/ui/MealSection.tsx');
 assert.match(more,/kind="row"/);
 assert.doesNotMatch(period,/usePressPop|transform:\[\{scale:/);
 assert.match(period,/kind="row"/);
 const menu=meal.slice(meal.indexOf('function MenuAction'),meal.indexOf('export function MealSection'));
 assert.match(menu,/kind="row"/);
 assert.doesNotMatch(menu,/usePressPop|scale|shine|transform:/);
});
