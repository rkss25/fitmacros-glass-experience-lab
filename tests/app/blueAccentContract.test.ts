import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,colors,mealColors,nutrientColors} from '../../src/ui/tokens';

const source=(path:string)=>readFileSync(path,'utf8');

test('system-blue accents respect light and dark appearances without changing semantic nutrition palettes',()=>{
 const nutrients={...nutrientColors},meals={...mealColors};
 try{
  applyAppearancePalette(false);
  assert.equal(colors.accent,'#007AFF');
  assert.equal(colors.accentPressed,'#0066D6');
  applyAppearancePalette(true);
  assert.equal(colors.accent,'#0A84FF');
  assert.equal(colors.accentPressed,'#006BDB');
  assert.deepEqual(nutrientColors,nutrients);
  assert.deepEqual(mealColors,meals);
 }finally{applyAppearancePalette(false);}
});
test('Apple native bottom selector uses blue system tint with a neutral unselected Plus',()=>{
 const native=source('app/(main)/_layout.ios.tsx');
 assert.match(native,/<NativeTabs tintColor=\{colors\.accent\} minimizeBehavior="never" hidden=\{logging\.isOpen\}>/);
 assert.match(native,/<NativeTabs.Trigger name="log"/);
 assert.match(native,/renderingMode="template"/);
 assert.doesNotMatch(native,/navBlue|neutralTint|prominentGlass|BottomAccessory/);
 const shell=source('src/ui/Shell.tsx');
 assert.match(shell,/color:!isAction&&active===item\.route\?colors\.accent:colors\.ink/);
 assert.match(shell,/color:active===item\.route\?colors\.accent:colors\.ink/);
 assert.match(shell,/if\(isAction\)\{logging\.open\(\);return;\}/);
 assert.doesNotMatch(shell,/floating-log-food-button|NativeDetachedLogAction/);
});
test('date and floating Check use the same blue Liquid Glass accent without changing their geometry',()=>{
 const day=source('src/ui/DayCarousel.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const glass=source('src/ui/GlassSurface.tsx');
 assert.match(day,/date-selection-fill" variant="solidAccent"/);
 assert.match(day,/color:highlighted\?'#FFFFFF':isToday\?colors\.accent/);
 assert.match(day,/Animated\.spring\(highlight/);
 assert.match(modal,/<GlassControl variant="solidAccent"/);
 assert.match(modal,/headerActionSize=44;/);
 assert.match(glass,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone\.tint:undefined\}/);
 assert.match(glass,/fill:colors\.accent,solid:colors\.accent,tint:colors\.accent/);
});
