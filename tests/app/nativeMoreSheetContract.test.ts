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
 assert.match(native,/<GlassControl label="Close More" onPress=\{onClose\} style=\{\{width:52,height:52\}\}>/);
 assert.doesNotMatch(native,/PanResponder|Animated\.timing|<FixedModal|setTimeout|<Modal /);
});

test('More menu content and callbacks remain shared, with no data or navigation copies',()=>{
 const content=source('src/ui/MoreSheetContent.tsx');
 const ios=source('src/ui/MoreSheet.ios.tsx');
 const fallback=source('src/ui/MoreSheet.tsx');
 const shell=source('src/ui/Shell.tsx');
 for(const item of ['/profile','/goals','/appearance','/pages','/resources','/about','/settings']){
  assert.ok(content.includes("route:'"+item+"'"),item+' missing');
 }
 assert.match(content,/kind="row" surface="modal-card" feedback="darken"/);
 assert.match(content,/onPress=\{\(\)=>onNavigate\(route\)\}/);
 assert.match(ios,/<MoreSheetContent onNavigate=\{onNavigate\}\/>/);
 assert.match(fallback,/<MoreSheetContent onNavigate=\{onNavigate\}\/>/);
 assert.match(fallback,/<FixedModal visible=\{visible\} title="More" rightAction="none"/);
 assert.match(shell,/<MoreSheet visible=\{moreOpen\} onClose=\{\(\)=>setMoreOpen\(false\)\} onDismissComplete=\{onMoreDismiss\}/);
 assert.match(shell,/destinationAfterDismiss\.current=route/);
 assert.match(shell,/if\(destination\)router\.push\(destination\)/);
});

test('native More sheet is isolated from editable FixedModal and the one-row UIKit tab bar',()=>{
 const more=source('src/ui/MoreSheet.ios.tsx');
 const native=source('app/(main)/_layout.ios.tsx');
 const modal=source('src/ui/ModalPresentation.tsx');
 const day=source('src/ui/DayCarousel.tsx');
 assert.doesNotMatch(more,/<NativeTabs|<NativeTabs\.BottomAccessory|NativeScrubTabs/);
 assert.doesNotMatch(native,/log-food-action|prominent disabled|plus-accent/);
 assert.equal((native.match(/<NativeTabs\.Trigger name=/g)||[]).length,4);
 assert.match(modal,/usable\*\(Platform\.OS==='ios' \? 0\.90 : 0\.95\)/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} style=\{\{width:headerActionSize,height:headerActionSize\}\}>/);
 assert.match(modal,/<GlassControl variant="solidAccent"/);
 assert.match(day,/<GlassSurface testID="date-selection-fill" variant="solidAccent"/);
});
