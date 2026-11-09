import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verifyUiParity} from '../scripts/verify-ui-parity-contract.mjs';

const file=path=>readFileSync(path,'utf8');
const withChange=(path,mutate)=>name=>name===path?mutate(file(name)):file(name);
const expectRejected=(title,path,from,to,reason)=>test(title,()=>{
 const original=file(path);
 assert.ok(original.includes(from),'mutation target must exist in live source: '+path);
 const altered=original.replace(from,to);
 assert.notEqual(altered,original);
 const issues=verifyUiParity(withChange(path,()=>altered));
 assert.ok(issues.some(issue=>issue.includes(reason)),issues.join('\n'));
});

test('current active UI parity contract passes without historical test fixtures',()=>{
 assert.deepEqual(verifyUiParity(),[]);
});
expectRejected('agents must continue routing to the shared UI contract','AGENTS.md',
 'docs/SHARED_UI_EXPERIENCE_CONTRACT.md','docs/OBSOLETE_UI.md',
 'AGENTS.md does not route agents');
expectRejected('approval-first user workflow is mandatory','AGENTS.md',
 'Normally discuss 1–3 UI issues','Unapproved UI edits are permitted',
 'AGENTS.md does not require explicit approval');
expectRejected('widget divider cannot be replaced with per-row rounded clipping',
 'src/ui/WidgetManager.tsx',
 "style={[style,{overflow:'hidden',backgroundColor:fixedModalCardFill,",
 "style={[style,{borderRadius:12,overflow:'hidden',backgroundColor:fixedModalCardFill,",
 'internal reorder row');
expectRejected('widget move highlight must retain its independent rounded feedback',
 'src/ui/WidgetManager.tsx','borderRadius:12,backgroundColor:fill',
 'borderRadius:0,backgroundColor:fill','moving-row feedback must');
expectRejected('native iOS navigation cannot be replaced with JS tabs',
 'app/(main)/_layout.ios.tsx',"from 'expo-router/native-tabs'",
 "from 'expo-router'",'genuine Expo Router NativeTabs');
expectRejected('native iOS cannot add a second UIKit accessory row',
 'app/(main)/_layout.ios.tsx','<NativeTabs.Trigger name="today">',
 '<NativeTabs.BottomAccessory><NativeTabs.Trigger name="today">',
 'the extra UIKit bottom accessory glass row');
expectRejected('native five-position bar must retain the Plus action route',
 'app/(main)/_layout.ios.tsx','<NativeTabs.Trigger name="log" accessibilityLabel="Log food"',
 '<NativeTabs.Trigger name="removed" accessibilityLabel="Log food"',
 'missing native tab log');
expectRejected('native tab optics cannot mount synthetic gesture animation',
 'app/(main)/_layout.ios.tsx','minimizeBehavior="never" hidden={taskPresented}',
 'minimizeBehavior="never" hidden={taskPresented} withSpring',
 'native tab optics must not be implemented');
expectRejected('metric native period selection remains system-owned',
 'app/metric.tsx','<NativePeriodTabs items={horizons}',
 '<NativeScrubTabs items={horizons}',
 'metric iOS selector must be system-owned');
expectRejected('fallback navigator must never render over system native tabs',
 'src/ui/Shell.tsx',"const visible=Platform.OS!=='ios'&&nav.some",
 'const visible=nav.some',
 'fallback bottom navigation must not render');
expectRejected('native compact meal rows must remain genuine Toggle controls',
 'src/ui/NativeValueMenu.ios.tsx','<Toggle key={option.value}',
 '<Button key={option.value}',
 'native Source Meals and Destination must retain');
expectRejected('native Toggle change must forward requested checked state',
 'src/ui/NativeValueMenu.ios.tsx',
 'onIsOnChange={nextSelected=>onSelect(option.value,nextSelected)}',
 'onIsOnChange={()=>onSelect(option.value,false)}',
 'native Toggle must forward its desired checked state');
expectRejected('native supported fallback keeps graphical system calendar',
 'src/ui/DateCalendar.ios.tsx',"datePickerStyle('graphical')",
 "datePickerStyle('wheel')",
 'native system graphical picker missing');
expectRejected('modal Check must keep its solid accent role',
 'src/ui/ModalPresentation.tsx','<GlassControl variant="solidAccent"',
 '<GlassControl variant="floating"',
 'blue Check must use native-tinted interactive glass');
expectRejected('fallback glass must preserve the shared command dwell',
 'src/ui/GlassSurface.tsx','minimumMs:glassActionFeedbackMs,nativeImmediate:canNativeGlass&&!reducedTransparency',
 'minimumMs:0,nativeImmediate:canNativeGlass&&!reducedTransparency',
 'standalone glass must retain observable press dwell');
expectRejected('browser share must keep synchronous user activation',
 'src/ui/Shell.tsx',"if(action==='share'){release();handle(action);return;}",
 "if(action==='share'){runAction(()=>handle(action));return;}",
 'share must preserve immediate browser user activation');
