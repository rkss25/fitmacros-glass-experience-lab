import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('UIKit system tab bar exclusively owns four native destinations',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(tabs,/import \{NativeTabs\} from 'expo-router\/native-tabs'/);
 for(const name of ['today','insights','library','more'])
  assert.match(tabs,new RegExp('<NativeTabs\\.Trigger name="'+name+'">'));
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 assert.doesNotMatch(tabs,/log-food-action|prominent disabled|plus-accent|nativeChrome/);
 assert.doesNotMatch(tabs,/NativeScrubTabs|GlassContainer|SlidingSelectionFill|withSpring|Gesture\.Pan/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(shell,/<NativeDetachedLogAction\//);
 assert.ok(!existsSync('src/ui/NativeScrubTabs.ios.tsx'));
 assert.ok(!existsSync('src/ui/NativeScrubTabs.tsx'));
});
test('web/PWA/Android preserve a shared four-position capsule and separate Log action',()=>{
 const shell=source('src/ui/Shell.tsx');
 const fallback=source('app/(main)/_layout.tsx');
 assert.match(fallback,/return <Slot\/>/);
 assert.match(shell,/<Animated.View testID="bottom-active-indicator"/);
 assert.match(shell,/<SlidingSelectionFill radius=\{29\} moving=\{sliding\}/);
 assert.match(shell,/accessibilityLabel="Log food" onPress=\{\(\)=>logging.open\(\)\}/);
 assert.match(shell,/duration:285/);
});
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
