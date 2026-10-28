import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('Plus defers to native iOS interactive glass and keeps one exclusive hold action',()=>{
 const shell=src('src/ui/Shell.tsx');
 const modal=src('src/ui/ModalPresentation.tsx');
 const ios=src('src/ui/LiquidPlusAction.ios.tsx');
 const fallback=src('src/ui/LiquidPlusAction.tsx');
 const standard=src('src/ui/LiquidAccentAction.tsx');
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.doesNotMatch(shell,/LiquidAccentAction|plusScale|plusLift/);
 assert.match(modal,/<LiquidAccentAction[\s\S]*?testID="fixed-modal-confirm"/);
 assert.doesNotMatch(modal,/<LiquidPlusAction/);
 assert.match(standard,/<GlassControl label=\{label\}/);
 assert.match(ios,/<GlassView glassEffectStyle="regular" isInteractive=\{!disabled\}/);
 assert.match(ios,/tintColor=\{colors\.accent\}/);
 assert.match(ios,/usePressPop\(\{nativeGrowth:!useSystemGlass\}\)/);
 assert.match(ios,/onLongPress=\{\(\)=>\{consumedHold\.current=true;\}\}/);
 assert.match(ios,/if\(!consumedHold\.current\)runAction\(onPress\)/);
 assert.doesNotMatch(ios,/GestureDetector|Gesture\.Pan|react-native-reanimated|scaleX|stretchX|offsetX/);
 assert.match(fallback,/plusDeformation\(x-origin\.current\.x,y-origin\.current\.y,size\)/);
 assert.match(fallback,/shine=\{shine\}/);
 assert.match(fallback,/if\(!consumedHold\.current\)runAction\(onPress\)/);
 assert.match(fallback,/pressRetentionOffset=\{\{top:32,bottom:32,left:32,right:32\}\}/);
 assert.doesNotMatch(fallback,/Math\.min\(\.62|scaleX:stretchX,scaleY:stretchY/);
});

test('both selectors settle to flat silver and switch to glass only while moving',()=>{
 const glass=src('src/ui/GlassSurface.tsx');
 const native=src('src/ui/NativeScrubTabs.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 const metric=src('app/metric.tsx');
 assert.match(glass,/if\(moving&&!reduced\)/);
 assert.match(glass,/<GlassView \{\.\.\.props\} glassEffectStyle=\{nativeMaterial\}/);
 assert.match(glass,/<GlassSurface \{\.\.\.props\} variant="tabHighlight"/);
 assert.match(glass,/return <FlatSelectionFill/);
 assert.doesNotMatch(glass,/if\(canNativeGlass&&!reduced&&\(moving\|\|persistent\)\)/);
 assert.match(native,/scaleX:stretch\.get\(\)/);
 assert.match(native,/withTiming\(1\.24/);
 assert.match(native,/withSpring\(1,\{damping:22/);
 assert.doesNotMatch(native,/moving=\{moving&&!reduceMotion\} persistent/);
 assert.match(shell,/duration:285/);
 assert.match(shell,/outputRange:\[1,1\.20,1,1\.20,1,1\.20,1\]/);
 assert.match(metric,/scaleX:segmentStretch/);
});
