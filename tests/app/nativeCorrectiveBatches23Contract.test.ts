import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('approved four-destination geometry and Lucide identities are preserved on iOS',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(layout,/return <Slot\/>/);
 assert.doesNotMatch(layout,/<NativeTabs|NativeTabs\.BottomAccessory/);
 assert.equal((shell.match(/route:'\/(?:today|insights|library|simulator)' as const/g)||[]).length,4);
 for(const icon of ['NotebookPen','BarChart3','BookOpen','FileSliders'])assert.ok(shell.includes(icon));
 assert.match(shell,/<NativeGlassTabs mode="bottom" height=\{62\}/);
 assert.match(shell,/width:'100%',maxWidth:560,flexDirection:'row',alignItems:'center',gap:9/);
 assert.match(shell,/left:12,right:12/);
 assert.match(shell,/height:65/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.match(shell,/onPress=\{\(\)=>logging.open\(\)\} size=\{62\}/);
 assert.match(shell,/bottom:Platform.OS==='ios'\?nativeBottom/);
 assert.match(shell,/const nativeBottom=Math.max\(insets.bottom-10,10\)/);
 assert.doesNotMatch(shell,/<NativeScrubTabs/);
});
test('real iOS GlassView optics are retained without artificial deformation',()=>{
 const selection=src('src/ui/NativeGlassTabs.ios.tsx');
 const material=src('src/ui/GlassSurface.tsx');
 assert.match(selection,/<SlidingSelectionFill moving=\{moving\|\|pressing\} nativeMaterial="clear"/);
 assert.match(material,/<GlassView pointerEvents="none"/);
 assert.match(material,/glassEffectStyle=\{\{style:moving\?nativeMaterial:'none',animate:true/);
 assert.match(selection,/transform:\[\{translateX:x.get\(\)\}\]/);
 assert.match(selection,/withSpring\(destination,SETTLE/);
 assert.match(selection,/Gesture.Pan\(\)/);
 assert.match(selection,/scheduleOnRN\(commit,index\)/);
 assert.doesNotMatch(selection,/lensScaleX|lensScaleY|scaleX|scaleY|PanResponder/);
 assert.doesNotMatch(selection,/backdropFilter|filter:|blurRadius:/);
});
test('period tabs retain 44pt and neutral selection with original calculations',()=>{
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const selection=src('src/ui/NativeGlassTabs.ios.tsx');
 const metric=src('app/metric.tsx');
 assert.match(period,/mode="period" height=\{44\}/);
 assert.match(period,/selectedIndex=\{selectedIndex\} onSelect=\{onSelect\}/);
 assert.match(selection,/color:mode==='bottom'&&active\?colors.accent:colors.ink/);
 assert.match(metric,/setPeriod\(name\);setViewAnchor\(anchor\);setSelectedIndex\(null\)/);
 assert.match(metric,/chartIntervals\(viewAnchor,period\)/);
 assert.match(metric,/shiftPeriodAnchor\(viewAnchor,period,1\)/);
 assert.doesNotMatch(period,/segmented-control|ExpoSegmentedControl/);
});
test('native interaction has bounded cancellation, Reduce Motion, and no duplicate routes',()=>{
 const select=src('src/ui/NativeGlassTabs.ios.tsx');
 assert.match(select,/AccessibilityInfo.isReduceMotionEnabled\(\)/);
 assert.match(select,/if\(reduceMotion\)\{x.set\(destination\);commit\(index\);\}/);
 assert.match(select,/onFinalize\(\(_event,success\)=>\{/);
 assert.match(select,/onTouchCancel=\{\(\)=>\{if\(panActive.get\(\)\|\|didPan.get\(\)\)return;/);
 assert.match(select,/if\(committed\.get\(\)\)return/);
 assert.match(select,/accessibilityState=\{\{selected:active\}\}/);
 assert.match(select,/failOffsetY\(\[-18,18\]\)/);
});
test('all four route implementations, app Stack and non-iOS fallback are retained',()=>{
 const layout=src('app/_layout.tsx');
 const fallback=src('app/(main)/_layout.tsx');
 const nativeFallback=src('src/ui/NativeGlassTabs.tsx');
 assert.match(nativeFallback,/TypeScript\/non-iOS resolution only/);
 assert.match(nativeFallback,/return null/);
 assert.match(layout,/<Stack.Screen name="\(main\)"/);
 assert.match(layout,/<LoggingProvider><NavMotionProvider>/);
 assert.match(fallback,/return <Slot\/>/);
 for(const name of ['today','insights','library','simulator'])
  assert.ok(src('app/(main)/'+name+'.tsx').length>100);
 const pkg=JSON.parse(src('package.json'));
 assert.equal(pkg.dependencies['expo-glass-effect'],'~57.0.3');
 assert.equal(pkg.dependencies['react-native-reanimated'],'4.5.1');
});
