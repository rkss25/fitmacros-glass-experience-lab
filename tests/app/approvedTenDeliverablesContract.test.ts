import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const code=(path:string)=>readFileSync(path,'utf8');

test('native Plus remains a separate action with Apple glass and subtle bounce',()=>{
 const ios=code('src/ui/LiquidPlusAction.ios.tsx');
 const native=code('app/(main)/_layout.ios.tsx');
 const accent=code('src/ui/LiquidAccentAction.tsx');
 const modal=code('src/ui/ModalPresentation.tsx');
 assert.match(ios,/<NativeLiquidButton testID=\{testID\} label=\{label\}/);
 assert.match(code('src/ui/NativeLiquidButton.ios.tsx'),/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.doesNotMatch(ios,/smallNativeGrowth/);
 assert.match(ios,/if\(!consumedHold.current\)runAction\(onPress\)/);
 assert.doesNotMatch(native,/log-food-action|prominent disabled|plus-accent/);
 assert.match(modal,/<GlassControl variant="solidAccent"[\s\S]*?testID="fixed-modal-confirm"/);
 assert.match(accent,/<GlassControl label=\{label\}/);
});

test('secondary GlassControl hold labels remain, but the persistent main header never morphs',()=>{
 const surface=code('src/ui/GlassSurface.tsx');
 const shell=code('src/ui/Shell.tsx');
 assert.match(surface,/Platform.OS==='ios'&&nativeLabel&&held\?null:children/);
 assert.match(shell,/buttons\.map\(renderButton\)/);
 assert.match(shell,/width:pillWidth,height:HEADER_ACTION_PILL_HEIGHT/);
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
 assert.match(geometry,/IOS_FIXED_MODAL_HEADER_HEIGHT=78/);
 assert.match(fixed,/headerHeight=Platform.OS==='ios'\?IOS_FIXED_MODAL_HEADER_HEIGHT:FIXED_MODAL_HEADER_HEIGHT/);
 assert.match(fixed,/paddingTop:contentInset/);
 assert.match(fixed,/native-inline-discard-confirmation/);
 assert.match(fixed,/FloatingModal visible=\{Platform.OS!=='ios'&&discard&&visible\}/);
});

test('native system tabs own the iOS bottom selection and period tabs use native controls',()=>{
 const layout=code('app/(main)/_layout.ios.tsx');
 const shell=code('src/ui/Shell.tsx');
 const period=code('app/metric.tsx');
 assert.match(layout,/<NativeTabs tintColor=\{colors\.accent\}/);
 assert.doesNotMatch(layout,/<NativeTabs.BottomAccessory>/);
 assert.doesNotMatch(layout,/log-food-action|prominent disabled|plus-accent/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
 assert.match(period,/<NativePeriodTabs items=\{horizons\}/);
 assert.match(code('src/ui/NativePeriodTabs.ios.tsx'),/community\/segmented-control/);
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
 assert.match(picker,/<FixedModal scrollToEndSignal=\{scrollRequest\}/);
 assert.doesNotMatch(picker,/<FloatingModal/);
 assert.match(picker,/<MealChoiceField label="Destination"/);
 assert.match(code('src/ui/MealChoiceField.tsx'),/placement="anchored"/);
});
