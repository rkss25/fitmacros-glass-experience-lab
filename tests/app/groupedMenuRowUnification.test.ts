import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {groupedMenuRow,sectionStackGap} from '../../src/ui/tokens';

const read=(p:string)=>readFileSync(p,'utf8');

test('all ordinary grouped menu rows share one canonical iOS-first layout rhythm',()=>{
 const shared=read('src/ui/SharedList.tsx');
 assert.match(shared,/minHeight:groupedMenuRow\.minHeight,paddingHorizontal:groupedMenuRow\.horizontalInset/);
 assert.match(shared,/paddingVertical:groupedMenuRow\.verticalInset/);
 assert.match(shared,/borderTopWidth:index===0\?0:1/);
 assert.ok(groupedMenuRow.minHeight>=44,'preserve ordinary touch accessibility');
 assert.equal(sectionStackGap,14,'outer section rhythm is not a row-height adjustment');
});

test('RN and SwiftUI page menus consume shared row geometry without compact/regular variants',()=>{
 const shared=read('src/ui/SharedList.tsx');
 const native=read('src/ui/NativeGroupedList.ios.tsx');
 const lib=read('app/(main)/library.tsx');
 const category=read('app/library/[category].tsx');
 const settings=read('src/ui/SettingsPage.tsx');
 const widget=read('src/ui/WidgetManager.tsx');
 assert.match(shared,/export function sharedListRowStyle\(index:number\)/);
 assert.match(shared,/minHeight:groupedMenuRow\.minHeight/);
 assert.match(shared,/paddingVertical:groupedMenuRow\.verticalInset/);
 assert.match(shared,/style=\{manager\?managerListRowStyle\(index\):sharedListRowStyle\(index\)\}/);
 assert.match(shared,/\.\.\.sharedListRowStyle\(index\),width:'100%',gap:0/);
 assert.match(shared,/\.\.\.sharedListRowStyle\(0\),justifyContent:'center'/);
 assert.doesNotMatch(shared,/density:'regular'\|'compact'|density==='compact'/);
 assert.match(native,/listRowInsets\(\{top:groupedMenuRow\.verticalInset,bottom:groupedMenuRow\.verticalInset,/);
 assert.match(native,/leading:groupedMenuRow\.horizontalInset,trailing:groupedMenuRow\.horizontalInset/);
 assert.match(native,/frame\(\{minHeight:groupedMenuRow\.minHeight-2\*groupedMenuRow\.verticalInset\}\)/);
 for(const path of [lib,category,settings,widget])assert.doesNotMatch(path,/density="compact"|sharedListRowStyle\(index,'compact'\)/);
 assert.match(native,/listSectionSpacing\(sectionStackGap\)/);
 assert.match(native,/listStyle\('insetGrouped'\)/);
});

test('food detail rows remain content-adaptive; native pop-up menus retain their separate role',()=>{
 const shared=read('src/ui/SharedList.tsx');
 const logging=read('src/ui/LoggingModal.tsx');
 const food=read('src/ui/FoodEntryContent.tsx');
 const pop=read('src/ui/ContextualMenu.tsx');
 assert.match(shared,/<View style=\{\{flex:1,minWidth:0\}\}>\{children\}<\/View>/);
 assert.match(logging,/<FoodResultContent presentation="compact"/);
 assert.match(food,/<NutrientStrip compact singleLine nutrients=\{nutrients\}/);
 assert.match(pop,/export function sharedMenuRowStyle\(_index:number,minHeight=50\)/);
 const contentRow=shared.slice(shared.indexOf('export function ListContentRow'),shared.indexOf('/** The empty row'));
 assert.doesNotMatch(contentRow,/height:groupedMenuRow\.minHeight|maxHeight:groupedMenuRow\.minHeight|overflow:'hidden'/);
});

test('food details reuse manager row geometry and the native grouped value trigger',()=>{
 const shared=read('src/ui/SharedList.tsx');
 const widget=read('src/ui/WidgetManager.tsx');
 const details=read('src/ui/FoodDetailsContent.tsx');
 const portion=read('src/ui/PortionFields.tsx');
 const picker=read('src/ui/NativeValueMenu.ios.tsx');
 assert.match(shared,/managerMenuRow=\{minHeight:54,/);
 assert.match(widget,/widgetRowHeight=managerMenuRow.minHeight/);
 assert.match(details,/<ListValueRow manager/);
 assert.match(portion,/managerListRowStyle\(index\)/);
 assert.match(portion,/>\{weightLabel\}<\/Text>/);
 assert.match(portion,/>Serving<\/Text>/);
 assert.match(portion,/width:portionInputWidth,height:controlSizes.icon/);
 assert.equal((portion.match(/<PortionNumberPill /g)||[]).length,2);
 assert.match(picker,/groupedValue/);
 assert.match(picker,/numberOfLines=\{1\} adjustsFontSizeToFit style=\{\{\.\.\.managerMenuRow.value,color:colors.muted/);
 assert.match(read('src/ui/LoggingModal.tsx'),/<FixedModal visible=\{reviewVisible\} title="Confirm Food"/);
 assert.match(read('src/ui/PageHeader.tsx'),/action\?\.icon==='check'\?<GlassControl variant="solidAccent"/);
});

test('food details keep source/favorite inside the summary and use legible muted values',()=>{
 const details=read('src/ui/FoodDetailsContent.tsx');
 const shared=read('src/ui/SharedList.tsx');
 const picker=read('src/ui/NativeValueMenu.ios.tsx');
 const dropdown=read('src/ui/FormDropdowns.tsx');
 const summary=details.slice(details.indexOf('return <View key={item.key}'),details.indexOf('</ListGroup>',details.indexOf('return <View key={item.key}')));
 assert.match(summary,/Source: \{item.food.source\}/);
 assert.match(summary,/\{item.accessory\}/);
 assert.match(shared,/value:\{fontSize:16,fontWeight:'400'\}/);
 assert.match(shared,/manager\?managerMenuRow.value:textRoles.pageRowSubtitle/);
 assert.match(dropdown,/color=\{groupIndex!==undefined\?colors.muted:undefined\}/);
 const grouped=picker.slice(picker.indexOf('if(groupedValue)'),picker.indexOf('return <Host style=',picker.indexOf('</Host>;',picker.indexOf('if(groupedValue)'))));
 assert.match(grouped,/<Toggle key=\{option.value\}/);
 assert.match(grouped,/onIsOnChange=\{nextSelected=>onSelect\(option.value,multiple\?nextSelected:true\)\}/);
 assert.doesNotMatch(grouped,/systemImage=/);
});
