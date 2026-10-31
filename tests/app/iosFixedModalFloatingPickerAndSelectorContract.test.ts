import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('FixedModal glass spans the centered control row and tapers softly below',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const geometry=src('src/ui/headerMaterialMath.ts');
 assert.match(modal,/ModalHeaderBlur height=\{Platform\.OS==='ios'\?headerHeight\+16:headerHeight\+28\}/);
 const chrome=src('src/ui/HeaderChrome.tsx');
 assert.match(chrome,/height:fixedSheet&&Platform.OS==='ios'\?height-16:'78%'/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/<GlassControl variant="solidAccent"[\s\S]*?style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/paddingTop:contentInset/);
 assert.match(geometry,/IOS_FIXED_MODAL_HEADER_HEIGHT=78/);
 assert.match(geometry,/FIXED_MODAL_HEADER_HEIGHT=68/);
});

test('Copy and Move host one shared FloatingModal within the existing iOS FixedModal presentation',()=>{
 const picker=src('src/ui/MealDestinationSheet.tsx');
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(picker,/const picker=<FloatingModal embedded=\{Platform.OS==='ios'\} visible=\{visible&&mealPickerOpen\}/);
 assert.match(picker,/floatingOverlay=\{Platform.OS==='ios'\?picker:undefined\}/);
 assert.match(picker,/\{Platform.OS!=='ios'&&picker\}/);
 assert.match(picker,/placement="anchored" anchorRef=\{anchorRef\}/);
 assert.match(picker,/onPress=\{\(\)=>setMealPickerOpen\(true\)\}/);
 assert.match(picker,/onClose=\{\(\)=>setMealPickerOpen\(false\)\}/);
 assert.match(picker,/pressMode=\{copy\?'selection':'tap'\}/);
 assert.match(picker,/if\(copy\)setSelectedMeals\(previous=>previous.includes\(value\)\?/);
 assert.match(picker,/else\{setSelectedMeals\(\[value\]\);setMealPickerOpen\(false\);\}/);
 assert.match(modal,/floatingOverlay\?:React.ReactNode/);
 assert.match(modal,/\{floatingOverlay\}\s*<\/KeyboardAvoidingView>/);
 assert.match(modal,/if\(embedded\)return visible\?<View/);
 assert.match(modal,/const body=<View style=/);
 assert.match(modal,/return <Modal visible=\{visible\} transparent animationType="none"/);
});

test('native main tabs and metric period selectors use system-owned optics',()=>{
 const layout=src('app/(main)/_layout.ios.tsx');
 const shell=src('src/ui/Shell.tsx');
 const metric=src('app/metric.tsx');
 assert.match(layout,/from 'expo-router\/native-tabs'/);
 assert.doesNotMatch(layout,/<NativeTabs.BottomAccessory>/);
 assert.doesNotMatch(layout,/log-food-action|prominent disabled|plus-accent/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(metric,/<NativePeriodTabs items=\{horizons\}/);
 assert.doesNotMatch(layout,/SlidingSelectionFill|Gesture\.Pan|withSpring/);
});
