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
 assert.match(detail,/icon:'plus'/);
 assert.match(primitives,/>Create<\/Text>/);
});
test('Plus modal is not driven by logging.isOpen tab visibility and opens after route restore',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const route=src('app/(main)/log.tsx');
 const provider=src('src/ui/LoggingModal.tsx');
 assert.doesNotMatch(tabs,/hidden=\{logging.isOpen\}/);
 assert.match(route,/logging.openAfterTabReturn\(\)/);
 assert.match(route,/router.replace\(lastRoute\)/);
 assert.match(provider,/if\(!returnPending\|\|pathname==='\/log'\)return/);
});
test('native header uses system glass morph and direct system-managed button feedback',()=>{
 const shell=src('src/ui/Shell.tsx');
 const native=src('src/ui/NativeAdaptiveHeader.ios.tsx');
 assert.match(shell,/<NativeAdaptiveHeader/);
 assert.match(shell,/if\(!actions.length\|\|showNativeActionGlass\)return/);
 assert.match(native,/<Host style=\{\{width:HOST_WIDTH,height:SIZE\}\}/);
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
 assert.match(native,/items.find\(item=>item.id===event.nativeEvent.event\)\?\.onPress\(\)/);
 assert.doesNotMatch(native,/setTimeout|Animated.spring/);
 assert.match(src('src/ui/NativeHeaderMenu.tsx'),/NativeActionMenu/);
 assert.match(src('src/ui/NativeMealActionMenu.ios.tsx'),/NativeActionMenu/);
});
