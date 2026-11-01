import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('iOS More uses Expo-native sheet presentation rather than a second RN animated sheet',()=>{
 const native=source('src/ui/MoreSheet.ios.tsx');
 assert.match(native,/import \{BottomSheet,Host,RNHostView\} from '@expo\/ui'/);
 assert.match(native,/<RNHostView>[\s\S]*?<MoreSheetContent onNavigate=\{onNavigate\}\/\>[\s\S]*?<\/RNHostView>/);
 assert.match(native,/if\(dismissed\.current\)return/);
 assert.match(native,/dismissed\.current=true/);
 assert.match(native,/<Host style=\{\{position:'absolute',width:1,height:1\}\}><BottomSheet isPresented=\{visible\}/);
 assert.match(native,/snapPoints=\{\[\{fraction:0\.90\}\]\}/);
 assert.match(native,/showDragIndicator=\{false\}/);
 assert.match(native,/testID="more-fixed-modal"/);
 assert.match(native,/containerColor=\{fixedModalFill\}/);
 assert.match(native,/onDismiss=\{finish\}/);
 assert.match(native,/if\(visible\)onClose\(\)/);
 assert.match(native,/onDismissComplete\?\.\(\)/);
 assert.match(native,/<GlassControl label="Close More" onPress=\{onClose\} style=\{\{width:44,height:44\}\}>/);
 assert.doesNotMatch(native,/PanResponder|Animated\.timing|<FixedModal|setTimeout|<Modal /);
});

test('Settings inherits the former More destinations without duplicate Simulator navigation',()=>{
 const content=source('src/ui/MoreSheetContent.tsx');
 const shell=source('src/ui/Shell.tsx');
 const page=source('app/settings-hub.tsx');
 for(const item of ['/profile','/goals','/appearance','/pages','/resources','/about','/settings'])
  assert.ok(content.includes("route:'"+item+"'"));
 assert.doesNotMatch(content,/title:'Simulator'/);
 assert.match(page,/MoreSheetContent onNavigate/);
 assert.match(shell,/returnToMore/);
 assert.match(source('app/simulator.tsx'),/PageHeader/);
});
test('More navigation is system-native, not another bottom overlay',()=>{
 const native=source('app/(main)/_layout.ios.tsx');
 const page=source('app/settings-hub.tsx');
 const day=source('src/ui/DayCarousel.tsx');
 assert.match(native,/<NativeTabs.Trigger name="outlook">/);
 assert.equal((native.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
 assert.match(page,/title="Settings"/);
 assert.match(day,/<GlassSurface testID="date-selection-fill" variant="solidAccent"/);
});
