import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(file:string)=>readFileSync(file,'utf8');

test('native iOS Liquid Glass uses runtime guards and genuine interactive controls',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(glass,/Platform\.OS==='ios'&&isGlassEffectAPIAvailable\(\)&&isLiquidGlassAvailable\(\)/);
 assert.match(glass,/<GlassView/);
 assert.match(glass,/isInteractive=\{interactive\}/);
 assert.match(shell,/<GlassContainer spacing=\{9\}/);
 assert.match(shell,/isInteractive/);
 assert.match(shell,/Animated\.timing\(position/);
});
test('floating material has no hard rings, borders, glows or decorative shadows',()=>{
 const glass=source('src/ui/GlassSurface.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(glass,/borderWidth:0/);
 assert.match(glass,/shadowOpacity:0,elevation:0/);
 assert.doesNotMatch(glass,/boxShadow:|innerRim:|borderColor:/);
 assert.match(glass,/rgba\(157,162,171,\.19\)/);
 assert.doesNotMatch(shell,/textShadow|text-shadow/);
});
test('bottom has no separate fading overlay and only the header has progressive top blur',()=>{
 const shell=source('src/ui/Shell.tsx');
 const chrome=source('src/ui/HeaderChrome.tsx');
 assert.doesNotMatch(shell,/<EdgeBlur edge="bottom"/);
 assert.match(shell,/<EdgeBlur edge="top"/);
 assert.ok(chrome.includes("blur('+band.radius+'px)"));
 assert.doesNotMatch(chrome,/opacity:\.28/);
});
test('compact destructive confirmation has frosted popup and calm filled actions',()=>{
 const overlay=source('src/ui/NutritionFacts.tsx');
 const today=source('app/today.tsx');
 assert.match(overlay,/variant="popup"/);
 assert.match(overlay,/testID="confirmation-frosted-surface"/);
 assert.match(today,/backgroundColor:'#E9EAEC'/);
 assert.match(today,/backgroundColor:'#F7E5E6'/);
 assert.match(today,/deleteEntries\(mealEntryIds/);
});
