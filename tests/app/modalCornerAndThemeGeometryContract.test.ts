import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fixedModalTop,modalHeaderSideInset,modalHeaderVerticalPadding,MODAL_FALLBACK_ACTION_CLEARANCE,CALENDAR_HEADER_TOP_PADDING,MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT,centeredHeaderOffset,largeModalRadius,iosModalCornerRadius} from '../../src/ui/headerMaterialMath';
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
 // Two different shell curves, but the SAME clearance on each platform.
 // 44pt hit boxes do not grow or move in their layout slots.
 assert.equal(CALENDAR_HEADER_TOP_PADDING,12);
 assert.equal(MODAL_FALLBACK_ACTION_CLEARANCE,16);
 assert.deepEqual(modalHeaderVerticalPadding(false,68),{top:8,bottom:0});
 assert.deepEqual(modalHeaderVerticalPadding(true,78),{top:0,bottom:0});
 assert.deepEqual(modalHeaderVerticalPadding(false,60,44,12),{top:0,bottom:8});
 assert.deepEqual(modalHeaderVerticalPadding(true,60,44,12),{top:0,bottom:6});
 assert.equal(modalHeaderSideInset(34,68-8,44,8),16);
 assert.equal(modalHeaderSideInset(39,60-8,44,12),16);
 assert.equal(modalHeaderSideInset(44,60-8,44,12),16);
 assert.equal(modalHeaderSideInset(34,78,44),17);
 assert.equal(modalHeaderSideInset(39,60-6,44,12),17);
 assert.equal(modalHeaderSideInset(44,60-6,44,12),17);
 assert.match(modal,/paddingHorizontal:headerSideInset,justifyContent:'space-between'/);
 assert.match(modal,/modalHeaderVerticalPadding\(Platform\.OS==='ios',headerHeight,headerActionSize\)/);
 assert.match(modal,/headerHeight-headerVertical\.top-headerVertical\.bottom,headerActionSize,headerVertical\.top/);
 assert.match(modal,/modalHeaderVerticalPadding\(Platform\.OS==='ios',calendarHeaderHeight,HEADER_ACTION_SIZE,calendarHeaderTopPadding\)/);
 assert.match(modal,/calendarHeaderHeight-calendarHeaderVertical\.top-calendarHeaderVertical\.bottom,HEADER_ACTION_SIZE/);
 assert.match(modal,/paddingTop:headerVertical\.top,paddingBottom:headerVertical\.bottom/);
 assert.match(modal,/paddingTop:calendarHeaderVertical\.top,paddingBottom:calendarHeaderVertical\.bottom/);
 assert.match(modal,/const calendarHeaderHeight=60/);
 // Both shell heights and the measured fixed-sheet top remain unchanged.
 // Previous corrective typecheck failure: dimensions must be declared before inset.
 const rowDeclaration=modal.indexOf("const headerHeight=Platform.OS");
 const sizeDeclaration=modal.indexOf("const headerActionSize=HEADER_ACTION_SIZE");
 const insetDeclaration=modal.indexOf("const headerSideInset=modalHeaderSideInset(");
 assert.ok(rowDeclaration>=0&&sizeDeclaration>=0&&insetDeclaration>=0);
 assert.ok(rowDeclaration<insetDeclaration&&sizeDeclaration<insetDeclaration,
  'header row dimensions must be declared before the shared geometry is evaluated');
 assert.match(modal,/calendarHeaderTopPadding=CALENDAR_HEADER_TOP_PADDING/);
 assert.match(modal,/paddingTop:calendarHeaderTopPadding/);
 assert.match(modal,/paddingHorizontal:calendarHeaderInset/);
 assert.match(modal,/const headerActionSize=HEADER_ACTION_SIZE/);
 assert.match(modal,/holdPreview=\{false\}/);
 assert.match(source('src/ui/GlassSurface.tsx'),/holdPreview\?:boolean/);
 assert.match(modal,/style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/style=\{\{width:HEADER_ACTION_SIZE,height:HEADER_ACTION_SIZE\}\}/);
});

