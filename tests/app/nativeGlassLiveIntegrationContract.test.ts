import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('iOS segmented period selection does not hand-animate a glass overlay',()=>{
 const metric=src('app/metric.tsx');
 const period=src('src/ui/NativePeriodTabs.ios.tsx');
 const shared=src('src/ui/SegmentedTabs.tsx');
 assert.match(metric,/<SegmentedTabs testID="metric-period-tabs"/);
 assert.match(shared,/<NativePeriodTabs items=\{items\} selectedIndex=\{selectedIndex\} onSelect=\{onSelect\}/);
 assert.match(period,/onChange=\{event=>\{/);
 assert.doesNotMatch(period,/withSpring|Gesture\.Pan|SlidingSelectionFill/);
});

