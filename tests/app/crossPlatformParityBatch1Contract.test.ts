import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('native tab tint and neutral system segmented periods remain separate',()=>{
 const native=src('app/(main)/_layout.ios.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const metric=src('app/metric.tsx');
 assert.match(native,/<NativeTabs tintColor=\{colors\.accent\}/);
 assert.match(period,/from '@expo\/ui\/community\/segmented-control'/);
 assert.match(metric,/fontWeight:selected\?'600':'500',color:colors.ink/);
});

test('native iOS system period selector and non-iOS 44pt fallback remain bounded',()=>{
 const metric=src('app/metric.tsx');
 const native=src('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(native,/height:44/);
 assert.match(native,/selectedIndex=\{selectedIndex\}/);
 assert.match(metric,/style=\{\{height:44,borderRadius:22,paddingHorizontal:4/);
 assert.match(metric,/<SlidingSelectionFill radius=\{20\} moving=\{indicatorMoving\}/);
});

test('widget manager has straight separators but rounded temporary reorder feedback',()=>{
 const manager=src('src/ui/WidgetManager.tsx');
 assert.match(manager,/style=\{\[style,\{overflow:'hidden',backgroundColor:fixedModalCardFill,/);
 assert.match(manager,/<Animated.View pointerEvents="none" style=\{\{position:'absolute',top:1,left:0,right:0,bottom:0,\s*borderRadius:12,backgroundColor:fill\}\}\/>/);
 assert.doesNotMatch(manager,/style=\{\[style,\{borderRadius:12,overflow:'hidden'/);
 assert.doesNotMatch(manager,/style=\{\[style,\{overflow:'hidden',backgroundColor:fill,/);
 assert.match(manager,/borderTopWidth:index>0\?1:0,borderTopColor:colors\.line/);
 assert.match(manager,/borderTopWidth:index\?1:0,borderTopColor:colors\.line/);
 assert.match(manager,/style=\{\{\.\.\.fixedModalCardSurface,overflow:'hidden'\}\}/);
 assert.match(manager,/transform:Platform\.OS==='ios'\?undefined:\[\{translateY:translate\}\]/);
 assert.match(manager,/zIndex:moving\?3:1/);
 assert.match(manager,/moveMetric\(old,metric,direction,kind\)/);
});
