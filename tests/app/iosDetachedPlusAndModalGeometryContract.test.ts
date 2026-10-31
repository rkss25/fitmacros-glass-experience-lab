import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('iOS native tabs own exactly four real destinations, no fifth Plus route or accessory',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 assert.match(tabs,/from 'expo-router\/native-tabs'/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,4);
 for(const route of ['today','insights','library','simulator'])
  assert.match(tabs,new RegExp('<NativeTabs\\.Trigger name="'+route+'">'));
 assert.doesNotMatch(tabs,/prominent|log-food-action|plus-accent|BottomAccessory|Gesture\.Pan/);
 assert.ok(!existsSync('app/(main)/log-food-action.tsx'));
});
test('Plus is independent native green Liquid Glass, visible only on main tabs',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 const plus=source('src/ui/NativeDetachedLogAction.ios.tsx');
 const shell=source('src/ui/Shell.tsx');
 const nativeButton=source('src/ui/LiquidPlusAction.ios.tsx');
 assert.match(plus,/destinations=\['\/today','\/insights','\/library','\/simulator'\] as const/);
 assert.match(plus,/BUTTON_SIZE=64/);
 assert.match(plus,/BAR_CLEARANCE=82/);
 assert.match(plus,/requireOptionalNativeModule\('FitmacrosBottomChrome'\)/);
 assert.match(plus,/<NativeBottomChrome style=\{\{width:'100%',height:112\}\}/);
 assert.match(plus,/if\(hasNativeCompactBottomChrome&&width<600&&NativeBottomChrome\)/);
 assert.match(tabs,/hidden=\{nativeChrome\}/);
 assert.match(plus,/pointerEvents="box-none"/);
 assert.match(plus,/logging\.isOpen\|\|keyboardVisible/);
 assert.match(plus,/<LiquidPlusAction label="Log food" testID="today-log-food"/);
 assert.match(plus,/onPress=\{\(\)=>logging\.open\(\)\}/);
 assert.match(nativeButton,/<NativeLiquidButton testID=\{testID\} label=\{label\}/);
 assert.match(nativeButton,/size=\{size\} accent disabled=\{disabled\} suppressLongPress/);
 assert.match(shell,/<PersistentBottomNav\/><NativeDetachedLogAction\/>/);
 assert.match(source('src/ui/NativeDetachedLogAction.tsx'),/return null/);
 assert.match(shell,/const visible=Platform\.OS!=='ios'&&nav\.some/);
});
test('FixedModal/More circular actions are large, aligned, and have real native glass material',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const more=source('src/ui/MoreSheet.ios.tsx');
 const surface=source('src/ui/GlassSurface.tsx');
 assert.equal((modal.match(/<GlassControl/g)||[]).length,4);
 assert.doesNotMatch(modal,/<SystemGlassAction|<LiquidAccentAction/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} style=\{\{width:headerActionSize,height:headerActionSize\}\}>/);
 assert.match(modal,/<GlassControl variant="solidAccent"/);
 assert.match(modal,/testID="fixed-modal-confirm"/);
 assert.match(modal,/disabled=\{confirmDisabled\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/<GlassControl label="Share Nutrient Totals"/);
 assert.match(modal,/<GlassControl label="Clear Notifications"/);
 assert.match(modal,/<View style=\{\{width:headerActionSize,height:headerActionSize\}\}\/>/);
 assert.match(more,/<GlassControl label="Close More" onPress=\{onClose\} style=\{\{width:52,height:52\}\}>/);
 assert.match(more,/<View style=\{\{width:52,height:52\}\}\/>/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/headerActionSize=Platform.OS==='ios'\?52:44/);
 assert.match(surface,/<GlassView/);
 assert.match(surface,/isInteractive=\{interactive\}/);
 assert.match(surface,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone\.tint:undefined\}/);
});
test('modal sheet dirty discard, scroll, dismiss and nested menus still share same source',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(modal,/if\(dirty\)\{setDiscard\(true\);\}else onClose\(\);/);
 assert.match(modal,/onDismiss=\{Platform\.OS==='ios'\?reportDismiss:undefined\}/);
 assert.match(modal,/\{floatingOverlay\}/);
 assert.match(modal,/scrollContent\?<ScrollView/);
 assert.match(source('src/ui/MoreSheet.ios.tsx'),/RNHostView/);
});
