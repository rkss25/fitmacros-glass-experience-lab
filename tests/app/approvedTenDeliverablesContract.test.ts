import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const code=(path:string)=>readFileSync(path,'utf8');

test('native Plus trusts Apple interactive material; Check keeps shared glass feedback',()=>{
 const ios=code('src/ui/LiquidPlusAction.ios.tsx');
 const fallback=code('src/ui/LiquidPlusAction.tsx');
 const accent=code('src/ui/LiquidAccentAction.tsx');
 const shell=code('src/ui/Shell.tsx');
 const modal=code('src/ui/ModalPresentation.tsx');
 assert.match(ios,/isInteractive=\{!disabled\}/);
 assert.match(ios,/glassEffectStyle="regular"/);
 assert.match(ios,/tintColor=\{colors\.accent\}/);
 assert.match(ios,/onPressIn=\{\(\)=>\{consumedHold\.current=false;trigger\(\);\}\}/);
 assert.match(ios,/onPressOut=\{release\}/);
 assert.match(ios,/onAccessibilityAction=/);
 assert.doesNotMatch(ios,/Gesture\.Race|activateAfterLongPress|useSharedValue|withSpring\(/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.match(modal,/<LiquidAccentAction[\s\S]*?testID="fixed-modal-confirm"/);
 assert.match(accent,/<GlassControl label=\{label\}/);
 assert.match(fallback,/export \{LiquidAccentAction as LiquidPlusAction\} from '\.\/LiquidAccentAction'/);
 assert.doesNotMatch(fallback,/plusDeformation|Gesture|onTouchMove|onLongPress/);
 assert.doesNotMatch(shell,/plusHold&&<View|consumedPlusHold/);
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
 assert.match(shell,/const headerBottom=Math\.max\(insets.top,8\)\+MAIN_SCREEN_HEADER_HEIGHT/);
 assert.match(shell,/contentTop=stickyHeader\?headerBottom\+16:/);
 assert.doesNotMatch(shell,/borderBottomWidth:1,borderBottomColor:colors\.line/);
 assert.doesNotMatch(fixed,/borderBottomWidth:1,borderBottomColor:colors\.line/);
 assert.match(shell,/centeredHeaderOffset\(MAIN_SCREEN_HEADER_HEIGHT,HEADER_ACTION_PILL_HEIGHT\)/);
 assert.match(fixed,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(geometry,/IOS_FIXED_MODAL_HEADER_HEIGHT=72/);
 assert.match(fixed,/headerHeight=Platform.OS==='ios'\?IOS_FIXED_MODAL_HEADER_HEIGHT:FIXED_MODAL_HEADER_HEIGHT/);
 assert.match(fixed,/paddingTop:contentInset/);
 assert.match(fixed,/native-inline-discard-confirmation/);
 assert.match(fixed,/FloatingModal visible=\{Platform.OS!=='ios'&&discard&&visible\}/);
});

test('bottom and period selectors are flat at rest and glass only in motion',()=>{
 const ios=code('src/ui/NativeScrubTabs.ios.tsx');
 const glass=code('src/ui/GlassSurface.tsx');
 const shell=code('src/ui/Shell.tsx');
 const app=code('app/metric.tsx');
 assert.match(ios,/previewIndex\?\?selectedIndex/);
 assert.match(ios,/scheduleOnRN\(showPreview,slot\)/);
 assert.match(ios,/<SlidingSelectionFill moving nativeMaterial=\{material\}/);
 assert.match(ios,/opacity:glassOpacity\.get\(\)/);
 assert.match(glass,/persistent:_persistent=false/);
 assert.match(glass,/if\(canNativeGlass&&!reduced&&moving\)/);
 assert.match(glass,/return <FlatSelectionFill/);
 assert.match(shell,/NativeScrubTabs mode="bottom"/);
 assert.match(app,/NativeScrubTabs mode="period"/);
 assert.match(shell,/duration:285/);
});

test('Library is user curated and ingredient search remains inside one FixedModal',()=>{
 const library=code('app/library.tsx');
 const editor=code('src/ui/PersonalLibraryEditor.tsx');
 const state=code('src/data/demo.tsx');
 const log=code('src/ui/LoggingModal.tsx');
 assert.match(library,/personal-library-'\+kind\.toLowerCase\(\)/);
 assert.match(library,/router\.push\(\{pathname:'\/library\/\[category\]'/);
 const category=code('app/library/[category].tsx');
 assert.match(category,/title=\{kind\}/);
 assert.match(category,/PersonalLibraryEditorHost/);
 assert.doesNotMatch(category,/<ScreenHeader|contextAction=/);
 assert.doesNotMatch(library,/bundledFoodCount|catalogNote|searchFoods\(foodCatalog/);
 assert.match(editor,/library-inline-ingredient-search/);
 assert.match(editor,/ingredient-result-/);
 assert.match(editor,/<FixedModal visible=\{visible\}/);
 assert.doesNotMatch(editor,/<FloatingModal/);
 assert.match(editor,/setParts\(old=>/);
 assert.match(state,/saveUserCollection:/);
 assert.match(log,/collectionAsFood\(item/);
 const picker=code('src/ui/MealDestinationSheet.tsx');
 assert.match(picker,/<FloatingModal visible=\{visible&&mealPickerOpen\}/);
 assert.doesNotMatch(picker,/destination-meal-inline-picker|Platform\.OS!=='ios'&&mealPickerOpen/);
});