expectRejected('fallback header command must retain press dwell before a screen change',
 'src/ui/Shell.tsx','runAction(()=>{if(latestHeaderPath.current===pathname)handle(action);})',
 'handle(action)', 'fallback header actions must wait for visible glass feedback');
expectRejected('one fallback capsule must visibly scale regardless of action count',
 'src/ui/Shell.tsx','height:HEADER_ACTION_PILL_HEIGHT,transform:[{scale}]',
 'height:HEADER_ACTION_PILL_HEIGHT,transform:undefined',
 'fallback 1-4 action capsule must grow as a whole');
expectRejected('glow and halo must be on the whole capsule, not individual icons',
 'src/ui/Shell.tsx','interactive halo shine={shine} testID="header-capsule-surface"',
 'interactive halo testID="header-capsule-surface"',
 'the entire capsule must own the shared bloom and halo');
expectRejected('whole capsule must remain unclipped when growing',
 'src/ui/Shell.tsx',"overflow:'visible'}]}>","overflow:'hidden'}]}>",
 'the complete capsule must grow without being clipped');
expectRejected('44pt action hit targets must not scale with the material',
 'src/ui/Shell.tsx','testID="header-fallback-hit-targets" pointerEvents="box-none"',
 'testID="header-fallback-hit-targets" pointerEvents="none"',
 '44pt action hit targets must stay in a separate, stationary layer');
expectRejected('all glyphs must share the same material transform',
 'src/ui/Shell.tsx','buttons.map(renderHeaderGlyph)',
 'buttons.map(renderButton)',
 'all action icons must animate together with the glass capsule');
expectRejected('individual icon glows must not come back',
 'src/ui/Shell.tsx','buttons.map(renderHeaderGlyph)',
 'buttons.map(renderHeaderGlyph)}{/* header-action-shine- */',
 'individual header action glows and bounded inner scaling must not return');
expectRejected('fallback iOS must not reuse native menus inside imitation glass',
 'src/ui/Shell.tsx','const menuOpen=!showNativeActionGlass&&',
 "const menuOpen=Platform.OS!=='ios'&&",
 'the RN popup must be used by all fallback platforms');
expectRejected('rapid popup taps must toggle from current state',
 'src/ui/Shell.tsx','setMenuState(current=>({route:pathname,open:current.route===pathname?!current.open:true}))',
 'setMenuState({route:pathname,open:!menuOpen})',
 'rapid fallback taps must toggle from the latest menu state');
expectRejected('route changes must clear lingering glass presses',
 'src/ui/Shell.tsx','if(!showNativeActionGlass)cancelRef.current();',
 'if(showNativeActionGlass)cancelRef.current();',
 'route changes must restore pending header feedback');
expectRejected('fallback menu rows must retain canonical matte pressed behavior',
 'src/ui/Shell.tsx','menuItems.map((action,index)=><MatteAction grouped',
 'menuItems.map((action,index)=><Pressable',
 'fallback contextual menu rows must reuse');
expectRejected('fallback popup must retain canonical radius',
 'src/ui/Shell.tsx','<GlassSurface radius={radii.floating} variant="popup"',
 '<GlassSurface radius={18} variant="popup"',
 'fallback contextual menu must use the canonical popup radius');
expectRejected('native header must remain one shared real glassEffect capsule',
 'src/ui/NativeAdaptiveHeader.ios.tsx',
 "glassEffect({shape:'capsule',glass:{variant:'regular',interactive:true}})",
 "glassEffect({shape:'rectangle',glass:{variant:'regular',interactive:true}})",
 'iOS header must use one interactive Liquid Glass parent capsule');
expectRejected('old native pilot pages cannot reappear',
 'app/pages.tsx','<SettingsCard title="Explore fitmacros">',
 '<SettingsCard title="Explore fitmacros">native-tabs-pilot',
 'retired native experiments must not remain in Pages');
expectRejected('simulator PDF must use its shared print model',
 'src/ui/simulatorPdfExport.ts','const html=simulatorPrintHtml(report)',
 'const html=legacyPrintHtml(report)',
 'Simulator web and native must use one A4 report source');

expectRejected('calendar header height must be preserved during alignment',
 'src/ui/ModalPresentation.tsx','const calendarHeaderHeight=60;',
 'const calendarHeaderHeight=52;',
 'floating calendar height must remain unchanged');
expectRejected('native FixedModal must calculate its safe cover position',
 'src/ui/headerMaterialMath.ts','Math.max(safeTop+8,headerPillTop-1)',
 'Math.max(safeTop+8,headerPillTop+16)',
 'fixed sheet starts one point above header capsule');
expectRejected('fixed sheets must not return to hiding the persistent top navigation',
 'src/ui/Shell.tsx','pointerEvents="auto"',
 'pointerEvents={fixedModalHeaderHidden?\'none\':\'auto\'}',
 'persistent header must stay mounted and unhidden');
