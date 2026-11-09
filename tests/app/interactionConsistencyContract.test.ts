import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {
 applyAppearancePalette,colors,nutrientColors,macroColors,
 flatSelectionColor,flatSelectionSolid,pressOverlayFill,
 cardFill,searchFieldFill,fixedModalFill,fixedModalCardFill
} from '../../src/ui/tokens';

function source(path:string){return readFileSync(path,'utf8');}
function tsFiles(root:string):string[]{
 const files:string[]=[];
 for(const entry of readdirSync(root,{withFileTypes:true})){
  const path=join(root,entry.name);
  if(entry.isDirectory())files.push(...tsFiles(path));
  else if(/\.tsx?$/.test(path))files.push(path);
 }
 return files;
}
function brightness(hex:string):number{
 const x=hex.replace('#','');
 const parts=[0,2,4].map(i=>parseInt(x.slice(i,i+2),16));
 return parts[0]!*.2126+parts[1]!*.7152+parts[2]!*.0722;
}

test('canonical system-blue accent replaces the old green while nutrient colors remain intact',()=>{
 const files=[...tsFiles('app'),...tsFiles('src/ui')];
 for(const f of files)assert.doesNotMatch(source(f),/colors\.forest(?:Deep|Light)?\b|\bforestDeep\b|\bforestLight\b/,f);
 assert.equal(Object.prototype.hasOwnProperty.call(colors,'forest'),false);
 assert.equal(Object.prototype.hasOwnProperty.call(colors,'forestDeep'),false);
 assert.equal(Object.prototype.hasOwnProperty.call(colors,'forestLight'),false);
 const originalNutrients={...nutrientColors},originalMacros={...macroColors};
 try{
  applyAppearancePalette(false);
  assert.equal(colors.accent,'#007AFF');
  applyAppearancePalette(true);
  assert.equal(colors.accent,'#0A84FF');
  assert.deepEqual(nutrientColors,originalNutrients);
  assert.deepEqual(macroColors,originalMacros);
 }finally{applyAppearancePalette(false);}
});

test('shared light-silver selector and matte press surfaces remain perceptually aligned in both themes',()=>{
 try{
  applyAppearancePalette(false);
  assert.equal(flatSelectionColor,'rgba(173,183,196,.18)');
  assert.equal(flatSelectionSolid,'#E7E7EB');
  assert.equal(colors.cardPressed,flatSelectionSolid);
  applyAppearancePalette(true);
  assert.equal(flatSelectionColor,'rgba(205,212,222,.15)');
  assert.equal(flatSelectionSolid,'#3A3C41');
  assert.equal(colors.cardPressed,flatSelectionSolid);
  assert.equal(colors.modalCardPressed,flatSelectionSolid);
  assert.ok(brightness(flatSelectionSolid)>brightness(cardFill));
  assert.equal(cardFill,'#1C1C1D');
  const glass=source('src/ui/GlassSurface.tsx');
  const shell=source('src/ui/Shell.tsx');
  const detail=source('app/metric.tsx');
  assert.match(glass,/return <FlatSelectionFill/);
  assert.match(glass,/backgroundColor:flatSelectionColor/);
  assert.match(glass,/solid:variant==='selection'\|\|variant==='tabHighlight'\?flatSelectionSolid/);
  assert.match(glass,/if\(canNativeGlass&&!reduced\)\{/);
  assert.match(shell,/<SlidingSelectionFill radius=\{29\} moving=\{sliding\}/);
  assert.match(detail,/<SlidingSelectionFill radius=\{22\} moving=\{indicatorMoving\}/);
 }finally{applyAppearancePalette(false);}
});

test('glass shine stays separate; widgets and food entries darken',()=>{
 const header=source('src/ui/Shell.tsx'),glass=source('src/ui/GlassSurface.tsx'),
  meal=source('src/ui/MealSection.tsx');
 for(const [name,text] of [['header',header],['glass',glass]] as const){
  assert.match(text,/backgroundColor:pressOverlayFill/,name);
 }
 assert.doesNotMatch(meal,/backgroundColor:pressOverlayFill/);
 assert.doesNotMatch(meal,/rgba\(221,227,233/);
 assert.doesNotMatch(meal,/rgba\(255,255,255,\.42/);
 assert.doesNotMatch(header,/rgba\(255,255,255,\.52/);
 assert.doesNotMatch(glass,/#1F2B35|rgba\(31,43,53/);
 try{
  applyAppearancePalette(false);
  assert.equal(pressOverlayFill,'rgba(255,255,255,.42)');
  applyAppearancePalette(true);
  assert.equal(pressOverlayFill,'rgba(255,255,255,.18)');
  assert.equal(colors.cardPressed,'#3A3C41');
  assert.ok(brightness(colors.cardPressed)>brightness(cardFill));
 }finally{applyAppearancePalette(false);}
});

test('Share preserves synchronous browser activation and shared header recovery',()=>{
 const src=source('src/ui/Shell.tsx');
 for(const role of ["if(action==='share')","await navigator.share",
  'await navigator.clipboard.writeText',
  "if(action==='share'){release();handle(action);return;}",
  'runAction(()=>{if(latestHeaderPath.current===pathname)handle(action);})',
  'queueActions:true,nativeGrowth:true',
  'onPressIn={trigger} onPressOut={release} onTouchCancel={cancel}',
  'testID="header-fallback-hit-targets" pointerEvents="box-none"',
  'setMenuState(current=>({route:pathname,open:current.route===pathname?!current.open:true}))'])
  assert.ok(src.includes(role),'missing current Share/header guarantee: '+role);
 assert.doesNotMatch(src,/setActiveHeaderAction|consumedHeaderHold|onLongPress=\{Platform.OS==='ios'/);
 assert.doesNotMatch(src,/Share fitmacros.*toast/i);
});

test('FixedModal is flat while content cards and field surfaces remain theme aware',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.doesNotMatch(modal,/darkTopRim|fixed-modal-dark-elevation/);
 assert.match(modal,/backgroundColor:fixedModalFill/);
 try{
  applyAppearancePalette(true);
  assert.equal(fixedModalFill,'#1C1C1D');
  assert.equal(fixedModalCardFill,'#2C2C2D');
  assert.equal(searchFieldFill,'#2C2C2D');
  applyAppearancePalette(false);
  assert.equal(fixedModalFill,colors.canvas);
  assert.equal(fixedModalCardFill,cardFill);
  assert.equal(searchFieldFill,'#E9E9ED');
 }finally{applyAppearancePalette(false);}
 for(const f of ['app/food-log.tsx','app/(main)/library.tsx']){
  assert.match(source(f),/backgroundColor:searchFieldFill/,f);
  assert.doesNotMatch(source(f),/backgroundColor:'#E9E9ED'/,f);
 }
 assert.match(source('src/ui/LoggingModal.tsx'),/backgroundColor:searchFieldFill/);
 assert.match(source('app/(main)/today.tsx'),/kind="chip" immediate accessibilityState=\{\{selected:false\}\}/);
});
