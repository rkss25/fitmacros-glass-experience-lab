/**
 * Source-only iOS Lab gates; this does not build, install or render an app.
 * Never use this check in place of pod install, xcodebuild or physical iPhone QA.
 */
import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(p,'utf8');
const app=JSON.parse(read('app.json')).expo;
const pkg=JSON.parse(read('package.json'));
assert.deepEqual(app.platforms,['ios']);
assert.equal('web' in app,false);
assert.equal('android' in app,false);
assert.equal('build:web' in pkg.scripts,false);
for(const name of ['expo','expo-router','react-native','@expo/ui','expo-glass-effect'])
 assert.ok(pkg.dependencies[name],'Required native dependency '+name);
const modules=JSON.parse(read('modules/fitmacros-calendar/expo-module.config.json'));
assert.deepEqual(modules.platforms,['ios']);
assert.ok(modules.apple.modules.includes('FitmacrosCalendarModule'));
assert.ok(existsSync('modules/fitmacros-calendar/package.json'));
assert.ok(read('modules/fitmacros-calendar/ios/FitmacrosCalendar.podspec').includes("s.dependency 'ExpoModulesCore'"));
const calendar=read('src/ui/DateCalendar.ios.tsx');
assert.ok(calendar.includes("requireNativeViewManager<CalendarViewProps>('FitmacrosCalendar')"));
assert.ok(!calendar.includes('DateCalendarFallback'),'No iOS fallback');
assert.ok(read('src/ui/DateCalendar.tsx').includes('./DateCalendar.ios'));
assert.ok(read('src/ui/DateOfBirthPicker.ios.tsx').includes("datePickerStyle('wheel')"));
assert.ok(!read('src/ui/NativeLiquidButton.ios.tsx').includes('onLongPressGesture(nativeHoldOnly'), 'No competing native long-press recognizer');
assert.ok(read('src/ui/SystemGlassAction.tsx').includes("const nativeSystemGlass=Platform.OS==='ios';"), 'Standalone iOS glass action must not fall back to React Native');
assert.ok(!read('src/ui/DateOfBirthPicker.ios.tsx').includes("datePickerStyle('graphical')"));
for(const p of ['src/ui/CopyDaySheet.tsx','src/ui/MealDestinationSheet.tsx','src/ui/GoToDateSheet.tsx','src/ui/FormDropdowns.tsx'])
 assert.ok(read(p).includes("from './DateCalendar'"),'General calendar consumer '+p);
for(const p of ['src/ui/DateCalendarFallback.tsx','src/ui/MonthYearWheelPicker.tsx','src/ui/NativeDetachedLogAction.ios.tsx','src/ui/LiquidPlusAction.ios.tsx','vercel.json','playwright.config.ts'])
 assert.equal(existsSync(p),false,'Retired non-iOS or conflicting source '+p);
const tabs=read('app/(main)/_layout.ios.tsx');
assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','library','log']);
assert.ok(tabs.includes('<NativeTabs.Trigger name="log" prominent'));
assert.ok(!read('src/ui/Shell.tsx').includes('function PersistentBottomNav()'));
const lock=read('ios/Podfile.lock');
if(!lock.includes('  - FitmacrosCalendar ('))
 console.log('NATIVE LINK NOT VERIFIED: Podfile.lock predates the local calendar. On Mac run npm run ios:prepare and inspect the regenerated lockfile.');
console.log('PASS static iOS-only ownership/config checks; native build, install, gestures and device QA NOT TESTED');
