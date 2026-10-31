import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=(path:string)=>readFileSync(path,'utf8');

test('green FixedModal Check uses authentic native tint material in one measured RN geometry',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const glass=src('src/ui/GlassSurface.tsx');
 assert.match(modal,/<GlassControl variant="solidAccent"/);
 assert.match(modal,/testID="fixed-modal-confirm" label=\{confirmLabel\} onPress=\{onConfirm\}/);
 assert.match(modal,/disabled=\{confirmDisabled\} style=\{\{width:headerActionSize,height:headerActionSize\}\}/);
 assert.match(modal,/headerActionSize=Platform.OS==='ios'\?52:44/);
 assert.match(glass,/<GlassView/);
 assert.match(glass,/isInteractive=\{interactive\}/);
 assert.match(glass,/tintColor=\{variant==='solidAccent'\|\|variant==='accent'\?tone\.tint:undefined\}/);
 assert.doesNotMatch(modal,/<NativeLiquidButton|<SystemGlassAction|<Host/);
});
test('X/Check share 52pt iOS alignment, other platforms remain 44pt',()=>{
 const modal=src('src/ui/ModalPresentation.tsx');
 const fallback=src('src/ui/LiquidAccentAction.tsx');
 assert.match(modal,/headerActionSize=Platform.OS==='ios'\?52:44/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} style=\{\{width:headerActionSize,height:headerActionSize\}\}>/);
 assert.match(modal,/<View style=\{\{width:headerActionSize,height:headerActionSize\}\}\/>/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.match(fallback,/variant="solidAccent"/);
 assert.match(fallback,/style=\{\{width:size,height:size,borderRadius:size\/2\}\}/);
});
test('native More sheet properly bridges its single RN root, guards completion and retains all destinations',()=>{
 const more=src('src/ui/MoreSheet.ios.tsx');
 const rows=src('src/ui/MoreSheetContent.tsx');
 assert.match(more,/import \{BottomSheet,Host,RNHostView\} from '@expo\/ui'/);
 assert.match(more,/<RNHostView>[\s\S]*?<MoreSheetContent onNavigate=\{onNavigate\}\/\>[\s\S]*?<\/RNHostView>/);
 assert.match(more,/if\(dismissed\.current\)return/);
 assert.match(more,/dismissed\.current=true/);
 assert.match(more,/onDismiss=\{finish\}/);
 assert.match(more,/onDismissComplete\?\.\(\)/);
 assert.match(more,/<GlassControl label="Close More" onPress=\{onClose\} style=\{\{width:52,height:52\}\}>/);
 for(const route of ['/profile','/goals','/appearance','/pages','/resources','/about','/settings'])
  assert.ok(rows.includes("route:'"+route+"'"),route+' not retained');
});
