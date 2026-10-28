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

test('fixed sheet blur covers the full control row and fades past the bottom divider',()=>{
 assert.equal(FIXED_MODAL_HEADER_HEIGHT,68);
 const modal=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 assert.match(modal,/ModalHeaderBlur height=\{headerHeight\+28\}/);
 assert.match(modal,/strength=\{scrollBlurStrength\(blurOffset,0,24\)\}/);
 assert.doesNotMatch(modal,/ModalHeaderBlur height=\{114\}/);
});

test('ordinary cards remain quieter than the web Liquid Glass material',()=>{
 const tokens=readFileSync('src/ui/tokens.ts','utf8');
 const glass=readFileSync('src/ui/GlassSurface.tsx','utf8');
 const chrome=readFileSync('src/ui/HeaderChrome.tsx','utf8');
 assert.match(tokens,/cardFill='#FBFCFD'/);
 assert.match(glass,/floating:\{fill:'rgba\(255,255,255,\.83\)'/);
 assert.match(chrome,/blur\(21px\)/);
 assert.doesNotMatch(chrome,/blur\(38px\)|blur\(23px\)/);
});

test('header material begins above the title and continues below the full 74pt row',()=>{
 const shell=readFileSync('src/ui/Shell.tsx','utf8');
 assert.match(shell,/const fadeBottom=headerBottom\+28/);
 assert.match(shell,/paddingTop:Math\.max\(insets\.top,8\)/);
 assert.doesNotMatch(shell,/nativeHeader&&scrollY>8&&nativeActionGlass/);
 const insights=readFileSync('app/insights.tsx','utf8');
 assert.doesNotMatch(insights,/useShellScrollProgress/);
 assert.match(insights,/contextAction=\{\{label:'Edit widgets'/);
 // Existing major-screen action-pill shrink remains part of the approved interaction.
 assert.match(shell,/scrollProgress>=\.65/);
 assert.match(shell,/compactAction\?renderCompact\(\):buttons\.map\(renderButton\)/);
});
