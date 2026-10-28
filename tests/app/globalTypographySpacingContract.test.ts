import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {density,spacing,typography} from '../../src/ui/tokens';
const src=(path:string)=>readFileSync(path,'utf8');

const screens=[
 'app/about.tsx','app/appearance.tsx','app/food-log.tsx','app/index.tsx',
 'app/insights.tsx','app/library.tsx','app/library/[category].tsx',
 'app/manual.tsx','app/metric.tsx','app/onboarding.tsx','app/profile.tsx',
 'app/resources.tsx','app/settings.tsx','app/simulator.tsx','app/today.tsx'
];
const components=[
 'src/ui/CameraCapture.tsx','src/ui/DayCarousel.tsx',
 'src/ui/FoodDetailsSheet.tsx','src/ui/FoodResultContent.tsx',
 'src/ui/FormDropdowns.tsx','src/ui/FullscreenCamera.tsx',
 'src/ui/GlassSurface.tsx','src/ui/GoalWeekSheet.tsx',
 'src/ui/LoggingModal.tsx','src/ui/MealDestinationSheet.tsx',
 'src/ui/MealSection.tsx','src/ui/MetricTile.tsx',
 'src/ui/ModalPresentation.tsx','src/ui/MoreSheet.tsx',
 'src/ui/NutritionFacts.tsx','src/ui/PageHeader.tsx',
 'src/ui/PeriodNavPill.tsx','src/ui/PersonalLibraryEditor.tsx',
 'src/ui/ProjectionPathChart.tsx','src/ui/SettingsPage.tsx',
 'src/ui/Shell.tsx','src/ui/VoiceRecorderModal.tsx',
 'src/ui/WidgetManager.tsx','src/ui/kit.tsx'
];

test('readable semantic roles and density form one canonical global scale',()=>{
 assert.equal(typography.body,17);
 assert.ok(typography.caption>=14);
 assert.ok(typography.secondary>=15);
 assert.ok(typography.section>typography.body);
 assert.ok(typography.page>typography.section);
 assert.ok(typography.nav<typography.caption,'compact nav is a documented exception');
 assert.equal(density.listRow,60);
 assert.equal(density.cardInset,spacing.cardInset);
 assert.equal(density.sectionGap,spacing.sectionGap);
 assert.equal(density.pageGap,spacing.pageGap);
 assert.equal(spacing.rowInset,12);
});

test('all primary screens and high-traffic component owners use shared text roles',()=>{
 assert.equal(screens.length,15);
 assert.equal(components.length,24);
 for(const path of [...screens,...components]){
  const source=src(path);
  assert.match(source,/\btypography\./,path+' must consume the shared scale');
  assert.doesNotMatch(source,/\bfontSize\s*:\s*\d+(?:\.\d+)?\b/,path+' must not introduce new local numeric font sizes');
 }
});

test('compact data labels use intentional roles, not the ordinary reading size',()=>{
 const shell=src('src/ui/Shell.tsx');
 const widgets=src('src/ui/MetricTile.tsx');
 const chart=src('src/ui/ProjectionPathChart.tsx');
 assert.match(shell,/fontSize:typography\.nav/);
 assert.match(widgets,/fontSize:typography\.micro/);
 assert.match(widgets,/fontSize:typography\.body/);
 assert.match(chart,/fontSize:typography\.micro/);
 assert.match(src('src/ui/kit.tsx'),/fieldLabel:\{fontSize:typography\.secondary/);
 assert.match(src('src/ui/SettingsPage.tsx'),/lineHeight:typography\.secondaryLine/);
});

test('Library removes duplicate explanation while preserving actions and uses shared row density',()=>{
 const home=src('app/library.tsx'),detail=src('app/library/[category].tsx');
 assert.doesNotMatch(home,/>Your Library<|Reference ingredients remain available/);
 assert.match(home,/minHeight:density\.listRow/);
 assert.match(detail,/minHeight:density\.listRow/);
 assert.match(home,/router\.push\(\{pathname:'\/library\/\[category\]'/);
 assert.match(home,/Recently Modified/);
 assert.match(home,/PersonalLibraryEditorHost/);
 assert.match(detail,/PersonalLibraryEditorHost/);
 assert.match(detail,/action=\{\{label:'Create'/);
 assert.match(home,/fontSize:typography\.body/);
 assert.match(detail,/lineHeight:typography\.bodyLine/);
});

test('food-result secondary text consumes readable semantic muted color',()=>{
 const content=src('src/ui/FoodResultContent.tsx');
 assert.match(content,/const subtitleInk=colors\.muted/);
 assert.doesNotMatch(content,/#89958E|#89968E/);
 assert.match(content,/fontSize:compact\?typography\.secondary:typography\.body/);
});
