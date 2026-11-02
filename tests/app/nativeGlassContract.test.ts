import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {positionAnchoredMenu} from '../../src/ui/modalGeometry';

const source=(file:string)=>readFileSync(file,'utf8');

test('native iOS Liquid Glass remains guarded and navigation glide stays native',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(glass,/Platform\.OS==='ios'&&isGlassEffectAPIAvailable\(\)&&isLiquidGlassAvailable\(\)/);
 assert.match(glass,/<GlassView/);
 assert.match(glass,/isInteractive=\{interactive\}/);
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(source('src/ui/NativeAdaptiveHeader.ios.tsx'),/buttonStyle\('plain'\)/);
 assert.match(source('src/ui/NativeAdaptiveHeader.ios.tsx'),/glassEffect\(\{shape:'capsule'/);
 assert.doesNotMatch(shell,/<GlassContainer spacing=/);
 assert.match(shell,/Animated\.timing\(position/);
});
test('exactly two shared modal presentations plus fullscreen camera',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const camera=source('src/ui/FullscreenCamera.tsx');
 const nutrition=source('src/ui/NutritionFacts.tsx');
 assert.match(modal,/export function FloatingModal/);
 assert.match(modal,/export function FixedModal/);
 assert.match(camera,/export function FullscreenCamera/);
 assert.doesNotMatch(nutrition,/OverlaySheet|presentation='compact'/);
 assert.match(modal,/dirty\?\:boolean/);
 assert.match(modal,/Discard changes\?/);
 assert.match(modal,/variant="popup"/);
 assert.match(source('src/ui/LiquidAccentAction.tsx'),/variant="solidAccent"/);
 assert.match(modal,/<MatteAction label="Keep editing" kind="confirmation" feedback="lighten"/);
 assert.match(modal,/<Check size=\{23\}.*color="#FFFFFF"/);
});
test('frosted surfaces have a centered micro-halo and six localized specular paths',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(glass,/borderWidth:0/);
 assert.match(glass,/webGlassHalo/);
 assert.match(glass,/0 0 2\.5px/);
 assert.match(glass,/shadowOffset:\{width:0,height:0\}/);
 assert.match(glass,/glassRimPaths/);
 assert.match(glass,/paths\.topLeft/);
 assert.match(glass,/paths\.bottomRight/);
 assert.doesNotMatch(glass,/innerRim:|borderColor:/);
 assert.match(glass,/if\(canNativeGlass&&!reduced\)/);
 assert.match(glass,/!reduced&&<ReflectiveRim/);
 assert.doesNotMatch(source('src/ui/ModalPresentation.tsx'),/0 7px 20px/);
 assert.doesNotMatch(shell,/textShadow|text-shadow|<EdgeBlur edge="bottom"/);
 assert.match(shell,/<EdgeBlur edge="top"/);
 assert.match(shell,/const fadeBottom=headerBottom\+28/);
});
test('flat-rest and moving-glass selectors share one authority',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const shell=source('src/ui/Shell.tsx');
 const detail=source('app/metric.tsx');
 const diary=source('src/ui/DayCarousel.tsx');
 assert.match(glass,/export function FlatSelectionFill/);
 assert.match(glass,/export function SlidingSelectionFill/);
 assert.match(glass,/if\(canNativeGlass&&!reduced\)\{/);
 assert.match(glass,/shadowOpacity:0,elevation:0/);
 assert.match(glass,/navigation:/);
 assert.match(glass,/solidAccent:/);
 assert.match(glass,/tabHighlight:/);
 assert.match(shell,/<SlidingSelectionFill radius=/);
 assert.match(shell,/duration:285/);
 assert.match(detail,/<SlidingSelectionFill radius=/);
 assert.match(detail,/moving=\{indicatorMoving\}/);
 assert.match(detail,/testID="metric-period-tabs"/);
 assert.match(source('src/ui/PeriodNavPill.tsx'),/flatCardSurface/);
 assert.doesNotMatch(source('src/ui/PeriodNavPill.tsx'),/GlassSurface/);
 assert.match(diary,/variant="solidAccent"/);
});
test('meal menu is anchored and delete confirmations only occur on explicit buttons',()=>{
 const meal=source('src/ui/MealSection.tsx'),today=source('app/(main)/today.tsx');
 assert.match(meal,/placement="anchored"/);
 assert.match(meal,/anchorRect=\{entryMenu\?entryAnchor:menuAnchor\}/);
 assert.match(meal,/'Copy All':'Copy'/);
 assert.match(meal,/'Move All':'Move'/);
 assert.match(meal,/'Delete All':'Delete'/);
 assert.match(meal,/onDeleteAll/);
 assert.match(today,/<MatteAction label="Cancel deletion" kind="confirmation" feedback="lighten"/);
 assert.doesNotMatch(today,/backgroundColor:'#E9EAEC'/);
 assert.doesNotMatch(today,/backgroundColor:'#F7E5E6'/);
 assert.match(today,/\{pendingDeleteMeal\?'Delete All':'Delete'\}/);
 assert.match(today,/deleteEntries\(mealEntryIds/);
});
test('anchored menu flips upwards near bottom and clamps edges',()=>{
 const viewport={width:390,height:800,top:45,bottom:34},menu={width:230,height:146};
 const top=positionAnchoredMenu({x:8,y:95,width:44,height:44},viewport,menu);
 assert.equal(top.openAbove,false);assert.ok(top.left>=12);assert.ok(top.top>=139);
 const bottom=positionAnchoredMenu({x:360,y:685,width:25,height:44},viewport,menu);
 assert.equal(bottom.openAbove,true);
 assert.ok(bottom.left+menu.width<=378);
 assert.ok(bottom.top+bottom.height<=685);
 const narrow=positionAnchoredMenu({x:0,y:335,width:30,height:44},
  {width:270,height:450,top:24,bottom:24},{width:230,height:320});
 assert.ok(narrow.left>=12);assert.ok(narrow.top>=24);
 assert.ok(narrow.height<=320);
});
test('metric period picker remains outside the chart surface',()=>{
 const metric=source('app/metric.tsx');
 const chart=metric.indexOf('<TrendChart points='),cardEnd=metric.indexOf('  </View>\n  {canTrend&&<View',chart);
 const nav=metric.indexOf('<PeriodNavPill',chart);
 assert.match(metric.slice(nav,nav+130),/testID="insights-period-navigation-pill"/);
 assert.ok(chart>=0&&cardEnd>chart&&nav>cardEnd);
});
