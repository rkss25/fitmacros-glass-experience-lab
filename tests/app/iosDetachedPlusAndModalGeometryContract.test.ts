import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('iOS bottom navigation is system-owned and uses five native positions',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 assert.match(tabs,/from 'expo-router\/native-tabs'/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
 for(const route of ['today','insights','log','outlook','library'])
  assert.match(tabs,new RegExp('<NativeTabs\\.Trigger name="'+route+'"'));
 assert.doesNotMatch(tabs,/prominent|nativeChrome|FitmacrosBottomChrome|BottomAccessory/);
 assert.ok(!existsSync('app/(main)/log-food-action.tsx'));
});
test('center Log is a system tab action returning before presenting its modal and restores the last screen',()=>{
 const tabs=source('app/(main)/_layout.ios.tsx');
 const log=source('app/(main)/log.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(tabs,/minimizeBehavior="never"/);
 assert.match(log,/logging.openAfterTabReturn\(\)/);
 assert.match(log,/router.replace\(lastRoute\)/);
 assert.doesNotMatch(shell,/NativeDetachedLogAction/);
 assert.match(shell,/<PersistentBottomNav\/>/);
 assert.doesNotMatch(shell,/NativeDetachedLogAction/);
 assert.match(shell,/const visible=Platform.OS!=='ios'&&nav.some/);
});
test('FixedModal/More circular actions are large, aligned, and have real native glass material',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const more=source('src/ui/MoreSheet.ios.tsx');
 const surface=source('src/ui/GlassSurface.tsx');
 assert.equal((modal.match(/<GlassControl/g)||[]).length,6);
 assert.doesNotMatch(modal,/<SystemGlassAction|<LiquidAccentAction/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} holdPreview=\{false\} style=\{\{width:headerActionSize,height:headerActionSize\}\}>/);
 assert.match(modal,/<GlassControl variant="solidAccent"/);
 assert.match(modal,/testID="fixed-modal-confirm"/);
 assert.match(modal,/disabled=\{confirmDisabled\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/<GlassControl label="Share Nutrient Totals"/);
 assert.match(modal,/<GlassControl label="Clear Notifications"/);
 assert.match(modal,/<View style=\{\{width:headerActionSize,height:headerActionSize\}\}\/>/);
 assert.match(more,/<GlassControl label="Close More" onPress=\{onClose\} style=\{\{width:44,height:44\}\}>/);
 assert.match(more,/<View style=\{\{width:44,height:44\}\}\/>/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/headerActionSize=44;/);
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
