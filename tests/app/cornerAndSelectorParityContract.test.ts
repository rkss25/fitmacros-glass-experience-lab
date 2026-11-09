import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {radii} from '../../src/ui/tokens';

const src=(path:string)=>readFileSync(path,'utf8');

test('semantic corner geometry is shared and nested popup corners follow the 6pt inset',()=>{
 assert.equal(radii.floating,23);
 assert.equal(radii.floatingInset,6);
 assert.equal(radii.floatingOption,radii.floating-radii.floatingInset);
 assert.equal(radii.fixedModalTop,34);
 assert.equal(radii.card,22);
 assert.equal(radii.field,16);
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(modal,/variant="popup" radius=\{radii\.floating\}/);
 assert.match(modal,/borderRadius:radii\.floating/);
 assert.match(modal,/padding:open\?radii\.floatingInset:spacing\.base/);
 assert.match(modal,/borderTopLeftRadius:topRadius/);
 assert.match(modal,/borderTopRightRadius:topRadius/);
 assert.match(modal,/const topRadius=radii.fixedModalTop/);
 const matte=src('src/ui/MatteAction.tsx');
 assert.match(matte,/surface==='floating'&&indicatorSize===undefined/);
 assert.match(matte,/borderRadius:radii\.floatingOption/);
});

test('anchored fallback menus use one inset contour with straight internal separators',()=>{
 const shared=src('src/ui/SharedList.tsx');
 assert.match(shared,/export function GroupedMenu/);
 assert.match(shared,/borderRadius:radii\.floatingOption,overflow:'hidden'/);
 assert.match(shared,/borderTopWidth:index===0\?0:1/);
 for(const file of ['src/ui/FormDropdowns.tsx','src/ui/MealSection.tsx',
  'src/ui/MealChoiceField.tsx','src/ui/Shell.tsx']){
  const source=src(file);
  assert.match(source,/<GroupedMenu>/,file);
  assert.doesNotMatch(source,/borderRadius:radii\.floatingOption/,file);
 }
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 const field=src('src/ui/MealChoiceField.tsx');
 assert.match(sheet,/<MealChoiceField label="Destination"/);
 assert.match(field,/placement="anchored" anchorRef=\{anchor\}/);
 assert.match(field,/feedback="darken" pressMode="tap"/);
 assert.match(sheet,/onCopy\?\./);
 assert.match(sheet,/onMove\?\./);
});

test('same-role cards, panels and fields reuse semantic tokens without flattening special shapes',()=>{
 const lib=src('app/(main)/library.tsx'),metric=src('app/metric.tsx'),settings=src('src/ui/SettingsPage.tsx');
 assert.match(lib,/<ListGroup>/);
 assert.match(src('src/ui/SharedList.tsx'),/borderRadius:radii\.panel,overflow:'hidden'/);
 assert.match(metric,/borderRadius:radii\.panel/);
 assert.match(settings,/borderRadius:radii\.panel/);
 assert.match(src('src/ui/PersonalLibraryEditor.tsx'),/borderRadius:radii\.innerCard/);
 assert.match(src('src/ui/LoggingModal.tsx'),/borderRadius:radii\.innerCard/);
 assert.match(src('src/ui/FormDropdowns.tsx'),/<DateCalendar multiple=\{false\}/);
 assert.match(src('src/ui/Shell.tsx'),/<GlassSurface radius=\{35\} variant="navigation" interactive/);
});

test('web, mobile web, PWA and Android glide without fake glass or elastic shape switching',()=>{
 const glass=src('src/ui/GlassSurface.tsx');
 const shell=src('src/ui/Shell.tsx');
 const metric=src('app/metric.tsx');
 const native=src('app/(main)/_layout.ios.tsx');
 assert.match(glass,/if\(canNativeGlass&&!reduced\)\{/);
 assert.match(glass,/return <FlatSelectionFill/);
 assert.doesNotMatch(glass,/return <GlassSurface \{\.\.\.props\} variant="tabHighlight"/);
 assert.match(shell,/duration:285/);
 assert.match(shell,/transform:\[\{translateX\}\]/);
 assert.doesNotMatch(shell,/scaleX:stretch/);
 assert.match(metric,/Animated\.spring\(slide/);
 assert.doesNotMatch(metric,/segmentStretch/);
 assert.match(native,/<NativeTabs tintColor=\{colors\.accent\} minimizeBehavior="never" hidden=\{taskPresented\}>/);
 assert.doesNotMatch(native,/hidden=\{logging.isOpen\}/);
 assert.doesNotMatch(native,/glassOpacity|SlidingSelectionFill|withSpring|NativeScrubTabs/);
 assert.ok(!existsSync('src/ui/NativeScrubTabs.ios.tsx'));
 assert.ok(!existsSync('src/ui/NativeScrubTabs.tsx'));
});
