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
 assert.match(action,/useMattePress\(150,rest,pressed,pressMode,false\)/);
 assert.match(action,/onPress=\{\(\)=>immediate\|\|!tap\?onPress\(\):runAction\(onPress\)/);
 assert.doesNotMatch(action,/touchOnly|settleBeforeAction|minimumMs===0|queueActions/);
 const actionMenu=source('src/ui/MealSection.tsx');
 const moreHost=source('src/ui/MoreSheet.tsx');
 const moreContent=source('src/ui/MoreSheetContent.tsx');
 const shared=source('src/ui/SharedList.tsx');
 const dropdown=source('src/ui/FormDropdowns.tsx');
 const destination=source('src/ui/MealChoiceField.tsx');
 for(const [name,file] of [['meal menu',actionMenu],['dropdown',dropdown],
  ['destination meals',destination],['shared menu/list rows',shared]] as const){
  assert.match(file,/feedback="darken"/,name);
 }
 assert.ok(moreHost.includes('<MoreSheetContent onNavigate={onNavigate}'));
 assert.ok(moreContent.includes('<ListSection'));
 assert.ok(moreContent.includes('<ListRow'));
 assert.ok(shared.includes('kind="row" feedback="darken"'));
 assert.match(actionMenu,/surface="floating" feedback="darken" onPress=\{onPress\}/);
 assert.match(dropdown,/kind="selection" surface="floating" feedback="darken" pressMode="tap"/);
 assert.match(destination,/feedback="darken" pressMode="tap"/);
});

test('no explicitly shaded matte control silently bypasses the common dwell',()=>{
 for(const path of ['src/ui/MoreSheet.tsx','src/ui/MealSection.tsx',
  'src/ui/FormDropdowns.tsx','src/ui/MealChoiceField.tsx',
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
 assert.doesNotMatch(action,/const selectedFill=/);
 assert.match(action,/rowOverlay=grouped&&feedback!=='none'/);
 assert.match(action,/backgroundColor:pressed,opacity:tone/);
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

test('header pill uses current whole-capsule glass feedback and stable actions',()=>{
 const hook=source('src/ui/usePressPop.ts'),shell=source('src/ui/Shell.tsx');
 const native=source('src/ui/NativeAdaptiveHeader.ios.tsx');
 for(const role of ['onRestRef.current?.()',"AppState.addEventListener('change'",
  "document.addEventListener('visibilitychange'","pressedAt.current=0;"])
  assert.ok(hook.includes(role),'missing press recovery: '+role);
 for(const role of ['queueActions:true,nativeGrowth:true',
  'minimumMs:glassActionFeedbackMs,nativeImmediate:showNativeActionGlass',
  'testID="header-fallback-material" pointerEvents="none"',
  'height:HEADER_ACTION_PILL_HEIGHT,transform:[{scale}]',
  'interactive halo shine={shine} testID="header-capsule-surface"',
  'testID="header-fallback-hit-targets" pointerEvents="box-none"',
  'const buttonStyle={width:44,height:44,',
  'onPressIn={trigger} onPressOut={release} onTouchCancel={cancel}',
  'registerDismissRecovery(()=>cancelRef.current())',
  'runAction(()=>{if(latestHeaderPath.current===pathname)handle(action);})',
  "if(action==='share'){release();handle(action);return;}",
  'const menuOpen=!showNativeActionGlass&&'])
  assert.ok(shell.includes(role),'missing current header behavior: '+role);
 assert.equal((native.match(/glassEffect\(/g)||[]).length,1);
 assert.doesNotMatch(shell,/setActiveHeaderAction|consumedHeaderHold|header-action-shine-|headerRegionScale|onLongPress=\{Platform.OS==='ios'/);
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
