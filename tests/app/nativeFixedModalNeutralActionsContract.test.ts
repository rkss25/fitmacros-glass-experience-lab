import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('native iOS FixedModal X, Share and Erase share the full native glass-button owner with Check',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const owner=source('src/ui/SystemGlassAction.tsx');
 const native=source('src/ui/NativeLiquidButton.ios.tsx');
 const check=source('src/ui/LiquidAccentAction.ios.tsx');
 assert.equal((modal.match(/<SystemGlassAction/g)||[]).length,3);
 assert.match(modal,/<SystemGlassAction label=\{dismissLabel\} onPress=\{dismiss\} size=\{44\}>/);
 assert.match(modal,/<SystemGlassAction label="Share Nutrient Totals" onPress=\{onShare\}/);
 assert.match(modal,/<SystemGlassAction label="Clear Notifications" onPress=\{onErase\} disabled=\{eraseDisabled\} size=\{44\}>/);
 assert.match(check,/<SystemGlassAction label=\{label\} onPress=\{onPress\} accent/);
 assert.match(owner,/if\(nativeSystemGlass\)return <NativeLiquidButton/);
 assert.match(native,/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(native,/tint\(colors.accent\)/);
 assert.doesNotMatch(modal,/<GlassControl|<NativeLiquidButton|<Host/);
});
test('non-iOS glass fallback and protected FixedModal behavior remain unchanged',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const owner=source('src/ui/SystemGlassAction.tsx');
 const fallback=source('src/ui/LiquidAccentAction.tsx');
 const day=source('src/ui/DayCarousel.tsx');
 const root=source('app/_layout.tsx');
 const tabs=source('app/(main)/_layout.ios.tsx');
 assert.match(owner,/return <GlassControl label=\{label\} onPress=\{onPress\} disabled=\{disabled\} testID=\{testID\}/);
 assert.match(owner,/variant=\{accent\?'solidAccent':'floating'\} style=\{\{width:size,height:size,borderRadius:size\/2\}\}/);
 assert.match(fallback,/variant="solidAccent"/);
 assert.match(modal,/const dismiss=useCallback\(\(\)=>\{if\(dirty\)\{setDiscard\(true\);\}else onClose\(\);\}/);
 assert.match(modal,/onDismiss=\{Platform.OS==='ios'\?reportDismiss:undefined\}/);
 assert.match(modal,/scrollContent\?<ScrollView/);
 assert.match(modal,/\{floatingOverlay\}/);
 assert.match(day,/<GlassSurface testID="date-selection-fill" variant="solidAccent"/);
 assert.match(root,/<Stack screenOptions=\{\{headerShown:false/);
 assert.match(tabs,/<NativeTabs.Trigger name="log-food-action" prominent disabled/);
 assert.equal((tabs.match(/<NativeTabs.Trigger name=/g)||[]).length,5);
});
