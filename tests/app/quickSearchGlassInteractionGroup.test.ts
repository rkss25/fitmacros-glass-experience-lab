import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');

test('Quick Search groups its two unchanged native glass controls for optical merging',()=>{
 const log=read('src/ui/LoggingModal.tsx');
 const glass=read('src/ui/GlassSurface.tsx');
 const action=read('src/ui/SystemGlassAction.tsx');
 assert.match(glass,/import \{GlassContainer,GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable\} from 'expo-glass-effect'/);
 assert.match(glass,/export function GlassInteractionGroup\(\{spacing:mergeDistance,children,\.\.\.props\}:/);
 assert.match(glass,/return canNativeGlass&&!reduced\?\s*<GlassContainer \{\.\.\.props\} spacing=\{mergeDistance\}>\{children\}<\/GlassContainer>:\s*<View \{\.\.\.props\}>\{children\}<\/View>/);
 assert.match(log,/<GlassInteractionGroup spacing=\{searchGlassMergeDistance\} testID="quick-add-dock"/);
 assert.equal((log.match(/<GlassInteractionGroup /g)||[]).length,1);
 assert.equal((log.match(/<\/GlassInteractionGroup>/g)||[]).length,1);
 assert.match(log,/<GlassSurface variant="floating" radius=\{controlSizes\.confirmation\/2\} interactive/);
 assert.equal((log.match(/<SystemGlassAction size=\{controlSizes\.confirmation\}/g)||[]).length,2);
 assert.match(action,/return <GlassControl label=\{label\}/);
 assert.match(glass,/return <GlassView \{\.\.\.props\}/);
});

test('glass grouping does not change Quick Search sizing, spacing, button actions or keyboard owner',()=>{
 const log=read('src/ui/LoggingModal.tsx');
 const glass=read('src/ui/GlassSurface.tsx');
 const dock=read('src/ui/BottomTaskDockTransition.tsx');
 const region=log.slice(log.indexOf('<GlassInteractionGroup spacing={searchGlassMergeDistance}'),log.indexOf('</GlassInteractionGroup>')+'</GlassInteractionGroup>'.length);
 assert.match(region,/<GlassInteractionGroup spacing=\{searchGlassMergeDistance\} testID="quick-add-dock" style=\{\{flexDirection:'row',alignItems:'flex-end',\s*minHeight:controlSizes\.confirmation,gap:spacing\.sm\}\}>/);
 assert.match(region,/<GlassSurface variant="floating" radius=\{controlSizes\.confirmation\/2\} interactive/);
 assert.match(region,/style=\{\{flex:1,minHeight:controlSizes\.confirmation,/);
 assert.match(region,/height:composerStacked\?searchInputHeight:quickSearchInputMinHeight/);
 assert.match(region,/scrollEnabled=\{composerStacked&&searchInputScrollEnabled\}/);
 assert.match(region,/onPress=\{resetSearch\}/);
 assert.match(region,/onPress=\{openScanner\}/);
 assert.match(region,/onPress=\{openVoice\}/);
 assert.match(region,/onPress=\{interpret\}/);
 assert.match(region,/gap:spacing\.sm/);
 assert.match(log,/<BottomTaskDockTransition keyboardFocused=\{inputFocused\} active=\{inputFocused\|\|browseScreen==='search'\} rootBottomInset=\{geometry.safeAreaBottom\}>/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardFocused,active\)/);
 assert.doesNotMatch(region,/backgroundColor|borderColor|borderWidth|setTimeout|Animated\.|transform:/);
 assert.doesNotMatch(glass.slice(glass.indexOf('export function GlassInteractionGroup'),glass.indexOf('/** A content-only neutral selection')),/backgroundColor|shadowOpacity|borderWidth|transform:|setTimeout/);
 assert.equal((region.match(/testID="food-quick-search-input"/g)||[]).length,1);
});

test('native GlassContainer is reduced-transparency aware and has plain View fallback with identical props',()=>{
 const glass=read('src/ui/GlassSurface.tsx');
 const group=glass.slice(glass.indexOf('export function GlassInteractionGroup'),glass.indexOf('/** A content-only neutral selection'));
 assert.match(group,/const reduced=useReduceTransparency\(\)/);
 assert.match(group,/canNativeGlass&&!reduced/);
 assert.match(group,/<GlassContainer \{\.\.\.props\} spacing=\{mergeDistance\}>/);
 assert.match(group,/<View \{\.\.\.props\}>\{children\}<\/View>/);
 assert.doesNotMatch(group,/padding|margin|gap|height:|width:|borderRadius|opacity|zIndex/);
});

test('Search dock families use one reduced native merge distance without changing the physical gap',()=>{
 const geometry=read('src/ui/taskDockGeometry.ts'),tokens=read('src/ui/tokens.ts');
 const field=read('src/ui/SearchField.tsx');
 assert.match(geometry,/export const searchGlassMergeDistance=spacing\.xs/);
 assert.match(tokens,/export const spacing=\{hair:2,xs:4,sm:8,/);
 assert.match(field,/<GlassInteractionGroup spacing=\{searchGlassMergeDistance\} testID="library-search-glass-group"/);
 assert.match(field,/minHeight:controlSizes\.confirmation,gap:spacing\.sm/);
 assert.match(field,/\{active&&\(voice.busy\?<View pointerEvents="none" accessible=\{false\} accessibilityElementsHidden/);
 assert.match(field,/<SystemGlassAction size=\{controlSizes\.confirmation\} label="Close search"/);
 assert.match(field,/testID="library-search-pill"\s*style=\{\{flex:1,minWidth:0,height:controlSizes\.confirmation,/);
 assert.doesNotMatch(field,/closeSlot|showClose|overflow:'hidden'/);
 assert.equal((field.match(/<Animated\.View/g)||[]).length,1,'Only live microphone waveform bars may animate');
 assert.match(field,/<GlassSearchInput ref=\{inputRef\}/);
 assert.match(field,/height:quickSearchInputMinHeight,/);
 assert.match(field,/paddingLeft:quickSearchLeadingActionWidth\+quickSearchComposerInset/);
 assert.match(field,/paddingTop:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(field,/paddingBottom:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(field,/<GlassSurface variant="floating" radius=\{controlSizes\.confirmation\/2\} interactive/);
});
