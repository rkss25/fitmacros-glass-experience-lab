import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=(path:string)=>readFileSync(path,'utf8');

test('Logs remains the immutable source of truth for 14pt section spacing',()=>{
 const tokens=source('src/ui/tokens.ts');
 const logs=source('app/(main)/today.tsx');
 assert.match(tokens,/export const sectionStackGap=14/);
 assert.match(tokens,/export const sectionHeading=\{minHeight:44,fontSize:18,fontWeight:'500' as const\}/);
 assert.match(source('src/ui/MealSection.tsx'),/minHeight:sectionHeading\.minHeight/);
 assert.match(source('src/ui/MealSection.tsx'),/fontSize:sectionHeading\.fontSize,fontWeight:sectionHeading\.fontWeight/);
 assert.match(logs,/gap:sectionStackGap,flex:wide\?1/);
 assert.match(logs,/marginBottom:spacing\.base,width:goalsWidth/);
 assert.match(logs,/<MealSection key=\{meal\}/);
});

test('Apple inset-grouped List adopts the same inter-section rhythm without changing native row anatomy',()=>{
 const sourceText=source('src/ui/NativeGroupedList.ios.tsx');
 assert.match(sourceText,/import \{colors,groupedMenuRow,sectionStackGap\} from '\.\/tokens'/);
 assert.match(sourceText,/listSectionSpacing\(sectionStackGap\)/);
 assert.match(sourceText,/listStyle\('insetGrouped'\)/);
 assert.match(sourceText,/listSectionMargins\(\{edges:'top',length:index===0\?topContentInset:0\}\)/);
 assert.match(sourceText,/ignoreSafeArea=\{topContentInset>0\?'all':undefined\}/);
 assert.match(sourceText,/listRowInsets\(\{top:groupedMenuRow\.verticalInset,bottom:groupedMenuRow\.verticalInset,/);
 assert.match(sourceText,/frame\(\{minHeight:groupedMenuRow\.minHeight-2\*groupedMenuRow\.verticalInset\}\)/);
 assert.doesNotMatch(sourceText,/marginTop:-|paddingTop:-/);
 assert.match(sourceText,/scrollEdgeEffectStyle\('soft','top'\)/);
 for(const path of ['app/library/[category].tsx',
  'app/notifications.tsx','app/settings-hub.tsx']){
  assert.match(source(path),/NativeGroupedList/);
 }
});

test('Shared outer section rhythm across Log Food, Library, Insights and settings; internal layout stays distinct',()=>{
 const quick=source('src/ui/LoggingModal.tsx');
 assert.match(quick,/contentContainerStyle=\{\{gap:sectionStackGap,paddingTop:geometry.topInset,\s*paddingBottom:taskDockScrollClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)\}\}/);
 assert.match(quick,/paddingBottom:taskDockEmptySearchClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(quick,/paddingBottom:searchDockClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.equal((quick.match(/minHeight:sectionHeading\.minHeight,justifyContent:'center'/g)||[]).length,3,
  'Initial suggestions retain all three canonical 44pt headings; active search uses tabs');
 assert.equal((quick.match(/fontSize:sectionHeading\.fontSize,fontWeight:sectionHeading\.fontWeight/g)||[]).length,3);
 const library=source('app/(main)/library.tsx');
 assert.match(library,/import \{colors,spacing,sectionHeading,sectionStackGap\} from '\.\.\/\.\.\/src\/ui\/tokens'/);
 assert.match(library,/<View style=\{\{gap:sectionStackGap\}\}>\s*<ListGroup>/,
  'The first Library menu remains the first group beneath the shared Shell header');
 assert.match(library,/<Shell active="\/library"/);
 assert.doesNotMatch(library,/<NativeGroupedList|scrollContent=\{!native\}/);
 assert.match(library,/<View style=\{\{gap:spacing\.xs\}\}>\s*<View style=\{\{minHeight:sectionHeading\.minHeight,justifyContent:'center'\}\}>\s*<Text style=\{\{fontSize:sectionHeading\.fontSize,fontWeight:sectionHeading\.fontWeight,color:colors\.ink\}\}>Recently Added<\/Text>/,
  'Library Recently Added uses exactly the canonical Logs 44pt heading rhythm with 4pt internal gap');
 assert.equal((library.match(/minHeight:sectionHeading\.minHeight/g)||[]).length,1,
  'Only the headed Recently Added section needs the standard heading wrapper');
 assert.doesNotMatch(library,/marginTop:-|paddingTop:-|paddingBottom:-/);
 const more=source('src/ui/MoreSheetContent.tsx');
 const settings=source('src/ui/SettingsPage.tsx');
 const notifications=source('app/notifications.tsx');
 const tabs=source('src/ui/SegmentedTabs.tsx');
 const simulator=source('src/ui/SimulatorPanel.tsx');
 const grouped=source('src/ui/SharedList.tsx');
 assert.match(more,/gap:sectionStackGap,paddingBottom:spacing\.lg/);
 assert.match(settings,/gap:sectionStackGap,paddingBottom:spacing\.xl/);
 assert.match(notifications,/gap:sectionStackGap/);
 assert.equal((tabs.match(/marginBottom:sectionStackGap/g)||[]).length,2);
 assert.match(simulator,/return <>\s*<View style=\{\{gap:sectionStackGap\}\}>/);
 assert.match(grouped,/export function ListSection[\s\S]*?return <View style=\{\{gap:spacing\.xs\}\}>/);
 assert.match(simulator,/padding:spacing\.lg,gap:spacing\.md/);
 assert.match(source('app/(main)/insights.tsx'),/rowGap:spacing\.widgetGap/);
 assert.match(source('src/ui/MealSection.tsx'),/padding:spacing\.base,gap:spacing\.md/);
});

test('Native food row long press uses plain SwiftUI Menu primary action, NOT raised ContextMenu preview',()=>{
 const owner=source('src/ui/NativeActionMenu.tsx');
 const adapter=source('src/ui/NativeMealActionMenu.ios.tsx');
 const meal=source('src/ui/MealSection.tsx');
 assert.match(owner,/if\(Platform\.OS==='ios'&&longPress\)/);
 assert.match(owner,/<Host matchContents style=\{\{width:'100%'\}\}>/);
 assert.match(owner,/<Menu label=\{<RNHostView matchContents>/);
 assert.match(owner,/onPrimaryAction=\{onPrimaryAction\}/);
 assert.match(owner,/buttonStyle\('plain'\)/);
 assert.match(owner,/menuIndicator\('hidden'\)/);
 assert.match(owner,/item\.destructive\?'destructive':undefined/);
 assert.match(adapter,/onPrimaryAction=\{onPrimaryAction\}/);
 assert.match(meal,/shouldOpenOnLongPress items=\{actionsFor\(entry\)\}/);
 assert.match(meal,/onPrimaryAction=\{\(\)=>onDetails\(entry\)\}/);
 assert.match(meal,/if\(Platform\.OS==='ios'\)\{\s*return <View testID=\{'meal-entry-'/);
 assert.doesNotMatch(owner,/<ContextMenu\b|contextMenu\(/);
 assert.doesNotMatch(meal,/shadowOpacity|shadowRadius|elevation:|scale:1\.0[1-9]/);
 const rows=meal.match(/function FoodEntryRow[\s\S]*?(?=\nexport function|\nfunction)/)?.[0]??'';
 const nativeRow=rows.match(/if\(Platform\.OS==='ios'\)\{\s*return (<View[\s\S]*?<\/View>);\s*\}/)?.[1]??'';
 assert.ok(nativeRow,'native food rows expose a static label for the SwiftUI Menu');
 assert.doesNotMatch(nativeRow,/\bon(?:LongPress|Press(?:In|Out)?)=/);
 assert.match(rows,/<AnimatedPressable[\s\S]*?onLongPress=\{\(\)=>\{[\s\S]*?onHold\(/);
 assert.match(owner,/MenuView shouldOpenOnLongPress=\{longPress\}/);
});

test('Copy, Move, Delete and total ellipsis menu survive, with no duplicate native tap handler',()=>{
 const native=source('src/ui/NativeActionMenu.tsx');
 const meal=source('src/ui/MealSection.tsx');
 const fallback=source('src/ui/NativeMealActionMenu.tsx');
 const model=source('src/ui/mealActionModel.ts');
 assert.match(meal,/<NativeMealActionMenu items=\{actionsFor\(null\)\}>/);
 assert.match(meal,/onPress=\{\(\)=>\{if\(!didHold\.current\)runAction\(onDetails\);\}\}/);
 assert.match(model,/id:'copy'/);
 assert.match(model,/id:'move'/);
 assert.match(model,/id:'delete'/);
 assert.match(native,/onPress=\{\(\)=>invoke\(item\)\}/);
 assert.match(native,/const item=items\.find\(item=>item\.id===event\.nativeEvent\.event\)/);
 assert.match(fallback,/onPrimaryAction\?:\(\)=>void/);
});
