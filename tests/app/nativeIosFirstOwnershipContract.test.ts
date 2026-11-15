import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('genuine Apple native glass still owns supported material instead of fake iOS rims',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const start=glass.indexOf('if(canNativeGlass&&!reduced){');
 const end=glass.indexOf('const fallback:ViewStyle=',start);
 assert.ok(start>=0&&end>start);
 const native=glass.slice(start,end);
 assert.match(native,/<GlassView/);
 assert.match(native,/isInteractive=\{interactive\}/);
 assert.doesNotMatch(native,/ReflectiveRim|<Svg|Animated\.spring/);
 assert.match(source('src/ui/NativePeriodTabs.ios.tsx'),/ExpoSegmentedControl/);
});
