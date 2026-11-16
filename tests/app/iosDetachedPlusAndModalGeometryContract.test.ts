import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('FixedModal actions and active Settings native list retain their canonical geometry',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const settings=source('app/settings-hub.tsx');
 const surface=source('src/ui/GlassSurface.tsx');
 assert.match(modal,/testID="fixed-modal-confirm"/);
 assert.doesNotMatch(modal,/<SystemGlassAction|<LiquidAccentAction/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} holdPreview=\{false\} style=\{\{width:headerActionSize,height:headerActionSize\}\}>/);
 assert.match(modal,/<GlassControl variant="solidAccent"/);
 assert.match(modal,/testID="fixed-modal-confirm"/);
 assert.match(modal,/disabled=\{saveDisabled\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/<GlassControl label="Share Nutrient Totals"/);
 assert.match(modal,/<GlassControl label="Clear Notifications"/);
 assert.match(modal,/<View style=\{\{width:headerActionSize,height:headerActionSize\}\}\/>/);
 assert.match(settings,/<NativeGroupedList sections=\{moreNavigationSections\.map/);
 assert.match(settings,/<MoreSheetContent onNavigate=\{navigate\}/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(modal,/headerActionSize=HEADER_ACTION_SIZE;/);
 assert.match(surface,/<GlassView/);
 assert.match(surface,/isInteractive=\{interactive\}/);
 assert.match(surface,/tintColor=\{nativeTint\}/);
});
test('iOS system sheet retains dirty discard, scroll and nested consumers',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 assert.match(modal,/if\(dirty\)\{setDiscard\(true\);return;\}/);
 assert.match(modal,/onDismiss=\{onNativeDismiss\}/);
 assert.match(modal,/interactiveDismissDisabled\(hasChanges\)/);
 assert.match(modal,/<RNHostView>/);
 assert.match(modal,/\{floatingOverlay\}/);
 assert.match(modal,/scrollContent\?<ScrollView/);
 assert.match(source('src/ui/MoreSheetContent.tsx'),/moreNavigationSections/);
});
