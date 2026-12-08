import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path:string)=>readFileSync(path,'utf8');

test('both QuickSearch modes use one direct native glass interaction group and unchanged platform material',()=>{
 const log=read('src/ui/LoggingModal.tsx'),library=read('app/library/[category].tsx');
 const quick=read('src/ui/QuickSearch.tsx'),glass=read('src/ui/GlassSurface.tsx'),action=read('src/ui/SystemGlassAction.tsx');
 assert.match(glass,/import \{GlassContainer,GlassView,isGlassEffectAPIAvailable,isLiquidGlassAvailable\} from 'expo-glass-effect'/);
 assert.match(glass,/export function GlassInteractionGroup\(\{spacing:mergeDistance,children,\.\.\.props\}:/);
 assert.match(glass,/return canNativeGlass&&!reduced\?\s*<GlassContainer \{\.\.\.props\} spacing=\{mergeDistance\}>\{children\}<\/GlassContainer>:\s*<View \{\.\.\.props\}>\{children\}<\/View>/);
 assert.match(quick,/<GlassInteractionGroup spacing=\{searchGlassMergeDistance\} testID="quick-search-glass-group"/);
 assert.equal((quick.match(/<GlassInteractionGroup /g)||[]).length,1);
 assert.equal((quick.match(/<\/GlassInteractionGroup>/g)||[]).length,1);
 assert.match(quick,/<GlassSurface variant="floating" radius=\{controlSizes\.confirmation\/2\} interactive/);
 assert.equal((quick.match(/<SystemGlassAction size=\{controlSizes\.confirmation\}/g)||[]).length,2);
 assert.match(action,/return <GlassControl label=\{label\}/);
 assert.match(glass,/return <GlassView \{\.\.\.props\}/);
 assert.doesNotMatch(log+library,/<GlassInteractionGroup|<GlassSearchInput/);
 assert.match(log,/<QuickSearch ref=\{quickSearch\} mode="search-and-ask" placement="overlay"/);
 assert.match(library,/<QuickSearch ref=\{quickSearch\} mode="search" placement="inline"/);
});

test('shared glass group retains 48pt geometry, direct sibling spacing, and explicit actions',()=>{
 const quick=read('src/ui/QuickSearch.tsx'),dock=read('src/ui/BottomTaskDockTransition.tsx');
 assert.match(quick,/style=\{\{width:'100%',flexDirection:'row',alignItems:'flex-end',minHeight:controlSizes\.confirmation,gap:spacing\.sm\}\}/);
 assert.match(quick,/style=\{\{flex:1,minWidth:0,minHeight:pillMinHeight,borderRadius:controlSizes\.confirmation\/2/);
 assert.match(quick,/const pillMinHeight=Math.max\(controlSizes.confirmation/);
 assert.match(quick,/\{hasClose\?<SystemGlassAction size=\{controlSizes\.confirmation\} label="Close search"/);
 assert.match(quick,/mode==='search-and-ask'\?<SystemGlassAction size=\{controlSizes\.confirmation\} label="Scan barcode"/);
 assert.match(quick,/onPress=\{props.onAsk\}/);
 assert.match(quick,/onPress=\{startVoice\}/);
 assert.match(quick,/onPress=\{close\}/);
 assert.match(dock,/taskDockBottomClearance\(rootBottomInset,keyboardPresented,active\)/);
 assert.doesNotMatch(dock,/backgroundColor|borderColor|borderWidth|setTimeout|Animated\.|transform:/);
 assert.equal((quick.match(/<GlassSearchInput /g)||[]).length,1);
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

test('Search dock families use one reduced native merge distance and real Close during every active voice phase',()=>{
 const geometry=read('src/ui/taskDockGeometry.ts'),tokens=read('src/ui/tokens.ts'),quick=read('src/ui/QuickSearch.tsx');
 assert.match(geometry,/export const searchGlassMergeDistance=spacing\.xs/);
 assert.match(tokens,/export const spacing=\{hair:2,xs:4,sm:8,/);
 assert.match(quick,/minHeight:controlSizes\.confirmation,gap:spacing\.sm/);
 assert.match(quick,/\{hasClose\?<SystemGlassAction size=\{controlSizes\.confirmation\} label="Close search"/);
 assert.doesNotMatch(quick,/closeSlot|showClose|overflow:'hidden'|active&&\(voice.busy/);
 assert.equal((quick.match(/<Animated\.View/g)||[]).length,1,'Only live microphone waveform bars animate');
 assert.match(quick,/<GlassSearchInput ref=\{inputRef\}/);
 assert.match(quick,/height:inputHeight/);
 assert.match(quick,/paddingLeft:stacked\?quickSearchEditorMetrics\.expandedHorizontalInset:quickSearchLeadingActionWidth\+quickSearchComposerInset/);
 assert.match(quick,/paddingTop:stacked\?quickSearchEditorMetrics\.expandedTopInset:quickSearchEditorMetrics\.compactVerticalInset/);
 assert.match(quick,/paddingBottom:stacked\?quickSearchEditorMetrics\.expandedBottomInset:quickSearchEditorMetrics\.compactVerticalInset/);
});