expectRejected('native non-modal glass wrappers cannot use Apple continuous curves',
 'src/ui/GlassSurface.tsx',
 "borderCurve:modalShell?'continuous' as const:'circular' as const",
 "borderCurve:'continuous' as const",
 'only native iOS modal shells may use continuous corners');
test('theme changes cannot silently replace the fitmacros blue accent',()=>{
 const path='src/ui/tokens.ts';
 const original=file(path);
 const changed=original.replaceAll("accent:'#007AFF'","accent:'#EC602C'");
 assert.notEqual(original,changed);
 const issues=verifyUiParity(withChange(path,()=>changed));
 assert.ok(issues.some(issue=>issue.includes('original light blue accent')),issues.join('\n'));
});

expectRejected('fallback header cannot retain actions from the previous page',
 'src/ui/Shell.tsx',
 'const buttons=allButtons.filter(button=>actions.includes(button.action));',
 'const buttons=allButtons.filter(button=>renderedActions.includes(button.action));',
 'fallback header must use current-route action list');
expectRejected('fixed sheet must use the measured header pill rather than assumed geometry only',
 'src/ui/ModalPresentation.tsx',
 "const modalTop=fixedModalTop(insets.top,Platform.OS==='ios',headerPill?.top);",
 "const modalTop=fixedModalTop(insets.top,Platform.OS==='ios');",
 'FixedModal must derive its start from measured header bounds');

expectRejected('FixedModal X/Check must remain outside the drag responder',
 'src/ui/ModalPresentation.tsx',
 '<View testID="fixed-modal-header" style={{',
 '<View testID="fixed-modal-header" {...pan.panHandlers} style={{',
 'FixedModal X and Check must not share a header-row drag responder');
expectRejected('FixedModal title must retain the drag-to-dismiss gesture',
 'src/ui/ModalPresentation.tsx',
 '<Animated.Text {...pan.panHandlers} accessibilityRole="header"',
 '<Animated.Text accessibilityRole="header"',
 'FixedModal center title alone must own drag dismissal');

expectRejected('FixedModal cancel must retain the 44pt GlassControl rather than stale native Host',
 'src/ui/ModalPresentation.tsx',
 '<GlassControl label={dismissLabel} onPress={dismiss} holdPreview={false}',
 '<SystemGlassAction label={dismissLabel} onPress={dismiss}',
 'FixedModal dismiss must keep the approved 44pt GlassControl');
expectRejected('food save must guard against rapid double submit',
 'app/food-log.tsx',
 'if(!selected||savePending.current)return;',
 'if(!selected)return;',
 'food editor must retain its pending-save tap deduplication');
expectRejected('food editor must wait for durable upsert acknowledgement',
 'app/food-log.tsx',
 'await updateEntry(entry);',
 'updateEntry(entry);',
 'food editor save must await the durable ID-preserving upsert');
expectRejected('edited food retains its original entry ID and timestamp',
 'app/food-log.tsx',
 'editing?.id??stamp.id,editing?.createdAt??stamp.createdAt',
 'stamp.id,stamp.createdAt',
 'food editor must keep original entry ID and timestamp on edit');

expectRejected('Android Voice must keep platform-native routing',
 'src/ui/LoggingModal.tsx',
 "nativeSpeechDevice=Platform.OS==='ios'||Platform.OS==='android'",
 "nativeSpeechDevice=Platform.OS==='ios'",
 'Voice Log must route Android to native speech recognition');
expectRejected('Android permission must not be skipped',
 'src/ui/NativeSpeech.android.ts',
 'ExpoSpeechRecognitionModule.requestPermissionsAsync()',
 'Promise.resolve({granted:true})',
 'Android speech must request microphone permission');
expectRejected('Android retry must respect recognizer end event',
 'src/ui/NativeSpeech.android.ts',
 'if(wasStopping&&queued.current)',
 'if(false&&queued.current)',
 'Android speech retry must wait for native session end');
expectRejected('Pages must keep its real Outlook destination',
 'app/pages.tsx',
 "route:'/outlook'",
 "route:'/simulator'",
 'Pages must include the Outlook tab destination');
expectRejected('Help must never regress to its original placeholder',
 'app/resources.tsx',
 'No external support account or service is connected.',
 'More resources are coming to the Lab. No external support account or service is connected.',
 'Help must not revert to an empty placeholder');

expectRejected('grouped ListRow must not regress to round item pills',
 'src/ui/SharedList.tsx','return <MatteAction grouped label={label}',
 'return <MatteAction label={label}',
 'grouped list rows must remain rectangular');
expectRejected('header pressed opacity cannot restart on same-width route changes',
 'src/ui/Shell.tsx','if(previousPillWidth.current===pillWidth)return;',
 'if(previousPillWidth.current===pillWidth){actionOpacity.setValue(.65);return;}',
 'header must not flash the glyphs when width is unchanged');
