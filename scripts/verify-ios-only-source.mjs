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
const floating=read('src/ui/ModalPresentation.tsx');
const nativeFixed=floating.split('function NativeFixedModal(')[1]?.split('function LegacyFixedModal(')[0]??'';
assert.ok(floating.includes("Platform.OS==='ios'?<NativeFixedModal {...props}/>:<LegacyFixedModal {...props}/>"),'Exactly one active iOS fixed-modal presenter');
assert.ok(nativeFixed.includes('<BottomSheet isPresented={visible}')&&nativeFixed.includes('<RNHostView>'),'Native fixed task sheets must use SwiftUI BottomSheet and keep RN draft content');
assert.ok(nativeFixed.includes('interactiveDismissDisabled(dirty)'),'Dirty sheets block native interactive dismissal');
assert.ok(nativeFixed.includes('presentationDetents([{height:Math.round(sheetHeight)}])'),'Use SwiftUI native presentation detents for fixed-height sheets');
assert.ok(nativeFixed.includes('onIsPresentedChange=')&&nativeFixed.includes('onDismiss={onNativeDismiss}'),'Preserve separate source state and post-animation native dismissal completion');
assert.ok(floating.includes("from '@expo/ui/swift-ui'"),'Native sheet must use lower-level SwiftUI API, not the incompatible universal/community variant');
assert.ok(!nativeFixed.includes('enableDynamicSizing=')&&!nativeFixed.includes('enablePanDownToClose='),'No unsupported community BottomSheet props on universal sheet');
assert.ok(nativeFixed.includes('<FloatingModal embedded'),'Discard confirmation remains inside its fixed sheet');
assert.ok(!nativeFixed.includes('PanResponder.create'),'No competing JS drag owner in native fixed sheet');
assert.ok(floating.includes("animationType={Platform.OS==='ios'?(isCalendar?'slide':'fade'):'none'}"),'UIKit owns floating iOS entrance');
assert.ok(floating.includes("!open&&Platform.OS!=='ios'?pan.panHandlers"),'Do not attach competing JS pan handlers to native floating popup');
const action=read('src/ui/SystemGlassAction.tsx');
assert.ok(action.includes('<GlassControl')&&!action.includes('NativeLiquidButton'),'Isolated camera/voice and Today/Check must share one native glass-control family');
assert.ok(read('src/ui/GlassSurface.tsx').includes('GlassView'),'Shared iOS action owner must use native GlassView');
assert.ok(read('src/ui/GoToDateSheet.tsx').includes('<GlassControl variant="solidAccent" label="Today"'));

assert.ok(!read('src/ui/DateOfBirthPicker.ios.tsx').includes("datePickerStyle('graphical')"));
for(const p of ['src/ui/CopyDaySheet.tsx','src/ui/MealDestinationSheet.tsx','src/ui/GoToDateSheet.tsx','src/ui/FormDropdowns.tsx'])
 assert.ok(read(p).includes("from './DateCalendar'"),'General calendar consumer '+p);
for(const p of ['src/ui/DateCalendarFallback.tsx','src/ui/MonthYearWheelPicker.tsx','src/ui/NativeDetachedLogAction.ios.tsx','src/ui/LiquidPlusAction.ios.tsx','src/ui/NativeLiquidButton.ios.tsx','src/ui/NativeLiquidButton.tsx','vercel.json','playwright.config.ts'])
 assert.equal(existsSync(p),false,'Retired non-iOS or conflicting source '+p);
const tabs=read('app/(main)/_layout.ios.tsx');
assert.deepEqual([...tabs.matchAll(/<NativeTabs\.Trigger name="([^"]+)"/g)].map(x=>x[1]),['today','insights','library','log']);
assert.ok(tabs.includes('<NativeTabs.Trigger name="log" prominent'));
assert.ok(!read('src/ui/Shell.tsx').includes('function PersistentBottomNav()'));
const lock=read('ios/Podfile.lock');
if(!lock.includes('  - FitmacrosCalendar ('))
 console.log('NATIVE LINK NOT VERIFIED: Podfile.lock predates the local calendar. On Mac run npm run ios:prepare and inspect the regenerated lockfile.');
console.log('PASS static iOS-only shared-modal/button ownership/config checks; native build, install, gestures and device QA NOT TESTED');
