import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,mattePaint,pressOverlayFill,colors,flatSelectionColor} from '../../src/ui/tokens';

const file=(path:string)=>readFileSync(path,'utf8');

test('recorded Copy Breakfast selections retain one canonical pressed material until deselected',()=>{
 try{
  for(const dark of [false,true]){
   applyAppearancePalette(dark);
   const unselected=mattePaint('selection','floating',false,'neutral','darken');
   const selected=mattePaint('selection','floating',true,'neutral','darken');
   assert.deepEqual(selected,unselected,'selected and unselected must have identical pressed material');
   assert.equal(selected.rest,'transparent','unselected selection-mode option is not painted');
   assert.equal(selected.pressed,colors.floatingPressed);
   assert.equal(mattePaint('selection','floating',true).rest,flatSelectionColor,
    'unrelated persistent selections keep their existing material');
  }
 }finally{applyAppearancePalette(false);}
 const action=file('src/ui/MatteAction.tsx');
 const hook=file('src/ui/useMattePress.ts');
 assert.match(action,/backgroundColor:indicatorSize\?'transparent':color/);
 assert.doesNotMatch(action,/GlassSurface|usePressPop/);
 assert.match(action,/useMattePress\(150,rest,pressed,pressMode,selectedFill\)/);
 assert.match(action,/WebkitTapHighlightColor:'transparent'/);
 assert.match(action,/pressMode='tap'/);
 assert.match(action,/onPress=\{\(\)=>immediate\|\|!tap\?onPress\(\):runAction\(onPress\)/);
 assert.match(action,/onPressIn=\{tap\?trigger:undefined\}/);
 assert.doesNotMatch(action,/touchOnly|settleBeforeAction|queueActions/);
 assert.doesNotMatch(action,/settleBeforeAction/);
 assert.doesNotMatch(hook,/settleBeforeAction|remaining\(\)\+.*190/);
 assert.match(hook,/mode:MattePressMode='tap',selected=false/);
 assert.match(hook,/selected\?pressedColor:mode==='selection'\?restColor:/);
 assert.match(hook,/minimumMs=150/);
 assert.doesNotMatch(hook,/minimumMs===0/);
 for(const path of ['src/ui/MoreSheet.tsx','src/ui/MealSection.tsx',
  'src/ui/FormDropdowns.tsx','src/ui/MealDestinationSheet.tsx']){
  assert.match(file(path),/feedback="darken"/,path);
 }
});

test('fallback glass illuminates without changing native system material or rim geometry',()=>{
 const glass=file('src/ui/GlassSurface.tsx'),tokens=file('src/ui/tokens.ts');
 try{
  applyAppearancePalette(false);
  assert.equal(pressOverlayFill,'rgba(255,255,255,.42)');
  applyAppearancePalette(true);
  assert.equal(pressOverlayFill,'rgba(255,255,255,.18)');
 }finally{applyAppearancePalette(false);}
 assert.match(tokens,/Glass-only pressed illumination/);
 assert.match(glass,/shine&&!reduced&&<Animated\.View/);
 assert.doesNotMatch(glass,/shine&&variant!=='solidAccent'/);
 assert.match(glass,/isInteractive=\{interactive\}/);
 assert.match(glass,/if\(canNativeGlass&&!reduced\)/);
 assert.match(glass,/ReflectiveRim radius=\{radius\}/);
});

test('flat glyph owner covers utility icons while disclosure and selectors never pop',()=>{
 const flat=file('src/ui/FlatIconAction.tsx');
 assert.match(flat,/export function useFlatIconMotion\(\)/);
 assert.match(flat,/outputRange:\[1,1\.18\]/);
 assert.match(flat,/transform:\[\{scale:glyphScale\}\]/);
 assert.match(flat,/runAction\(onPress\)/);
 assert.doesNotMatch(flat,/backgroundColor:/);
 const meal=file('src/ui/MealSection.tsx');
 assert.match(meal,/useFlatIconMotion\(\)/);
 assert.doesNotMatch(meal,/usePressPop\(/);
 for(const path of ['app/food-log.tsx','app/(main)/library.tsx']){
  assert.match(file(path),/<FlatIconAction label="Clear [\s\S]*?<\/FlatIconAction>/,path);
 }
 assert.doesNotMatch(file('app/metric.tsx'),/usePressPop|small=scale\.interpolate/);
 assert.doesNotMatch(file('src/ui/Disclosure.tsx'),/FlatIconAction|useFlatIconMotion/);
});

test('only the measured moving widget row rounds and paints during reorder',()=>{
 const manager=file('src/ui/WidgetManager.tsx');
 assert.match(manager,/measuredHeight\.current=e\.nativeEvent\.layout\.height/);
 assert.match(manager,/\(from-index\)\*measuredHeight\.current/);
 assert.match(manager,/borderRadius:12,overflow:'hidden',backgroundColor:fill/);
 assert.match(manager,/outputRange:\[fixedModalCardFill,colors\.modalCardPressed\]/);
 assert.doesNotMatch(manager,/outputRange:\[['\"]transparent['\"],colors\.modalCardPressed\]/);
 assert.match(manager,/Animated\.sequence\(\[/);
 assert.doesNotMatch(manager,/\(from-index\)\*62/);
 assert.doesNotMatch(manager,/feedback="darken"|feedback="lighten"/);
 assert.match(file('src/ui/widgetPresets.ts'),/lockedInsightMetrics:WidgetMetric\[\]=\['streak','calories'\]/);
 assert.doesNotMatch(file('app/(main)/insights.tsx'),/Add your first Insight|insight-add/);
});
