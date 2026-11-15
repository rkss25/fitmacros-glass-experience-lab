import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

/** Durable navigation/presentation contracts, not geometry or screenshot locks.
 * Source evidence alone never certifies UIKit or iPhone rendering.
 */
test('all main destinations keep native Stack ownership under the native tab bar',()=>{
 const tabs=src('app/(main)/_layout.ios.tsx');
 const root=src('app/_layout.tsx');
 assert.match(tabs,/<NativeTabs.Trigger name="today">/);
 assert.match(tabs,/<NativeTabs.Trigger name="insights">/);
 assert.match(tabs,/<NativeTabs.Trigger name="library">/);
 assert.match(tabs,/<NativeTabs.Trigger name="log" prominent/);
 assert.match(root,/<Stack.Screen name="\(main\)" options=\{\{headerShown:false\}\}/);
 for(const tab of ['today','insights','library']){
  assert.match(src('app/(main)/'+tab+'/_layout.tsx'),/headerLargeTitle:true/);
  assert.match(src('app/(main)/'+tab+'/index.tsx'),/<ScreenHeader/);
 }
 const shell=src('src/ui/Shell.tsx');
 const toolbar=src('src/ui/NativeMainToolbar.tsx');
 assert.match(shell,/return <NativeMainToolbar title=\{title\}/);
 assert.doesNotMatch(shell,/PersistentHeaderActions|header-action-pill/);
 assert.match(toolbar,/Stack.Toolbar placement="right"/);
 assert.match(toolbar,/Stack.Toolbar.MenuAction/);
});
test('native toolbar keeps notifications, actions and secondary back/save callbacks',()=>{
 const main=src('src/ui/NativeMainToolbar.tsx');
 const page=src('src/ui/PageHeader.tsx');
 assert.match(main,/Share.share\(/);
 assert.match(main,/has\('notifications'\)/);
 assert.match(main,/onPress=\{action.onPress\}/);
 assert.match(main,/destructive=\{action.destructive\}/);
 assert.match(page,/Stack.Toolbar placement="left"/);
 assert.match(page,/onPress=\{onBack\}/);
 assert.match(page,/onPress=\{action.onPress\}/);
});
test('UIKit sheet ownership retains dirty edits, native dismissal, date and content contracts',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(modal,/presentationStyle="formSheet"/);
 assert.match(modal,/presentationStyle=\{contentHeightHint!==undefined\?'formSheet':'pageSheet'\}/);
 assert.match(modal,/allowSwipeDismissal=\{!dirty\}/);
 assert.match(modal,/onDismiss=\{complete\}/);
 assert.match(modal,/useFixedModalRetention/);
 assert.match(modal,/onConfirm=\{\(\)=>\{setDiscard\(false\);onClose\(\);\}\}/);
 assert.doesNotMatch(modal,/PanResponder\.create\(|Animated.spring\(/);
 const cal=src('src/ui/GoToDateSheet.tsx');
 assert.match(cal,/<DateCalendar/);
 assert.match(cal,/setDraft\(localToday\(\)\)/);
 const library=src('app/(main)/library/index.tsx');
 assert.match(library,/router.push\(\{pathname:'\/library\/\[category\]'/);
 assert.match(library,/<PersonalLibraryEditorHost selection=\{editing\}/);
});
