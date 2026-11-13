import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('iOS segmented period selection does not hand-animate a glass overlay',()=>{
 const metric=src('app/metric.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(period,/onChange=\{event=>\{/);
 assert.doesNotMatch(period,/withSpring|Gesture\.Pan|SlidingSelectionFill/);
});

