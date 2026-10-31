import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('native destination tint and neutral iOS period text remain separate',()=>{
 const shell=src('src/ui/Shell.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const selector=src('src/ui/NativeGlassTabs.ios.tsx');
 const metric=src('app/metric.tsx');
 assert.match(shell,/color:active===item.route\?colors.accent:colors.ink/);
 assert.match(selector,/color:mode==='bottom'&&active\?colors.accent:colors.ink/);
 assert.match(period,/mode="period" height=\{44\}/);
 assert.match(metric,/fontWeight:selected\?'600':'500',color:colors.ink/);
});

test('native 44pt period tabs and non-iOS selector retain equal geometry',()=>{
 const metric=src('app/metric.tsx');
 const native=src('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(native,/height=\{44\}/);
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
