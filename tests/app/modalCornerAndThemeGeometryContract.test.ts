import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fixedModalTop,modalHeaderSideInset,MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT,centeredHeaderOffset} from '../../src/ui/headerMaterialMath';
import {applyAppearancePalette,colors,cardFill,fixedModalFill,fixedModalCardFill,nutrientColors,mealColors} from '../../src/ui/tokens';

const source=(path:string)=>readFileSync(path,'utf8');

test('FixedModal starts exactly one point above the shared header capsule, but below the safe inset',()=>{
 for(const inset of [0,44,47,59,62]){
  const safe=Math.max(inset,8);
  const nativePill=safe+centeredHeaderOffset(MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT)-6;
  const fallbackPill=safe+centeredHeaderOffset(MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT);
  assert.equal(fixedModalTop(inset,true),Math.max(safe+8,nativePill-1));
  assert.equal(fixedModalTop(inset,false),Math.max(safe+8,fallbackPill-1));
  assert.ok(fixedModalTop(inset,true)>=safe+8);
  assert.ok(fixedModalTop(inset,false)>=safe+8);
  const measured=safe+31;
  assert.equal(fixedModalTop(inset,true,measured),measured-1);
  assert.equal(fixedModalTop(inset,false,measured),measured-1);
  assert.equal(fixedModalTop(inset,true,safe+2),safe+8);
  assert.equal(fixedModalTop(inset,false,Number.NaN),fixedModalTop(inset,false));
 }
});

test('both modal X and Check controls have mirrored insets and 44-point touch geometry',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 // Clearance is measured from the visible sheet boundary to the button,
 // not inferred from its corner radius alone. Both axes must agree.
 assert.equal(modalHeaderSideInset(34,68,44),12); // fallback: (68-44)/2
 assert.equal(modalHeaderSideInset(34,78,44),17); // iOS: (78-44)/2
 assert.equal(modalHeaderSideInset(44,60,44,12),20); // calendar: 12+(60-44)/2
 assert.equal(modalHeaderSideInset(39,60,44,12),20);
 assert.ok(modalHeaderSideInset(34,68,44)>0);
 assert.match(modal,/paddingHorizontal:headerSideInset,justifyContent:'space-between'/);
 assert.match(modal,/modalHeaderSideInset\(topRadius,headerHeight,headerActionSize\)/);
 // A static Vercel TypeScript gate caught a use-before-initialization regression.
 const rowDeclaration=modal.indexOf("const headerHeight=Platform.OS");
 const sizeDeclaration=modal.indexOf("const headerActionSize=44");
 const insetDeclaration=modal.indexOf("const headerSideInset=modalHeaderSideInset(");
 assert.ok(rowDeclaration>=0&&sizeDeclaration>=0&&insetDeclaration>=0);
 assert.ok(rowDeclaration<insetDeclaration&&sizeDeclaration<insetDeclaration,
  'header row dimensions must be declared before the shared geometry is evaluated');
 assert.match(modal,/modalHeaderSideInset\(calendarRadius,calendarHeaderHeight,44,calendarHeaderTopPadding\)/);
 assert.match(modal,/paddingTop:calendarHeaderTopPadding/);
 assert.match(modal,/paddingHorizontal:calendarHeaderInset/);
 assert.match(modal,/const headerActionSize=44/);
 assert.match(modal,/holdPreview=\{false\}/);
 assert.match(source('src/ui/GlassSurface.tsx'),/holdPreview\?:boolean/);
 assert.match(modal,/style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/style=\{\{width:44,height:44\}\}/);
});

test('only modal shells have native Apple continuous corners; fallback and cards remain circular',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 const tokens=source('src/ui/tokens.ts');
 const day=source('src/ui/DayCarousel.tsx');
 assert.match(modal,/const modalCurve=Platform.OS==='ios'\?\{borderCurve:'continuous' as const\}:\{\}/);
 assert.match(modal,/modalShell/);
 assert.match(glass,/borderCurve:modalShell\?'continuous' as const:'circular' as const/);
 assert.doesNotMatch(tokens,/borderCurve/);
 assert.doesNotMatch(day,/borderCurve:'continuous'/);
 assert.doesNotMatch(source('src/ui/Shell.tsx'),/borderCurve:'continuous'/);
});

test('header is never concealed; fixed sheet covers it geometrically without reaching camera',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const shell=source('src/ui/Shell.tsx');
 const chrome=source('src/ui/modalChromeVisibility.ts');
 assert.match(modal,/const modalTop=fixedModalTop\(insets.top,Platform.OS==='ios',headerPill\?\.top\)/);
 assert.match(modal,/const headerPill=useHeaderPillBounds\(\)/);
 assert.match(shell,/publishHeaderPillBounds\(event.nativeEvent.layout.y,event.nativeEvent.layout.height\)/);
 assert.match(modal,/const sheetHeight=Math.max\(0,usable-modalTop\)/);
 assert.doesNotMatch(modal,/setFixedModalHeaderHidden|chromeToken/);
 assert.doesNotMatch(shell,/useFixedModalHeaderHidden|fixedModalHeaderHidden/);
 assert.doesNotMatch(chrome,/useFixedModalHeaderHidden|setFixedModalHeaderHidden/);
 assert.match(modal,/onDismiss=\{Platform.OS==='ios'\?reportDismiss:undefined\}/);
});

test('FoodNoms-neutral theme surfaces change without recoloring the fitmacros accent or nutrients',()=>{
 const nutrients={...nutrientColors};
 const meals={...mealColors};
 try{
  applyAppearancePalette(false);
  assert.equal(colors.canvas,'#F2F2F6');
  assert.equal(cardFill,'#FFFFFF');
  assert.equal(colors.paper,'#FFFFFF');
  assert.equal(fixedModalFill,'#F2F2F6');
  assert.equal(fixedModalCardFill,'#FFFFFF');
  assert.equal(colors.accent,'#007AFF');
  applyAppearancePalette(true);
  assert.equal(colors.canvas,'#000000');
  assert.equal(cardFill,'#1C1C1D');
  assert.equal(colors.paper,'#1C1C1D');
  assert.equal(fixedModalFill,'#1C1C1D');
  assert.equal(fixedModalCardFill,'#2C2C2D');
  assert.equal(colors.accent,'#0A84FF');
  assert.deepEqual(nutrientColors,nutrients);
  assert.deepEqual(mealColors,meals);
 }finally{applyAppearancePalette(false);}
});
