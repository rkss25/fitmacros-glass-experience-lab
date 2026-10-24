import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,colors,nutrientColors,macroColors,nutrientTracks,
 cardFill,fixedModalElevation} from '../../src/ui/tokens';

test('bright Dark semantic palette stays centralized and Light colors restore exactly',()=>{
 const original={
  colors:{...colors},nutrients:{...nutrientColors},macros:{...macroColors},
  tracks:{...nutrientTracks},cardFill,
 };
 applyAppearancePalette(true);
 assert.equal(colors.canvas,'#101012');
 assert.equal(colors.accent,'#32D76F');
 assert.equal(colors.rose,nutrientColors.calories);
 assert.equal(colors.orange,nutrientColors.protein);
 assert.equal(colors.olive,nutrientColors.carbohydrates);
 assert.equal(colors.violet,nutrientColors.water);
 assert.equal(nutrientColors.total_fat,'#FFD347');
 assert.deepEqual(macroColors,nutrientColors);
 assert.equal(cardFill,'#202023');
 assert.equal(fixedModalElevation.darkBackdrop,'rgba(0,0,0,0.57)');
 applyAppearancePalette(false);
 assert.deepEqual(colors,original.colors);
 assert.deepEqual(nutrientColors,original.nutrients);
 assert.deepEqual(macroColors,original.macros);
 assert.deepEqual(nutrientTracks,original.tracks);
 assert.equal(cardFill,original.cardFill);
});

test('shared FixedModal elevation and dismissal completion include all close paths',()=>{
 const modal=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 const more=readFileSync('src/ui/MoreSheet.tsx','utf8');
 const shell=readFileSync('src/ui/Shell.tsx','utf8');
 assert.match(modal,/fixed-modal-dark-elevation/);
 assert.match(modal,/fixedModalElevation\.darkIllumination/);
 assert.match(modal,/fixedModalElevation\.darkTopRim/);
 assert.match(modal,/fixedModalElevation\.darkBackdrop/);
 assert.match(modal,/onDismissComplete\?\.\(\)/);
 assert.match(modal,/onPress=\{dismiss\}/);
 assert.match(modal,/onRequestClose=\{dismiss\}/);
 assert.match(modal,/if\(g\.dy>145/);
 assert.match(more,/onDismissComplete=\{onDismissComplete\}/);
 assert.match(shell,/registerDismissRecovery/);
 assert.match(shell,/onDismissComplete=\{\(\)=>headerRecovery\.current\(\)\}/);
 assert.match(shell,/onDismissComplete=\{\(\)=>\{cancel\(\);setActiveHeaderAction\(null\);\}\}/);
});
