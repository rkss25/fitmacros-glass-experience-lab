import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const src=(path:string)=>readFileSync(path,'utf8');

test('iOS accent Check delegates the complete button, tint and press to one system-native control',()=>{
 const ios=src('src/ui/LiquidAccentAction.ios.tsx');
 const owner=src('src/ui/SystemGlassAction.tsx');
 const native=src('src/ui/NativeLiquidButton.ios.tsx');
 assert.match(ios,/export function LiquidAccentAction\(/);
 assert.match(ios,/<SystemGlassAction label=\{label\} onPress=\{onPress\} accent/);
 assert.match(ios,/size=\{size\} disabled=\{disabled\} testID=\{testID\}/);
 assert.match(owner,/if\(nativeSystemGlass\)return <NativeLiquidButton/);
 assert.match(native,/buttonStyle\(accent\?'glassProminent':'glass'\)/);
 assert.match(native,/tint\(colors.accent\)/);
 assert.match(native,/disabled as nativeDisabled/);
 assert.doesNotMatch(ios,/GlassControl|GlassSurface|Animated|PanResponder|ReflectiveRim|backgroundColor/);
});

test('44pt FixedModal Check is native only on iOS; X alignment and all other platforms stay unchanged',()=>{
 const ios=src('src/ui/LiquidAccentAction.ios.tsx');
 const fallback=src('src/ui/LiquidAccentAction.tsx');
 const modal=src('src/ui/ModalPresentation.tsx');
 assert.match(ios,/size=62,disabled=false/);
 assert.match(fallback,/variant="solidAccent"/);
 assert.match(fallback,/style=\{\{width:size,height:size,borderRadius:size\/2\}\}/);
 assert.match(modal,/testID="fixed-modal-confirm" label=\{confirmLabel\} onPress=\{onConfirm\}/);
 assert.match(modal,/disabled=\{confirmDisabled\} size=\{44\}/);
 assert.match(modal,/<GlassControl label=\{dismissLabel\} onPress=\{dismiss\} style=\{\{width:44,height:44\}\}>/);
 assert.match(modal,/height:headerHeight,flexDirection:'row',alignItems:'center'/);
 assert.doesNotMatch(modal,/<Host|<NativeLiquidButton|BottomSheet/);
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
 for(const route of ['/profile','/goals','/appearance','/pages','/resources','/about','/settings'])
  assert.ok(rows.includes("route:'"+route+"'"),route+' not retained');
});
