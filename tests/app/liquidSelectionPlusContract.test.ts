import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('Plus owns the only anchored stretch gesture; Check uses the ordinary accent glass control',()=>{
 const shell=src('src/ui/Shell.tsx');
 const modal=src('src/ui/ModalPresentation.tsx');
 const plus=src('src/ui/LiquidPlusAction.ios.tsx');
 const fallback=src('src/ui/LiquidPlusAction.tsx');
 const standard=src('src/ui/LiquidAccentAction.tsx');
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.doesNotMatch(shell,/LiquidAccentAction|plusScale|plusLift/);
 assert.match(modal,/<LiquidAccentAction[\s\S]*?testID="fixed-modal-confirm"/);
 assert.doesNotMatch(modal,/<LiquidPlusAction/);
 assert.match(standard,/<GlassControl label=\{label\}/);
 assert.doesNotMatch(standard,/Gesture\.Pan\(\)/);
 assert.match(plus,/Gesture\.Pan\(\)\.activateAfterLongPress\(320\)/);
 assert.match(plus,/Math\.sign\(dx\)\*\(sx-1\)\*size\/2/);
 assert.match(plus,/Math\.sign\(dy\)\*\(sy-1\)\*size\/2/);
 assert.match(plus,/\{scaleX:stretchX\.get\(\)\}/);
 assert.match(plus,/\{scaleY:stretchY\.get\(\)\}/);
 assert.match(plus,/scheduleOnRN\(onPress\)/);
 assert.match(fallback,/onLongPress=/);
 assert.match(fallback,/consumedHold\.current=true/);
 assert.match(fallback,/if\(!consumedHold\.current\)runAction\(onPress\)/);
 assert.match(fallback,/pressRetentionOffset=/);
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
