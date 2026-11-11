import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,mattePaint,cardFill,colors,fixedModalCardFill,flatSelectionColor} from '../../src/ui/tokens';
const src=(p:string)=>readFileSync(p,'utf8');

test('all materials have NO pressed fill by default in light and dark',()=>{
 try{
  for(const dark of [false,true]){
   applyAppearancePalette(dark);
   for(const kind of ['row','card','chip','selection','confirmation','neutral','accent','danger'] as const)
    for(const selected of [false,true]){
     const paint=mattePaint(kind,'modal-card',selected);
     assert.equal(paint.pressed,paint.rest,kind);
    }
   assert.equal(mattePaint('card','content').rest,cardFill);
   assert.equal(mattePaint('card','modal-card').rest,fixedModalCardFill);
   assert.equal(mattePaint('selection','modal-card',true).rest,flatSelectionColor);
   assert.equal(mattePaint('selection','modal-card',false).rest,'transparent');
  }
 }finally{applyAppearancePalette(false);}
});
test('approved opt-in darken and lighten colors affect only one fill plane',()=>{
 try{
  for(const dark of [false,true]){
   applyAppearancePalette(dark);
   assert.deepEqual(mattePaint('row','floating',false,'neutral','darken'),
    {rest:'transparent',pressed:colors.floatingPressed});
   assert.deepEqual(mattePaint('row','modal-card',false,'neutral','darken'),
    {rest:'transparent',pressed:colors.modalCardPressed});
   assert.deepEqual(mattePaint('card','content',false,'neutral','darken'),
    {rest:cardFill,pressed:colors.cardPressed});
   assert.deepEqual(mattePaint('selection','floating',true,'neutral','darken'),
    {rest:'transparent',pressed:colors.floatingPressed});
   assert.deepEqual(mattePaint('selection','floating',false,'neutral','darken'),
    {rest:'transparent',pressed:colors.floatingPressed});
   assert.deepEqual(mattePaint('confirmation','floating',false,'neutral','lighten'),
    {rest:flatSelectionColor,pressed:colors.confirmationLightPressed});
   assert.notEqual(colors.confirmationLightPressed,colors.selectionPressed);
  }
  applyAppearancePalette(true);
  assert.equal(colors.confirmationLightPressed,'rgba(104,107,116,.45)');
  applyAppearancePalette(false);
  assert.equal(colors.confirmationLightPressed,'rgba(232,236,239,.88)');
 }finally{applyAppearancePalette(false);}
});
test('MatteAction has explicit pressed-fill ownership, no implicit selection',()=>{
 const c=src('src/ui/MatteAction.tsx');
 assert.match(c,/feedback='none'/);
 assert.match(c,/mattePaint\(kind,surface,isSelected,selectionTone,feedback\)/);
 assert.match(c,/accessibilityState\?\.checked\?\?false/);
 assert.match(c,/onPressIn=\{tap\?trigger:undefined\}/);
 assert.match(c,/immediate\|\|!tap\?onPress\(\):runAction\(onPress\)/);
 assert.match(c,/useMattePress\(150,rest,pressed,pressMode,false\)/);
 assert.doesNotMatch(c,/const selectedFill=/);
 assert.match(c,/rowOverlay=grouped&&feedback!=='none'/);
 assert.doesNotMatch(c,/touchOnly|settleBeforeAction/);
 assert.match(c,/indicatorSize\?'transparent':rowOverlay\?rest:color/);
 assert.doesNotMatch(c,/restFill|pressedFill|usePressPop|GlassSurface/);
});
test('only explicitly approved screen consumers opt into fills',()=>{
 for(const p of ['src/ui/SharedList.tsx','src/ui/MealSection.tsx',
  'src/ui/Shell.tsx','app/food-log.tsx','src/ui/LoggingModal.tsx',
  'src/ui/FormDropdowns.tsx','src/ui/MealChoiceField.tsx'])
  assert.match(src(p),/feedback="darken"/,p);
 for(const p of ['app/(main)/today.tsx','app/food-log.tsx','src/ui/ModalPresentation.tsx'])
  assert.match(src(p),/kind="confirmation" feedback="lighten"/,p);
 for(const p of ['src/ui/PeriodNavPill.tsx','src/ui/NutritionFacts.tsx',
  'app/appearance.tsx','app/profile.tsx'])
  assert.doesNotMatch(src(p),/feedback="darken"|feedback="lighten"/,p);
 // The user explicitly authorized reliable widget list/section presses;
 // their feedback now belongs to the shared MatteAction rather than being inert.
 assert.match(src('src/ui/WidgetManager.tsx'),/surface="modal-sheet" feedback="darken"/);
 assert.match(src('src/ui/WidgetManager.tsx'),/surface="modal-card" feedback="darken"/);
 assert.ok(src('src/ui/MoreSheet.tsx').includes('<MoreSheetContent onNavigate={onNavigate}'));
 assert.ok(src('src/ui/MoreSheetContent.tsx').includes('<ListSection'));
 assert.ok(src('src/ui/MoreSheetContent.tsx').includes('<ListRow'));
 assert.ok(src('src/ui/SharedList.tsx').includes('kind="row" feedback="darken"'));
 assert.doesNotMatch(src('src/ui/MealSection.tsx'),/backgroundColor:pressOverlayFill/);
 assert.match(src('src/ui/FlatIconAction.tsx'),/transform:\[\{scale:glyphScale\}\]/);
 assert.match(src('src/ui/FlatIconAction.tsx'),/1,1\.18/);
 assert.doesNotMatch(src('src/ui/FlatIconAction.tsx'),/backgroundColor:/);
 assert.match(src('src/ui/WidgetManager.tsx'),/Animated.timing\(translate/);
 assert.match(src('src/ui/WidgetManager.tsx'),/Animated\.sequence\(\[/);
 assert.match(src('src/ui/WidgetManager.tsx'),/outputRange:\[fixedModalCardFill,colors\.modalCardPressed\]/);
 assert.match(src('src/ui/WidgetManager.tsx'),/measuredHeight\.current/);
 assert.match(src('src/ui/SharedList.tsx'),/return <MatteAction grouped/);
 assert.match(src('src/ui/MatteAction.tsx'),/backgroundColor:pressed,opacity:tone/);
 assert.doesNotMatch(src('src/ui/useMattePress.ts'),/Platform.OS==='ios'\?60:minimumMs/);
 assert.doesNotMatch(src('src/ui/WidgetManager.tsx'),/\(from-index\)\*62/);
});
test('existing glass/nav and new camera/Voice corrections stay separate',()=>{
 assert.match(src('src/ui/GlassSurface.tsx'),/backgroundColor:pressOverlayFill/);
 assert.match(src('src/ui/Shell.tsx'),/<SlidingSelectionFill radius=\{29\} moving=\{sliding\}/);
 assert.match(src('src/ui/MetricTile.tsx'),/useMattePress\(/);
 assert.doesNotMatch(src('app/(main)/insights.tsx'),/Add your first Insight|insight-add/);
 assert.match(src('src/ui/widgetPresets.ts'),/lockedInsightMetrics:WidgetMetric\[\]=\['streak','calories'\]/);
 const voice=src('src/ui/VoiceRecorderModal.tsx');
 assert.match(voice,/label="Close voice recording"/);
 assert.match(voice,/label="Retry voice recording"/);
 assert.match(voice,/label="Continue" variant="solidAccent"/);
 const camera=src('src/ui/CameraCapture.tsx');
 for(const label of ['Choose gallery photo','Toggle barcode flash','Flip camera'])
  assert.ok(camera.includes('label="'+label+'"'));
});
