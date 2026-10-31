import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FIXED_MODAL_HEADER_HEIGHT,MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT,centeredHeaderOffset,headerTitlePresentation,scrollBlurStrength} from '../../src/ui/headerMaterialMath';

test('optical blur is completely absent without overlap and progresses smoothly',()=>{
 assert.equal(scrollBlurStrength(0,12,60),0);
 assert.equal(scrollBlurStrength(12,12,60),0);
 assert.equal(scrollBlurStrength(42,12,60),.5);
 assert.equal(scrollBlurStrength(72,12,60),1);
 assert.equal(scrollBlurStrength(300,12,60),1);
 assert.equal(scrollBlurStrength(-10,12,60),0);
 assert.equal(scrollBlurStrength(NaN,12,60),0);
});

test('fixed sheet blur covers the full control row and fades without a divider',()=>{
 assert.equal(FIXED_MODAL_HEADER_HEIGHT,68);
 const modal=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 assert.match(modal,/ModalHeaderBlur height=\{Platform\.OS==='ios'\?headerHeight\+16:headerHeight\+28\}/);
 const chrome=readFileSync('src/ui/HeaderChrome.tsx','utf8');
 assert.match(chrome,/height:fixedSheet&&Platform.OS==='ios'\?height-16:'78%'/);
 assert.doesNotMatch(modal,/ModalHeaderBlur height=\{headerHeight\+28\}/);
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
 const insights=readFileSync('app/(main)/insights.tsx','utf8');
 assert.doesNotMatch(insights,/useShellScrollProgress/);
 assert.match(insights,/contextAction=\{\{label:'Edit widgets'/);
 // The title still shrinks, but the three-action pill no longer morphs into a contextual action.
 assert.match(shell,/buttons\.map\(renderButton\)/);
 assert.doesNotMatch(shell,/scrollProgress>=\.65|compactAction|renderCompact|pillWidth/);
});

test('page and fixed-modal action geometry is centered on every platform',()=>{
 assert.equal(MAIN_SCREEN_HEADER_HEIGHT,74);
 assert.equal(HEADER_ACTION_PILL_HEIGHT,44);
 assert.equal(centeredHeaderOffset(74,HEADER_ACTION_PILL_HEIGHT),15);
 assert.equal(centeredHeaderOffset(72,44),14);
 assert.equal(centeredHeaderOffset(68,44),12);
 assert.equal(centeredHeaderOffset(10,44),0);
});

test('large title rests centered and subtitle reveals only with scroll progress',()=>{
 assert.deepEqual(headerTitlePresentation(0),{titleShiftY:11,taglineOpacity:0,taglineShiftY:4});
 assert.deepEqual(headerTitlePresentation(1),{titleShiftY:0,taglineOpacity:1,taglineShiftY:0});
 assert.deepEqual(headerTitlePresentation(.5),{titleShiftY:5.5,taglineOpacity:.5,taglineShiftY:2});
 assert.equal(headerTitlePresentation(-1).taglineOpacity,0);
 assert.equal(headerTitlePresentation(8).taglineOpacity,1);
 assert.equal(headerTitlePresentation(Number.NaN).taglineOpacity,0);
 const shell=readFileSync('src/ui/Shell.tsx','utf8');
 assert.match(shell,/subtitle\?titleShiftY:0/);
 assert.match(shell,/opacity:taglineOpacity/);
 assert.doesNotMatch(shell,/borderBottomWidth:1,borderBottomColor:colors\.line/);
 const fixed=readFileSync('src/ui/ModalPresentation.tsx','utf8');
 assert.doesNotMatch(fixed,/borderBottomWidth:1,borderBottomColor:colors\.line/);
});

test('scroll-only header optical layers remain balanced and not almost solid',()=>{
 const chrome=readFileSync('src/ui/HeaderChrome.tsx','utf8');
 assert.match(chrome,/if\(amount<=\.001\)return null/);
 assert.match(chrome,/rgba\(238,240,241,\.75\)/);
 assert.match(chrome,/height:'78%'/);
 assert.doesNotMatch(chrome,/height:'78%',opacity/);
 assert.match(chrome,/reduceTransparency \? 0\.96 : 0\.62/);
 assert.match(chrome,/offset="100%"[^>]*stopOpacity=\{0\}/);
});
