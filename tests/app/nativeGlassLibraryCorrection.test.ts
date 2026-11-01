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
test('Plus modal cannot hide native tab bar, and modal opens only after route restore',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const route=src('app/(main)/log.tsx');
 const provider=src('src/ui/LoggingModal.tsx');
 assert.doesNotMatch(tabs,/hidden=\{logging.isOpen\}/);
 assert.match(route,/logging.openAfterTabReturn\(\)/);
 assert.match(route,/router.replace\(lastRoute\)/);
 assert.match(provider,/if\(!returnPending\|\|pathname==='\/log'\)return/);
});
test('header never displays four icons before its one glass surface has expanded',()=>{
 const s=src('src/ui/Shell.tsx');
 assert.match(s,/const \[renderedActions,setRenderedActions\]=useState/);
 assert.match(s,/if\(pillWidth<=previousWidth.current\)setRenderedActions\(actions\)/);
 assert.match(s,/if\(finished\)setRenderedActions\(actions\)/);
 assert.match(s,/overshootClamping:false/);
 assert.match(s,/const buttons=allButtons.filter\(button=>renderedActions.includes\(button.action\)\)/);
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