test('only modal shells have native Apple continuous corners; fallback and cards remain circular',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 const tokens=source('src/ui/tokens.ts');
 const day=source('src/ui/DayCarousel.tsx');
 assert.match(modal,/const modalCurve=Platform.OS==='ios'\?\{borderCurve:'continuous' as const\}:\{\}/);
 assert.match(modal,/modalShell/);
 assert.match(modal,/calendarRadius=Platform\.OS==='ios'\?iosModalCornerRadius\(insets\.top,\(width-calendarWidth\)\/2\):largeModalRadius\(width\)/);
 assert.match(modal,/topRadius=Platform.OS==='ios'\?iosModalCornerRadius\(insets\.top\):radii.fixedModalTop/);
 assert.match(modal,/borderRadius:floatingRadius,\.\.\.modalCurve,overflow:'hidden'/);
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
 assert.match(modal,/const maximumSheetHeight=Math.max\(0,usable-modalTop\)/);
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

test('modal corner and action clearance remain equivalent across phone widths and safe-area variants',()=>{
 for(const ios of [false,true]){
  const expected=ios?17:16;
  const fixedHeight=ios?78:68;
  const fixedPadding=modalHeaderVerticalPadding(ios,fixedHeight);
  const fixedRowHeight=fixedHeight-fixedPadding.top-fixedPadding.bottom;
  const fixedTop=fixedPadding.top+centeredHeaderOffset(fixedRowHeight,44);
  const fixedSide=modalHeaderSideInset(34,fixedRowHeight,44,fixedPadding.top);
  assert.equal(fixedTop,expected);
  assert.equal(fixedSide,expected);
  for(const width of [320,375,390,428,560,768]){
   const radius=largeModalRadius(width);
   const calendarPadding=modalHeaderVerticalPadding(ios,60,44,CALENDAR_HEADER_TOP_PADDING);
   const calendarRowHeight=60-calendarPadding.top-calendarPadding.bottom;
   const calendarTop=CALENDAR_HEADER_TOP_PADDING+calendarPadding.top+
    centeredHeaderOffset(calendarRowHeight,44);
   const calendarSide=modalHeaderSideInset(radius,calendarRowHeight,44,
    CALENDAR_HEADER_TOP_PADDING+calendarPadding.top);
   assert.equal(calendarTop,expected,'calendar top width '+width+' ios '+ios);
   assert.equal(calendarSide,expected,'calendar side width '+width+' ios '+ios);
   assert.equal(calendarTop,fixedTop);
   assert.equal(calendarSide,fixedSide);
  }
  for(const safeTop of [0,20,44,47,59,62]){
   if(ios){
    assert.ok(iosModalCornerRadius(safeTop)>=iosModalCornerRadius(safeTop,17));
    assert.ok(iosModalCornerRadius(safeTop,17)>=28);
   }
   const sheetTop=fixedModalTop(safeTop,ios);
   assert.ok(sheetTop>=Math.max(8,safeTop)+8);
  }
 }
});

test('FixedModal header gesture belongs to the centered title, never X/Check hit targets',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 assert.match(modal,/<View testID="fixed-modal-header" style=\{\{/);
 assert.match(modal,/<Animated.Text \{\.\.\.pan.panHandlers\} accessibilityRole="header"/);
 assert.doesNotMatch(modal,/<View[^\n>]*pan\.panHandlers[^\n>]*style=/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/paddingHorizontal:headerSideInset,justifyContent:'space-between'/);
 assert.match(modal,/style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(glass,/onTouchCancel=\{\(\)=>\{cancel\(\);if\(heldRef\.current\)grow\(false\);consumedHold.current=false;\}\}/);
 assert.match(modal,/<View testID="floating-calendar-header"/);
});
