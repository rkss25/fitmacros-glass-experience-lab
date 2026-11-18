import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {nativeMenuGlyphAssets} from '../../src/ui/nativeMenuGlyphAssets';

const read=(path:string)=>readFileSync(path,'utf8');

test('every native menu Lucide shape is in an Xcode SVG vector template asset',()=>{
 const values=Object.values(nativeMenuGlyphAssets);
 assert.equal(values.length,6);
 assert.equal(new Set(values).size,6);
 for(const name of values){
  const prefix='ios/fitmacrosLab/Images.xcassets/'+name+'.imageset/';
  const manifest=JSON.parse(read(prefix+'Contents.json'));
  assert.equal(manifest.images.length,1,name);
  assert.equal(manifest.images[0].filename,name+'.svg',name);
  assert.equal(manifest.properties['template-rendering-intent'],'template',name);
  assert.equal(manifest.properties['preserves-vector-representation'],true,name);
  assert.ok(existsSync(prefix+name+'.svg'),name);
  const svg=read(prefix+name+'.svg');
  assert.match(svg,/viewBox="0 0 24 24"/,name);
  assert.match(svg,/stroke="#000000"/,name);
  assert.match(svg,/width="20"/,name);
  assert.match(svg,/<(path|rect)\s/,name);
 }
});
test('SwiftUI Menu actions receive native Image assets, not hosted React Native icons',()=>{
 const header=read('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(header,/import \{Button,HStack,Host,Image,Label,Menu,RNHostView\}/);
 assert.match(header,/action.nativeAssetName\?/);
 assert.match(header,/<Image assetName=\{assetName\} size=\{20\}/);
 assert.match(header,/<Label title=\{action.label\} icon=\{menuGlyph\(action.nativeAssetName,action.destructive\)\}\/>/);
 assert.doesNotMatch(header,/menuGlyph=\(Icon:LucideIcon/);
 for(const path of ['app/(main)/today.tsx','app/(main)/library.tsx'])
  assert.match(read(path),/nativeAssetName:nativeMenuGlyphAssets/);
});
test('compact native month/year wheel preserves outer calendar and modal heights',()=>{
 const swift=read('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 const calendar=read('src/ui/DateCalendar.ios.tsx');
 const modal=read('src/ui/GoToDateSheet.tsx');
 assert.match(swift,/private struct CombinedMonthYearWheel: UIViewRepresentable/);
 assert.match(swift,/func makeUIView\(context: Context\) -> UIPickerView/);
 assert.match(swift,/func numberOfComponents\(in pickerView: UIPickerView\) -> Int \{ 2 \}/);
 assert.match(swift,/pickerView\.reloadComponent\(0\)/);
 assert.doesNotMatch(swift,/\.pickerStyle\(\.wheel\)/);
 assert.ok(swift.includes('Text("\\(monthName(month)) \\(String(year))")'));
 assert.doesNotMatch(swift,/FlatWheelColumn|\.scrollTargetBehavior|LazyVStack\(spacing: 0\)/);
 assert.match(swift,/\.frame\(width: 270, height: 224\)/);
 assert.match(swift,/\.frame\(width: 292, height: 292\)/);
 assert.match(swift,/widthForComponent component: Int\) -> CGFloat \{ 135 \}/);
 assert.match(swift,/rowHeightForComponent component: Int\) -> CGFloat \{ 36 \}/);
 assert.match(swift,/\.frame\(height: 292, alignment: \.top\)/);
 assert.match(calendar,/const calendarHeight=350/);
 assert.doesNotMatch(calendar,/monthYearExpanded|calendarHeight=.*\?/);
 assert.doesNotMatch(modal,/LayoutAnimation|resizePickerShell/);
 assert.match(modal,/<FloatingModal variant="calendar" scrollContent=\{false\}/);
 assert.match(modal,/<View style=\{\{width:'100%',gap:spacing.sm\}\}>/);
 assert.match(modal,/style=\{\{height:68,alignItems:'center',/);
 assert.match(modal,/style=\{\{width:168,height:controlSizes.taskAction/);
});
