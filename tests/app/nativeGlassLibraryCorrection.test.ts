import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('creation timestamps are persistent and never replaced by modification dates',()=>{
 const food=src('src/domain/types.ts'),collections=src('src/domain/personalLibrary.ts');
 const editor=src('src/ui/PersonalLibraryEditor.tsx'),list=src('src/ui/personalLibraryListing.ts');
 assert.match(food,/createdAt\?: number/);
 assert.match(collections,/createdAt\?:number/);
 assert.match(editor,/createdAt:currentFood\?\.createdAt/);
 assert.match(editor,/createdAt:currentCollection\?\.createdAt/);
 assert.match(list,/export function recentlyAddedItems/);
 assert.match(list,/return bTime-aTime/);
 assert.doesNotMatch(list,/createdAt:food.updatedAt|createdAt:item.updatedAt/);
});
test('Library rows and empty states have one visual foundation reused by Settings and Widget Manager',()=>{
 const primitives=src('src/ui/SharedList.tsx');
 const home=src('app/(main)/library.tsx'),detail=src('app/library/[category].tsx');
 const settings=src('src/ui/MoreSheetContent.tsx'),manager=src('src/ui/WidgetManager.tsx');
 assert.match(primitives,/export function ListGroup/);
 assert.match(primitives,/export function ListRow/);
 assert.match(primitives,/export function ListEmptyState/);
 assert.match(home,/Recently Added/);
 assert.doesNotMatch(home,/Recently Modified|Your Library<\/Text>/);
 assert.match(home,/ListGroup/);
 assert.match(detail,/ListEmptyState/);
 assert.match(settings,/ListRow/);
 assert.match(manager,/sharedListRowStyle/);
 assert.match(detail,/actionGroup=\{\{sortOptions,onCreate:create\}\}/);
 assert.match(primitives,/>Create<\/Text>/);
});

test('native header uses system glass morph and direct system-managed button feedback',()=>{
 const shell=src('src/ui/Shell.tsx');
 const native=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(shell,/if\(!actions.length\)return null/);
 assert.match(native,/\['share','settings','sort','plus'\]\.includes/);
 assert.match(native,/<Host style=\{\{width,height:SIZE\}\}>/);
 assert.match(native,/glassEffect\(\{shape:'capsule',glass:\{variant:'regular',interactive:true\}\}\)/);
 assert.match(native,/buttonStyle\('plain'\)/);
 assert.doesNotMatch(native,/Namespace|GlassEffectContainer|glassEffectId/);
 assert.match(native,/<Menu key=\{item.id\}/);
 assert.doesNotMatch(native,/usePressPop|Animated|Pressable|onPressIn/);
});
test('FixedModal has a full-height ScrollView with bottom-safe-area padding inside content',()=>{
 const s=src('src/ui/ModalPresentation.tsx');
 assert.match(s,/style=\{\{flex:1\}\} contentInsetAdjustmentBehavior="never"/);
 assert.match(s,/paddingBottom:Math.max\(insets.bottom,8\)\+spacing.lg/);
 assert.match(s,/paddingTop:contentInset,flexGrow:1/);
 assert.doesNotMatch(s,/overflow:'hidden',paddingBottom:Math.max\(insets.bottom,8\)/);
});
test('native action menus are shared and delegate feedback to SwiftUI rather than a timer',()=>{
 const native=src('src/ui/NativeActionMenu.tsx');
 assert.match(native,/MenuView shouldOpenOnLongPress/);
 assert.match(native,/onPrimaryAction=\{onPrimaryAction\}/);
 assert.match(native,/menuIndicator\('hidden'\)/);
 assert.match(src('src/ui/MealSection.tsx'),/onPrimaryAction=\{\(\)=>onDetails\(entry\)\}/);
 assert.match(native,/items.find\(item=>item.id===event.nativeEvent.event\)\?\.onPress\(\)/);
 assert.doesNotMatch(native,/setTimeout|Animated.spring/);
 const header=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(header,/<Label title=\{action.label\} icon=\{menuGlyph\(action.nativeAssetName,action.destructive\)\}\/>/);
 assert.match(header,/<Image assetName=\{assetName\} size=\{20\}/);
 assert.doesNotMatch(header,/menuGlyph=\(Icon:LucideIcon/);
 assert.match(header,/systemImage=\{action.systemImage\}/);
 assert.match(src('src/ui/NativeMealActionMenu.ios.tsx'),/NativeActionMenu/);
});

test('Library home uses Logs shared scrolling; native grouped List remains on secondary screens',()=>{
 const library=src('app/(main)/library.tsx');
 const category=src('app/library/[category].tsx');
 const field=src('src/ui/SearchField.tsx'),quick=src('src/ui/QuickSearch.tsx');
 const empty=src('src/ui/SharedList.tsx');
 const grouped=src('src/ui/NativeGroupedList.ios.tsx');
 const notifications=src('app/notifications.tsx');
 const settings=src('app/settings-hub.tsx');
 assert.match(field,/borderRadius:controlSizes\.field\/2/);
 assert.match(field,/minHeight:controlSizes\.field/);
 assert.match(quick,/<GlassSearchInput ref=\{inputRef\}/);
 assert.match(quick,/height:inputHeight,/);
 assert.match(quick,/paddingLeft:stacked\?quickSearchEditorMetrics.expandedHorizontalInset:quickSearchLeadingActionWidth\+quickSearchComposerInset/);
 assert.match(quick,/paddingTop:stacked\?quickSearchEditorMetrics.expandedTopInset:quickSearchEditorMetrics.compactVerticalInset/);
 assert.match(quick,/paddingBottom:stacked\?quickSearchEditorMetrics.expandedBottomInset:quickSearchEditorMetrics.compactVerticalInset/);
 assert.match(src('src/ui/GlassSearchInput.tsx'),/lineHeight:quickSearchEditorMetrics\.lineHeight,paddingVertical:0/);
 assert.match(category,/headerRowHeight=\{SECONDARY_SCREEN_HEADER_HEIGHT\}/);
 assert.match(category,/<QuickSearch ref=\{quickSearch\} mode="search" placement="inline" value=\{query\} onChangeText=\{setQuery\}/);
 assert.match(category,/style=\{\{width:'100%',paddingHorizontal:native\?spacing.screen:0\}\}/);
 assert.doesNotMatch(empty,/minHeight:390/);
 assert.match(grouped,/listStyle\('insetGrouped'\)/);
 assert.match(grouped,/listSectionMargins\(\{edges:'top',length:index===0\?topContentInset:0\}\)/);
 assert.match(grouped,/ignoreSafeArea=\{topContentInset>0\?'all':undefined\}/);
 assert.doesNotMatch(library,/<NativeGroupedList|scrollContent=\{!native\}/);
 assert.match(library,/<Shell active="\/library"/);
 assert.match(library,/<ListGroup>/);
 for(const screen of [category,notifications,settings])
  assert.match(screen,/<NativeGroupedList/);
 assert.doesNotMatch(library,/borderTopWidth|topListOffset|paddingTop:-/);
});
