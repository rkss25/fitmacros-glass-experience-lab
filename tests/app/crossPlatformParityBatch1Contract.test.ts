import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('period selection is neutral on native iOS and web while bottom navigation keeps approved accent',()=>{
 const native=src('src/ui/NativeScrubTabs.ios.tsx');
 const metric=src('app/metric.tsx');
 assert.match(native,/fontWeight:active\?'600':'500',color:mode==='bottom'&&active\?colors\.accent:colors\.ink/);
 assert.match(native,/mode==='bottom'&&Icon&&<Icon size=\{24\} strokeWidth=\{2\.55\}[\s\S]*?color=\{active\?colors\.accent:colors\.ink\}/);
 assert.match(metric,/fontWeight:selected\?'600':'500',color:colors\.ink/);
 assert.doesNotMatch(native,/fontWeight:active\?'600':'500',color:active\?colors\.accent:colors\.ink/);
});

test('period tabs share 44-point visual height and 44-point touch targets without changing native glass',()=>{
 const native=src('src/ui/NativeScrubTabs.ios.tsx');
 const metric=src('app/metric.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 assert.match(metric,/<NativeScrubTabs mode="period" height=\{44\}/);
 assert.match(metric,/testID="metric-period-tabs" onLayout=\{e=>setPillWidth\(e\.nativeEvent\.layout\.width\)\}/);
 assert.match(metric,/height:44,borderRadius:22,paddingHorizontal:4,marginBottom:spacing\.base/);
 assert.match(metric,/position:'absolute',top:2,left:4,\s*height:40,width:segmentWidth,borderRadius:20/);
 assert.match(metric,/<SlidingSelectionFill radius=\{20\} moving=\{indicatorMoving\}/);
 assert.match(metric,/style=\{\{flex:1,minHeight:44,alignItems:'center',justifyContent:'center'\}\}/);
 assert.match(native,/style=\{\{flex:1,minWidth:0,minHeight:44/);
 assert.match(native,/mode==='period'\?cardFill:'transparent'/);
 assert.match(native,/const tall=mode==='bottom'&&\(holding\|\|dragging\)&&!reduceMotion/);
 assert.match(native,/mode==='bottom'\?\(tall\?\(height\+10\)\/\(height-4\):1\)/);
 assert.match(glass,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true/);
 assert.doesNotMatch(metric,/height:49,borderRadius:25,padding:4/);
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
