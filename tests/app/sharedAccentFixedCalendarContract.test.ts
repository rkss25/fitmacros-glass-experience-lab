import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');

test('one theme-adaptive accent palette supplies UI controls and native iOS tab tint',()=>{
 const tokens=read('src/ui/tokens.ts');
 const tabs=read('app/(main)/_layout.ios.tsx');
 assert.match(tokens,/export const accentPalette=\{/);
 assert.equal((tokens.match(/#007AFF/g)||[]).length,1,'light blue only in canonical palette');
 assert.equal((tokens.match(/#0A84FF/g)||[]).length,1,'dark blue only in canonical palette');
 assert.match(tokens,/export function accentColorForAppearance\(dark:boolean\):string/);
 assert.match(tokens,/accent:accentPalette.light.accent/);
 assert.match(tokens,/accent:accentPalette.dark.accent/);
 assert.match(tokens,/accentPressed:accentPalette.light.pressed/);
 assert.match(tokens,/accentPressed:accentPalette.dark.pressed/);
 assert.match(tokens,/accentTint:accentPalette.light.tint/);
 assert.match(tokens,/accentTint:accentPalette.dark.tint/);
 assert.match(tabs,/DynamicColorIOS\(\{\s*light:accentColorForAppearance\(false\),dark:accentColorForAppearance\(true\)/);
 assert.match(tabs,/<NativeTabs tintColor=\{nativeAccent\}/);
 assert.match(tabs,/<NativeTabs.Trigger name="log" disabled accessibilityLabel="Log Food"/);
 assert.match(tabs,/<NativeTabs.Trigger.Icon sf="plus" renderingMode="template"\/>/);
 assert.doesNotMatch(tabs,/#007AFF|#0A84FF/);
 assert.doesNotMatch(tabs,/disableAutomaticSearchActivation|<Stack.SearchBar/);
});
test('shared native date calendar uses canonical theme accent, including in dark mode',()=>{
 const calendar=read('src/ui/DateCalendar.ios.tsx');
 const swift=read('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 assert.match(calendar,/const \{isDark\}=useAppearance\(\)/);
 assert.match(calendar,/accentHex=\{accentColorForAppearance\(isDark\)\}/);
 assert.match(swift,/Prop\("accentHex"\)/);
 assert.match(swift,/private func sharedCalendarAccent\(_ hex: String\) -> Color/);
 assert.match(swift,/self.accent = sharedCalendarAccent\(accentHex\)/);
 assert.match(swift,/func setAccentHex\(_ value: String\)/);
 assert.doesNotMatch(swift,/UIColor.systemBlue|#007AFF|#0A84FF/);
 assert.match(calendar,/onMonthYearChooserChange=\{event=>onMonthYearChooserChange\?\.\(event.nativeEvent.open\)\}/);
});
test('Go to Date preserves normal modal dimensions while toggling native wheel',()=>{
 const calendar=read('src/ui/DateCalendar.ios.tsx');
 const swift=read('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 const sheet=read('src/ui/GoToDateSheet.tsx');
 assert.match(calendar,/const calendarHeight=350/);
 assert.doesNotMatch(calendar,/monthYearExpanded|calendarHeight=.*\?/);
 assert.match(swift,/private struct CombinedMonthYearWheel/);
 assert.match(swift,/func numberOfComponents\(in pickerView: UIPickerView\) -> Int \{ 2 \}/);
 assert.match(swift,/\.frame\(width: 270, height: 224\)/);
 assert.match(swift,/\.frame\(width: 292, height: 292\)/);
 assert.match(swift,/\.frame\(height: 292, alignment: \.top\)/);
 assert.doesNotMatch(swift,/\.frame\(height: choosingMonth/);
 assert.match(sheet,/<FloatingModal variant="calendar" scrollContent=\{false\}/);
 assert.match(sheet,/<View style=\{\{width:'100%',gap:spacing.sm\}\}>/);
 assert.match(sheet,/style=\{\{height:68,alignItems:'center',/);
 assert.match(sheet,/style=\{\{width:168,height:controlSizes.taskAction/);
 assert.doesNotMatch(sheet,/LayoutAnimation|resizePickerShell/);
 assert.match(sheet,/onSelect\(day\)/);
 assert.match(sheet,/focusRequest=\{todayFocus\.revision\?/);
 assert.match(calendar,/focusRequest=\{focusRequest\}/);
 assert.match(swift,/\.onChange\(of: focusRequest\)/);
 assert.doesNotMatch(sheet,/onConfirm=/);
});

 test('weekly date lens uses the app accent in native glass and opaque accessibility fallback',()=>{
 const glass=read('src/ui/GlassSurface.tsx'),week=read('src/ui/DayCarousel.tsx');
 assert.match(glass,/nativeTint=variant==='solidAccent'\|\|variant==='dateLens'\?colors\.accent/);
 assert.match(glass,/const rest=variant==='solidAccent'\|\|variant==='dateLens'\?colors\.accent/);
 assert.match(week,/variant="dateLens"/);
 assert.match(week,/color:highlighted\?'#FFFFFF':isToday\?colors\.accent:colors\.muted/);
 assert.match(week,/color:highlighted\?'#FFFFFF':isToday\?colors\.accent:colors\.ink/);
 });
