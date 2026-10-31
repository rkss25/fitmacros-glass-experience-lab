import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,mattePaint,colors} from '../../src/ui/tokens';

const source=(path:string)=>readFileSync(path,'utf8');

test('menu rows, dropdown options and widgets share the SAME matte press duration and action lifecycle',()=>{
 const hook=source('src/ui/useMattePress.ts');
 const action=source('src/ui/MatteAction.tsx');
 const widgets=source('src/ui/MetricTile.tsx');
 assert.match(hook,/useMattePress\(minimumMs=150,/);
 assert.match(widgets,/useMattePress\(\)/);
 assert.match(action,/useMattePress\(150,rest,pressed,pressMode,selectedFill\)/);
 assert.match(action,/onPress=\{\(\)=>immediate\|\|!tap\?onPress\(\):runAction\(onPress\)/);
 assert.doesNotMatch(action,/touchOnly|settleBeforeAction|minimumMs===0|queueActions/);
 const actionMenu=source('src/ui/MealSection.tsx');
 const more=source('src/ui/MoreSheet.tsx');
 const dropdown=source('src/ui/FormDropdowns.tsx');
 const destination=source('src/ui/MealDestinationSheet.tsx');
 for(const [name,file] of [['meal menu',actionMenu],['more menu',more],
  ['dropdown',dropdown],['destination meals',destination]] as const){
  assert.match(file,/feedback="darken"/,name);
 }
 assert.match(actionMenu,/surface="floating" feedback="darken" onPress=\{onPress\}/);
 assert.match(more,/kind="row" surface="modal-card" feedback="darken"/);
 assert.match(dropdown,/kind="selection" surface="floating" feedback="darken" pressMode="tap"/);
 assert.match(destination,/kind="selection" surface="floating" feedback="darken" pressMode=\{copy\?'selection':'tap'\}/);
});

test('no explicitly shaded matte control silently bypasses the common dwell',()=>{
 for(const path of ['src/ui/MoreSheet.tsx','src/ui/MealSection.tsx',
  'src/ui/FormDropdowns.tsx','src/ui/MealDestinationSheet.tsx',
  'app/food-log.tsx','app/(main)/library.tsx','src/ui/LoggingModal.tsx',
  'app/(main)/today.tsx','src/ui/ModalPresentation.tsx']){
  const tags=[...source(path).matchAll(/<MatteAction\b[\s\S]*?>/g)].map(hit=>hit[0]);
  for(const tag of tags){
   if(/feedback="(?:darken|lighten)"/.test(tag))
    assert.doesNotMatch(tag,/\bimmediate\b/,path+': feedback-bearing action must use shared runAction');
  }
 }
});

test('single-select tap and multi-select toggle use the same selected material without double feedback',()=>{
 const hook=source('src/ui/useMattePress.ts');
 const action=source('src/ui/MatteAction.tsx');
 assert.match(hook,/mode:MattePressMode='tap',selected=false/);
 assert.match(hook,/selected\?pressedColor:mode==='selection'\?restColor:/);
 assert.match(action,/onPressIn=\{tap\?trigger:undefined\}/);
 assert.match(action,/onPressOut=\{tap\?release:undefined\}/);
 assert.match(action,/selectedFill=feedback!=='none'&&kind==='selection'&&isSelected/);
 assert.match(action,/WebkitTapHighlightColor:'transparent'/);
 assert.doesNotMatch(action,/touchOnly|settleBeforeAction/);
});

test('dropdown selected state never changes its matte press palette mid-release',()=>{
 try{
  for(const isDark of [false,true]){
   applyAppearancePalette(isDark);
   const selected=mattePaint('selection','floating',true,'neutral','darken');
   const other=mattePaint('selection','floating',false,'neutral','darken');
   assert.deepEqual(selected,other);
   assert.equal(selected.rest,'transparent');
   assert.equal(selected.pressed,colors.floatingPressed);
  }
 }finally{applyAppearancePalette(false);}
});

test('header pill uses shared glass recovery on normal release, interruption and dismissal',()=>{
 const hook=source('src/ui/usePressPop.ts'),shell=source('src/ui/Shell.tsx');
 assert.match(hook,/onRest\?:\(\)=>void/);
 assert.match(hook,/start\(\(\{finished\}\)=>\{if\(finished\)finishRest\(\);\}\)/);
 assert.match(hook,/onRestRef\.current\?\.\(\)/);
 assert.match(hook,/const onBlur=\(\)=>cancel\(\)/);
 assert.match(hook,/AppState\.addEventListener\('change'/);
 assert.match(hook,/pressedAt\.current=0;/);
 assert.match(shell,/nativeGrowth:true,onRest:\(\)=>setActiveHeaderAction\(null\)/);
 assert.match(shell,/registerDismissRecovery\(\(\)=>cancelRef\.current\(\)\)/);
 assert.match(shell,/onDismissComplete=\{cancel\}/);
 assert.match(shell,/onLongPress=\{Platform.OS==='ios'\?/);
 assert.match(shell,/consumedHeaderHold\.current===action/);
 assert.match(shell,/onPressOut=\{release\}/);
 assert.doesNotMatch(shell,/setHeaderHoldLabel|compactAction/);
 assert.doesNotMatch(shell,/finally\{[\s\S]*?cancel\(\)/);
 assert.match(shell,/Never reset again from an/);
 assert.doesNotMatch(shell,/cancel\(\);setActiveHeaderAction\(null\)/);
 assert.match(shell,/void share\(\);/);
 assert.match(shell,/onPressIn=\{navDown\} onPressOut=\{navUp\}/);
 assert.match(shell,/onPress=\{\(\)=>\{motionMove\(index\);if\(active!==item\.route\)router\.replace\(item\.route\);\}\}/);
});

test('unrelated interaction roles remain specialized and unmodified',()=>{
 const flat=source('src/ui/FlatIconAction.tsx');
 const widget=source('src/ui/WidgetManager.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 assert.match(flat,/useFlatIconMotion/);
 assert.match(flat,/outputRange:\[1,1\.18\]/);
 assert.doesNotMatch(flat,/backgroundColor:/);
 assert.match(widget,/Animated\.sequence\(\[/);
 assert.match(widget,/outputRange:\[fixedModalCardFill,colors\.modalCardPressed\]/);
 assert.match(modal,/Animated\.spring\(appearScale/);
 assert.match(glass,/glassEffectStyle=\{variant==='selection'/);
});
