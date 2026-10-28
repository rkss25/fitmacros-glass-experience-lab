import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const code=(path:string)=>readFileSync(path,'utf8');

test('iOS native accents own liquid hold and normal taps without plus label popup',()=>{
 const ios=code('src/ui/LiquidAccentAction.ios.tsx');
 const fallback=code('src/ui/LiquidAccentAction.tsx');
 const shell=code('src/ui/Shell.tsx');
 const modal=code('src/ui/ModalPresentation.tsx');
 assert.match(ios,/Gesture\.Race\(tap,pan\)/);
 assert.match(ios,/activateAfterLongPress\(320\)/);
 assert.match(ios,/limit\(event.translationX\*\.36\)/);
 assert.match(ios,/limit\(event.translationY\*\.36\)/);
 assert.match(ios,/scheduleOnRN\(onPress\)/);
 assert.match(ios,/onAccessibilityAction=/);
 assert.match(shell,/<LiquidAccentAction testID="today-log-food"/);
 assert.match(modal,/<LiquidAccentAction testID="fixed-modal-confirm"/);
 assert.doesNotMatch(shell,/plusHold&&<View|consumedPlusHold/);
 assert.doesNotMatch(fallback,/GestureDetector|react-native-reanimated/);
});

test('native glass buttons morph to labels instead of appending text to icon',()=>{
 const surface=code('src/ui/GlassSurface.tsx');
 const shell=code('src/ui/Shell.tsx');
 assert.match(surface,/variant!=='solidAccent'/);
 assert.match(surface,/Platform.OS==='ios'&&nativeLabel&&held\?null:children/);
 assert.match(shell,/headerHoldLabel&&<View pointerEvents="none"/);
 assert.match(shell,/opacity:headerHoldLabel\?0:1/);
 assert.doesNotMatch(shell,/headerHoldLabel&&<View pointerEvents="none"\s*style=\{\{position:'absolute',top:Math\.max/);
});

test('iOS native headers derive their bottom edge and content inset from the same row geometry',()=>{
 const shell=code('src/ui/Shell.tsx');
 const fixed=code('src/ui/ModalPresentation.tsx');
 const geometry=code('src/ui/headerMaterialMath.ts');
 assert.match(shell,/const headerBottom=Math\.max\(insets.top,8\)\+74/);
 assert.match(shell,/contentTop=stickyHeader\?headerBottom\+16:/);
 assert.match(shell,/borderBottomWidth:1,borderBottomColor:colors\.line/);
 assert.match(geometry,/IOS_FIXED_MODAL_HEADER_HEIGHT=72/);
 assert.match(fixed,/headerHeight=Platform.OS==='ios'\?IOS_FIXED_MODAL_HEADER_HEIGHT:FIXED_MODAL_HEADER_HEIGHT/);
 assert.match(fixed,/paddingTop:contentInset/);
 assert.match(fixed,/native-inline-discard-confirmation/);
 assert.match(fixed,/FloatingModal visible=\{Platform.OS!=='ios'&&discard&&visible\}/);
});

test('native bottom and period selectors render persistent glass while keeping web/Android flat',()=>{
 const ios=code('src/ui/NativeScrubTabs.ios.tsx');
 const glass=code('src/ui/GlassSurface.tsx');
 const shell=code('src/ui/Shell.tsx');
 const app=code('app/metric.tsx');
 assert.match(ios,/previewIndex\?\?selectedIndex/);
 assert.match(ios,/scheduleOnRN\(showPreview,slot\)/);
 assert.match(ios,/moving=\{moving&&!reduceMotion\} persistent nativeMaterial=\{material\}/);
 assert.match(glass,/persistent=false/);
 assert.match(glass,/moving\|\|persistent/);
 assert.match(shell,/NativeScrubTabs mode="bottom"/);
 assert.match(app,/NativeScrubTabs mode="period"/);
 assert.match(shell,/duration:285/);
});

test('Library is user curated and ingredient search remains inside one FixedModal',()=>{
 const library=code('app/library.tsx');
 const editor=code('src/ui/PersonalLibraryEditor.tsx');
 const state=code('src/data/demo.tsx');
 const log=code('src/ui/LoggingModal.tsx');
 assert.match(library,/personal-library-foods/);
 assert.match(library,/personal-library-recipes/);
 assert.match(library,/personal-library-meals/);
 assert.doesNotMatch(library,/bundledFoodCount|catalogNote|searchFoods\(foodCatalog/);
 assert.match(editor,/library-inline-ingredient-search/);
 assert.match(editor,/ingredient-result-/);
 assert.match(editor,/<FixedModal visible=\{visible\}/);
 assert.doesNotMatch(editor,/<FloatingModal/);
 assert.match(editor,/setParts\(old=>/);
 assert.match(state,/saveUserCollection:/);
 assert.match(log,/collectionAsFood\(item/);
 assert.match(code('src/ui/MealDestinationSheet.tsx'),/destination-meal-inline-picker/);
});
