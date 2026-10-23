import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FIXED_MODAL_HEADER_HEIGHT,scrollBlurStrength} from '../../src/ui/headerMaterialMath';

test('optical blur is completely absent without overlap and progresses smoothly',()=>{
 assert.equal(scrollBlurStrength(0,12,60),0);
 assert.equal(scrollBlurStrength(12,12,60),0);
 assert.equal(scrollBlurStrength(42,12,60),.5);
 assert.equal(scrollBlurStrength(72,12,60),1);
 assert.equal(scrollBlurStrength(300,12,60),1);
 assert.equal(scrollBlurStrength(-10,12,60),0);
 assert.equal(scrollBlurStrength(NaN,12,60),0);
});

test('fixed sheet diffusion ends at its 68px controls, not a large painted band',()=>{
 assert.equal(FIXED_MODAL_HEADER_HEIGHT,68);
 const modal=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 assert.match(modal,/ModalHeaderBlur height=\{FIXED_MODAL_HEADER_HEIGHT\}/);
 assert.match(modal,/strength=\{scrollBlurStrength\(blurOffset,0,24\)\}/);
 assert.doesNotMatch(modal,/ModalHeaderBlur height=\{114\}/);
});

test('ordinary cards remain quieter than the web Liquid Glass material',()=>{
 const tokens=readFileSync('src/ui/tokens.ts','utf8');
 const glass=readFileSync('src/ui/GlassSurface.tsx','utf8');
 const chrome=readFileSync('src/ui/HeaderChrome.tsx','utf8');
 assert.match(tokens,/cardFill='#F6F7F8'/);
 assert.match(glass,/floating:\{fill:'rgba\(255,255,255,\.83\)'/);
 assert.match(chrome,/blur\(21px\)/);
 assert.doesNotMatch(chrome,/blur\(38px\)|blur\(23px\)/);
});
