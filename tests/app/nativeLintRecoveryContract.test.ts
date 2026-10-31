import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('retired iOS scrub source no longer sets preview synchronously in a React effect',()=>{
 const s=src('src/ui/NativeScrubTabs.ios.tsx');
 assert.doesNotMatch(s,/useEffect\(\(\)=>\{\s*if\(mode==='bottom'&&!moving&&!dragging&&previewIndex/);
 assert.match(s,/const safePreview=mode==='bottom'/);
 assert.doesNotMatch(s,/awaitingRoute\.current/);
 assert.match(s,/const awaitingRoute=useSharedValue<number\|null>\(null\)/);
 assert.match(s,/awaitingRoute\.set\(index\)/);
});

test('native period wrapper imports only the shared glass selector',()=>{
 const native=src('src/ui/NativePeriodTabs.ios.tsx');
 const fallback=src('src/ui/NativePeriodTabs.tsx');
 assert.match(native,/import \{NativeGlassTabs\} from '\.\/NativeGlassTabs'/);
 assert.match(native,/<NativeGlassTabs testID=\{testID\}/);
 assert.doesNotMatch(native,/ExpoSegmentedControl|segmented-control/);
 assert.doesNotMatch(fallback,/import React from 'react'/);
});

test('navigation correction retains four destination semantics and Plus ownership',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 assert.match(layout,/return <Slot\/>/);
 assert.match(shell,/<NativeGlassTabs mode="bottom"/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.equal((shell.match(/route:'\/(?:today|insights|library|simulator)' as const/g)||[]).length,4);
});

test('native glass selection gesture callbacks never capture React refs during render',()=>{
 const selection=src('src/ui/NativeGlassTabs.ios.tsx');
 assert.match(selection,/const held=useSharedValue\(false\),committed=useSharedValue\(false\)/);
 assert.match(selection,/if\(committed.get\(\)\)return/);
 assert.doesNotMatch(selection,/useRef\(|held.current|committed.current/);
 assert.match(selection,/\.onEnd\(\(\)=>\{/);
 assert.match(selection,/\.onFinalize\(\(_event,success\)=>\{/);
});
