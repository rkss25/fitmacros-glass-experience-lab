import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,mattePaint,cardFill,colors,fixedModalCardFill,
 flatSelectionColor,pressOverlayFill} from '../../src/ui/tokens';
const source=(p:string)=>readFileSync(p,'utf8');

test('semantic matte roles consistently darken their own surface in both appearances',()=>{
 try{
  for(const dark of [false,true]){
   applyAppearancePalette(dark);
   assert.deepEqual(mattePaint('card','content'),{rest:cardFill,pressed:colors.cardPressed});
   assert.deepEqual(mattePaint('row','content'),{rest:'transparent',pressed:colors.cardPressed});
   assert.deepEqual(mattePaint('row','floating'),{rest:'transparent',pressed:colors.floatingPressed});
   assert.deepEqual(mattePaint('row','modal-card'),{rest:'transparent',pressed:colors.modalCardPressed});
   assert.deepEqual(mattePaint('card','modal-card'),{rest:fixedModalCardFill,pressed:colors.modalCardPressed});
   assert.equal(mattePaint('selection','modal-card',true).rest,flatSelectionColor);
   assert.equal(mattePaint('selection','modal-card',true).pressed,colors.selectionPressed);
   assert.equal(mattePaint('selection','modal-card',false).rest,'transparent');
   assert.equal(mattePaint('selection','modal-card',false).pressed,colors.modalCardPressed);
   assert.equal(mattePaint('chip','content',false).rest,colors.paper);
   assert.equal(mattePaint('accent').rest,colors.accent);
  }
  applyAppearancePalette(true);
  assert.equal(colors.cardPressed,'#17171A');
  assert.equal(colors.modalCardPressed,'#242427');
  assert.equal(colors.sheetPressed,'#151518');
  assert.equal(colors.floatingPressed,'#17171A');
  assert.equal(pressOverlayFill,'rgba(255,255,255,.15)');
  applyAppearancePalette(false);
  assert.equal(colors.cardPressed,'#E0E2E5');
 }finally{applyAppearancePalette(false);}
});
test('one matte render plane owns selected and pressed states',()=>{
 const component=source('src/ui/MatteAction.tsx');
 const hook=source('src/ui/useMattePress.ts');
 assert.match(component,/mattePaint\(kind,surface,isSelected,selectionTone\)/);
 assert.match(component,/useMattePress\(150,rest,pressed\)/);
 assert.match(component,/onPressIn=\{trigger\} onPressOut=\{release\}/);
 assert.match(component,/onPress=\{\(\)=>immediate\?onPress\(\):runAction\(onPress\)\}/);
 assert.match(component,/indicatorSize\?'transparent':color/);
 assert.match(component,/backgroundColor:color/);
 assert.doesNotMatch(component,/restFill|pressedFill|usePressPop|GlassSurface/);
 assert.match(hook,/outputRange:\[restColor,pressedColor\]/);
});
test('equivalent matte consumers use the semantic owner, not local overrides',()=>{
 for(const path of ['src/ui/MoreSheet.tsx','src/ui/WidgetManager.tsx',
  'src/ui/MealDestinationSheet.tsx','src/ui/FormDropdowns.tsx',
  'src/ui/LoggingModal.tsx','src/ui/NutritionFacts.tsx',
  'app/appearance.tsx','app/library.tsx','app/food-log.tsx','app/today.tsx','src/ui/kit.tsx']){
  const s=source(path);
  assert.match(s,/<MatteAction/,path);
  assert.doesNotMatch(s,/restFill=|pressedFill=|pressFeedback\(/,path);
 }
 const dest=source('src/ui/MealDestinationSheet.tsx');
 assert.match(dest,/kind="selection" surface="modal-card" indicatorSize=\{35\}/);
 assert.doesNotMatch(dest,/backgroundColor:selected\?flatSelectionColor:'transparent'/);
 assert.match(dest,/copies=count\*days\.length\*selectedMeals\.length/);
 assert.match(source('src/ui/MoreSheet.tsx'),/kind="row" surface="modal-card"/);
 assert.match(source('src/ui/MealSection.tsx'),/kind="row" surface="floating"/);
 assert.match(source('src/ui/WidgetManager.tsx'),/surface="modal-card"/);
 assert.doesNotMatch(source('src/ui/LoggingModal.tsx'),/#DFF5E6|#E3F7E8|<Pressable/);
});
test('true glass optics and navigation motion are never replaced by matte press fill',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const meal=source('src/ui/MealSection.tsx');
 const nav=source('src/ui/Shell.tsx');
 assert.match(glass,/backgroundColor:pressOverlayFill/);
 assert.match(meal,/backgroundColor:pressOverlayFill/);
 assert.match(nav,/<SlidingSelectionFill radius=\{29\} moving=\{sliding\}/);
 assert.doesNotMatch(source('src/ui/MatteAction.tsx'),/GlassControl|GlassSurface/);
});
