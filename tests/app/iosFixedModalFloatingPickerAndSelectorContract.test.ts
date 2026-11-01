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

test('Copy and Move use native SwiftUI Menu with system checkmarks on iOS',()=>{
 const sheet=src('src/ui/MealDestinationSheet.tsx');
 const native=src('src/ui/NativeDestinationMealPicker.ios.tsx');
 assert.match(sheet,/<NativeDestinationMealPicker/);
 assert.match(native,/<NativeValueMenu/);
 const menu=src('src/ui/NativeValueMenu.ios.tsx');
 assert.match(menu,/<Menu label=\{<HStack/);
 assert.match(menu,/menuActionDismissBehavior\('disabled'\)/);
 assert.doesNotMatch(native,/<Popover|<FloatingModal|<MatteAction/);
 assert.match(sheet,/\{Platform.OS!=='ios'&&picker\}/);
 assert.match(sheet,/placement="anchored" anchorRef=\{anchorRef\}/);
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
