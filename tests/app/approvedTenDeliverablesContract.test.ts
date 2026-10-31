import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const code=(path:string)=>readFileSync(path,'utf8');

test('native Plus remains adjacent to the capsule with genuine Apple glass and subtle growth',()=>{
 const ios=code('src/ui/LiquidPlusAction.ios.tsx');
 const shell=code('src/ui/Shell.tsx');
 const accent=code('src/ui/LiquidAccentAction.tsx');
 const modal=code('src/ui/ModalPresentation.tsx');
 assert.match(ios,/glassEffectStyle="regular"/);
 assert.match(ios,/isInteractive=\{!disabled\}/);
 assert.match(ios,/outputRange:\[1,1\.04\]/);
 assert.match(ios,/if\(!consumedHold.current\)runAction\(onPress\)/);
 assert.match(shell,/<LiquidPlusAction testID="today-log-food"/);
 assert.match(shell,/size=\{62\}/);
 assert.match(modal,/<LiquidAccentAction[\s\S]*?testID="fixed-modal-confirm"/);
 assert.match(accent,/<GlassControl label=\{label\}/);
});

test('secondary GlassControl hold labels remain, but the persistent main header never morphs',()=>{
 const surface=code('src/ui/GlassSurface.tsx');
 const shell=code('src/ui/Shell.tsx');
 assert.match(surface,/Platform.OS==='ios'&&nativeLabel&&held\?null:children/);
 assert.match(shell,/buttons\.map\(renderButton\)/);
 assert.match(shell,/width:PILL_WIDTH,height:HEADER_ACTION_PILL_HEIGHT/);
 assert.doesNotMatch(shell,/headerHoldLabel|compactAction|renderCompact|SMALL_PILL_WIDTH/);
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

test('approved iOS geometry and native material share one selection owner',()=>{
 const layout=code('app/(main)/_layout.ios.tsx');
 const shell=code('src/ui/Shell.tsx');
 const period=code('app/metric.tsx');
 const native=code('src/ui/NativePeriodTabs.ios.tsx');
 assert.match(layout,/return <Slot\/>/);
 assert.doesNotMatch(layout,/NativeTabs|BottomAccessory/);
 assert.match(shell,/<NativeGlassTabs mode="bottom" height=\{62\}/);
 assert.match(shell,/height:65/);
 assert.match(shell,/gap:9/);
 assert.match(shell,/left:12,right:12/);
 assert.match(period,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(native,/<NativeGlassTabs testID=\{testID\} mode="period" height=\{44\}/);
});

test('Library is user curated and ingredient search remains inside one FixedModal',()=>{
 const library=code('app/(main)/library.tsx');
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
 assert.match(picker,/<FloatingModal embedded=\{Platform.OS==='ios'\} visible=\{visible&&mealPickerOpen\}/);
 assert.doesNotMatch(picker,/destination-meal-inline-picker|Platform\.OS!=='ios'&&mealPickerOpen/);
});
