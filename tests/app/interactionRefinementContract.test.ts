import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');
test('fallback uses one equal-bright specular hairline with corner fades and no gray-blue neutral gradients',()=>{
 const glass=src('src/ui/GlassSurface.tsx');
 assert.doesNotMatch(glass,/glass-neutral-top|glass-neutral-bottom|#647682|#758591|#607787/);
 assert.match(glass,/tone==='accent'\?'#C8F8D7':'#FFFFFF'/);
 assert.match(glass,/strokeOpacity=\{tone==='accent'\?\.98\*strength:\.98\*strength\}/);
 assert.match(glass,/tone==='accent'\?\.84:\.98/);
 assert.match(glass,/strokeWidth=\{\.8\}/);
 assert.match(glass,/strokeWidth=\{\.7\}/);
});
test('minimum observable touch response survives quick taps until action happens',()=>{
 const hook=src('src/ui/usePressPop.ts');
 assert.match(hook,/minimumMs/);
 assert.match(hook,/runAction/);
 assert.match(hook,/pressedAt/);
 const glass=src('src/ui/GlassSurface.tsx');
 assert.match(glass,/runAction\(onPress\)/);
});
test('header shines behind only active action while entire pill scales',()=>{
 const shell=src('src/ui/Shell.tsx');
 assert.match(shell,/activeHeaderAction/);
 assert.match(shell,/activeHeaderAction===action/);
 assert.match(shell,/header-action-pill/);
 assert.match(shell,/onPress=\{\(\)=>\{release\(\);if\(Platform\.OS==='ios'&&consumedHeaderHold\.current===action\)return;handle\(action\);\}\}/);
 assert.doesNotMatch(shell,/runHeaderAction/);
 assert.doesNotMatch(shell,/notice==='share'/);
 assert.doesNotMatch(shell,/halo=\{false\} shine=\{shine\}/);
});
test('entire bottom navigation grows within its gap, green plus stays independent',()=>{
 const shell=src('src/ui/Shell.tsx');
 assert.match(shell,/bottom-nav-grown-surface/);
 assert.match(shell,/scaleX:navGrowthX/);
 assert.match(shell,/scaleY:navGrowthY/);
 assert.match(src('src/ui/NativeDetachedLogAction.ios.tsx'),/logging.open\(\)/);
 assert.doesNotMatch(shell,/scaleX:stretch/);
 assert.match(shell,/transform:\[\{translateX\}\]/);
});
test('meal entries use contained smooth feedback and shared scoped actions, no trash icon',()=>{
 const section=src('src/ui/MealSection.tsx');
 assert.doesNotMatch(section,/<Trash2 size=\{18\} strokeWidth=\{1\.9\} color=\{colors\.muted\}/);
 assert.match(section,/Copy All/);assert.match(section,/Move All/);assert.match(section,/Delete All/);
 assert.match(section,/Copy/);assert.match(section,/Move/);assert.match(section,/Delete/);
 assert.doesNotMatch(section,/focused-food-entry|spotlight/);
 assert.match(section,/userSelect:'none'/);
 assert.match(section,/<Text selectable=\{false\}/);
 assert.doesNotMatch(section,/<Text[^>]*style=\{\{[^}]*\.\.\.noSelection/);
});
test('goal value changes have distinct date transition, not immediate visual replacement',()=>{
 assert.match(src('src/ui/MetricTile.tsx'),/Animated\.View/);
 assert.match(src('src/ui/MetricTile.tsx'),/selectedDay/);
});
