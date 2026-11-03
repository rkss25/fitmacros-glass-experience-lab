import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,colors,nutrientColors,macroColors,nutrientTracks,
 cardFill,flatCardSurface,fixedModalFill,fixedModalCardFill,fixedModalCardSurface,
 fixedModalElevation} from '../../src/ui/tokens';

test('sharp nutrient colors stay distinct from the new system-blue accent',()=>{
 const original={
  colors:{...colors},nutrients:{...nutrientColors},macros:{...macroColors},
  tracks:{...nutrientTracks},cardFill,
 };
 try{
  applyAppearancePalette(true);
  assert.equal(colors.canvas,'#000000');
  assert.equal(colors.accent,'#0A84FF');
  assert.equal(colors.cardPressed,'#3A3C41');
  assert.equal(colors.rose,'#FB3C43');
  assert.equal(colors.orange,'#FF8725');
  assert.equal(colors.olive,'#1BC65D');
  assert.equal(colors.violet,'#12BFF0');
  assert.deepEqual(nutrientColors,original.nutrients);
  assert.deepEqual(macroColors,original.macros);
  assert.equal(cardFill,'#1C1C1D');
  assert.equal(flatCardSurface.backgroundColor,'#1C1C1D');
  applyAppearancePalette(false);
  assert.deepEqual(colors,original.colors);
  assert.deepEqual(nutrientColors,original.nutrients);
  assert.deepEqual(macroColors,original.macros);
  assert.deepEqual(nutrientTracks,original.tracks);
  assert.equal(cardFill,original.cardFill);
  applyAppearancePalette(true);
  assert.equal(colors.accent,'#0A84FF');
  assert.deepEqual(nutrientColors,original.nutrients);
 }finally{
  applyAppearancePalette(false);
 }
});

test('semantic FixedModal sheet and inner card roles preserve contrast in Dark and Light',()=>{
 try{
  applyAppearancePalette(true);
  assert.equal(fixedModalFill,'#1C1C1D');
  assert.equal(fixedModalCardFill,'#2C2C2D');
  assert.equal(fixedModalCardSurface.backgroundColor,'#2C2C2D');
  assert.equal(fixedModalFill,cardFill);
  assert.notEqual(fixedModalFill,colors.canvas);
  assert.notEqual(fixedModalCardFill,cardFill);
  assert.equal(fixedModalElevation.darkBackdrop,'rgba(0,0,0,0.57)');
  const modal=readFileSync('src/ui/ModalPresentation.tsx','utf8');
  assert.match(modal,/backgroundColor:fixedModalFill/);
  assert.doesNotMatch(modal,/fixed-modal-dark-elevation/);
  assert.doesNotMatch(modal,/darkIllumination/);
  assert.doesNotMatch(modal,/darkTopRim/);
  assert.match(modal,/fixedModalElevation\.darkBackdrop/);
  const sheetContent=['GoalWeekSheet.tsx','FoodDetailsSheet.tsx',
   'WidgetManager.tsx','NutritionFacts.tsx'];
  for(const file of sheetContent)
   assert.match(readFileSync('src/ui/'+file,'utf8'),/fixedModalCardSurface/,file);
  for(const file of ['MoreSheet.tsx','MealDestinationSheet.tsx','CopyDaySheet.tsx'])
   assert.match(readFileSync('src/ui/'+file,'utf8'),/<FixedModal/,file);
 }finally{
  applyAppearancePalette(false);
  assert.equal(fixedModalFill,colors.canvas);
  assert.equal(fixedModalCardFill,cardFill);
  assert.equal(fixedModalCardSurface.backgroundColor,flatCardSurface.backgroundColor);
 }
});

test('all FixedModal dismissal methods keep the existing shared completion recovery',()=>{
 const modal=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 const more=readFileSync('src/ui/MoreSheet.tsx','utf8');
 const shell=readFileSync('src/ui/Shell.tsx','utf8');
 assert.match(modal,/onDismissComplete\?\.\(\)/);
 assert.match(modal,/onPress=\{dismiss\}/);
 assert.match(modal,/onRequestClose=\{dismiss\}/);
 assert.match(modal,/if\(g\.dy>145/);
 assert.match(more,/onDismissComplete=\{onDismissComplete\}/);
 assert.match(shell,/onDismissComplete=\{cancel\}/);
 assert.match(shell,/registerDismissRecovery\(\(\)=>cancelRef\.current\(\)\)/);
});
