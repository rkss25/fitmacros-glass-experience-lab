import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyAppearancePalette,cardFill,colors} from '../../src/ui/tokens';

const src=(path:string)=>readFileSync(path,'utf8');
function contrast(foreground:string,background:string){
 const lum=(hex:string)=>{
  const linear=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255)
   .map(x=>x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);
  return (linear[0]??0)*0.2126+(linear[1]??0)*0.7152+(linear[2]??0)*0.0722;
 };
 const a=lum(foreground),b=lum(background);
 return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
}
test('a canonical result-body owner is shared by all three result presentations',()=>{
 const shared=src('src/ui/FoodResultContent.tsx');
 assert.match(shared,/export type FoodResultPresentation='browse'\|'choose'\|'compact'/);
 assert.match(shared,/useAppearance\(\)/);
 assert.match(shared,/<NutrientStrip nutrients=\{nutrients\} compact\/>/);
 for(const [path,presentation] of [
  ['app/food-log.tsx','choose'],['app/(main)/library.tsx','browse'],['src/ui/LoggingModal.tsx','compact']
 ] as const){
  const content=src(path);
  assert.match(content,new RegExp('<FoodResultContent presentation="'+presentation+'"'),path);
  assert.match(content,/feedback="darken"/,path);
 }
});
test('original light typography is preserved; dark titles and subtitles have legible token contrast',()=>{
 const shared=src('src/ui/FoodResultContent.tsx');
 assert.match(shared,/isDark\?colors\.ink:'#25332B'/);
 assert.match(shared,/isDark\?colors\.muted:presentation==='browse'\?'#89958E':'#89968E'/);
 try{
  applyAppearancePalette(true);
  assert.ok(contrast(colors.ink,cardFill)>=4.5,'dark title');
  assert.ok(contrast(colors.muted,cardFill)>=4.5,'dark subtitle');
 }finally{applyAppearancePalette(false);}
});
test('nutrient basis and callbacks are owned by unchanged callers',()=>{
 const a=src('app/food-log.tsx'),b=src('app/(main)/library.tsx'),m=src('src/ui/LoggingModal.tsx');
 assert.match(a,/nutrients=\{makeNutrients\(food,measuredToGrams\(/);
 assert.match(b,/nutrients=\{food\.per100\}/);
 assert.match(m,/nutrients=\{makeNutrients\(food,measuredToGrams\(/);
 assert.match(a,/label=\{'Select '\+food\.name\} onPress=\{\(\)=>choose\(food\)\}/);
 assert.match(b,/label=\{'View '\+food\.name\} onPress=\{\(\)=>router\.push/);
 assert.match(m,/label=\{'Choose '\+food\.name\} onPress=\{\(\)=>select\(food\)\}/);
 assert.doesNotMatch(src('src/ui/FoodResultContent.tsx'),/MatteAction|useMattePress|onPress=/);
});
