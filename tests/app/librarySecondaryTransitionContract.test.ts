import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=(path:string)=>readFileSync(path,'utf8');

test('Library category tiles navigate to actual pages rather than swapping content in place',()=>{
 const home=source('app/(main)/library.tsx');
 const detail=source('app/library/[category].tsx');
 const listing=source('src/ui/personalLibraryListing.ts');
 assert.match(home,/router\.push\(\{pathname:'\/library\/\[category\]'/);
 assert.doesNotMatch(home,/setCategory\(|!category\?<View|Back to Library/);
 assert.match(listing,/personalLibraryKinds=\['Foods','Recipes','Meals'\]/);
 assert.match(detail,/useLocalSearchParams/);
 assert.match(detail,/personalLibraryKindFromSlug\(slug\)/);
 assert.match(detail,/if\(!kind\)return <Redirect href="\/library"\/>/);
 assert.match(detail,/router\.canGoBack\(\)\)router\.back\(\);else router\.replace\('\/library'\)/);
});

test('all Library detail pages reuse the Profile secondary-page chrome without the global nav',()=>{
 const detail=source('app/library/[category].tsx');
 const page=source('src/ui/PageHeader.tsx');
 const shell=source('src/ui/Shell.tsx');
 assert.match(detail,/<Shell active="\/library" scrollContent=\{!native\} headerRowHeight=\{SECONDARY_SCREEN_HEADER_HEIGHT\} nativeDockOwnsBottomInset=\{native\} stickyHeader=\{progress=><PageHeader/);
 assert.match(detail,/title=\{presentation\.title\} onBack=\{back\} backPreviewLabel="Library"/);
 assert.match(detail,/actionGroup=\{\{sortOptions,onCreate:create\}\}/);
 assert.match(page,/<NativeAdaptiveHeader fixedHostWidth=\{false\}/);
 assert.match(page,/onAction=\{id=>\{if\(id==='plus'\)actionGroup.onCreate\(\);\}\}/);
 assert.match(page,/testID=\{action.testID\}/);
 assert.doesNotMatch(detail,/<ScreenHeader|contextAction=|<PersistentBottomNav/);
 assert.match(page,/justifyContent:'center',alignItems:'center'/);
 assert.doesNotMatch(shell,/function PersistentBottomNav\(\)/);
 assert.match(shell,/const actions=getHeader\(pathname\)\?\.actions\?\?routeActions\[pathname\]\?\?\[\]/);
 assert.match(source('src/ui/SettingsPage.tsx'),/stickyHeader=\{progress=><PageHeader/);
});

test('category and home share listing/editor ownership and preserve creation and edits',()=>{
 const home=source('app/(main)/library.tsx'),detail=source('app/library/[category].tsx');
 const items=source('src/ui/personalLibraryListing.ts'),host=source('src/ui/PersonalLibraryEditorHost.tsx');
 assert.match(home,/usePersonalLibraryItems\(\)/);
 assert.match(detail,/usePersonalLibraryItems\(\)/);
 assert.match(items,/return useMemo\(\(\)=>\[/);
 assert.match(items,/state\.userFoods\?\?emptyFoods/);
 assert.match(items,/state\.userCollections\?\?emptyCollections/);
 assert.match(home,/<PersonalLibraryEditorHost selection=\{editing\}/);
 assert.match(detail,/<PersonalLibraryEditorHost selection=\{editing\}/);
 assert.match(host,/useFixedModalRetention\(selection\)/);
 assert.match(host,/onSaveFood=\{saveUserFood\}/);
 assert.match(host,/onSaveCollection=\{saveUserCollection\}/);
 assert.match(host,/onDeleteFood=\{deleteUserFood\}/);
 assert.match(host,/onDeleteCollection=\{deleteUserCollection\}/);
 assert.match(detail,/title=\{normalized\?'No Matching '\+presentation\.title:'No '\+presentation\.title\}/);
 assert.match(detail,/style=\{\{width:'100%',paddingHorizontal:native\?spacing.screen:0\}\}/);
 assert.match(detail,/<SearchField presentation="glass" value=\{query\} onChangeText=\{setQuery\}/);
});

test('all secondary page routes consume the same transition preset, including Library',()=>{
 const layout=source('app/_layout.tsx'),motion=source('src/ui/interactionMotion.ts');
 assert.match(layout,/<Stack.Screen name="profile"\/>/);
 assert.match(layout,/<Stack.Screen name="library\/\[category\]"\/>/);
 assert.match(layout,/screenOptions=\{\{headerShown:false,\.\.\.transitions\.detailPage,/);
 assert.match(layout,/<Stack.Screen name="\(main\)" options=\{transitions\.tabRoot\}\/>/);
 assert.doesNotMatch(layout,/const detailTransition=|animationDuration:290/);
 assert.match(motion,/detailPage:Platform.OS==='ios'\?/);
 assert.match(motion,/animation:'simple_push' as const,animationDuration:290/);
 assert.match(motion,/animation:'slide_from_right' as const/);
 assert.doesNotMatch(layout,/animation:Platform.OS==='ios'\?'none':'fade'/);
 assert.match(motion,/tabRoot:\{animation:'none' as const\}/);
});

test('FloatingModal and FixedModal consume centrally owned role-specific timing',()=>{
 const modal=source('src/ui/ModalPresentation.tsx');
 const motion=source('src/ui/interactionMotion.ts');
 assert.match(modal,/floatingPreset=Platform.OS==='ios'\?transitions\.floating\.ios/);
 assert.match(modal,/transitions\.floating\.anchored:transitions\.floating\.centered/);
 assert.match(modal,/entrance\.setValue\(reduceMotion\?0:floatingPreset\.enterY\)/);
 assert.match(modal,/duration:reduceMotion\?0:floatingPreset\.enterMs/);
 assert.match(modal,/duration:floatingPreset\.exitMs/);
 assert.match(modal,/\.\.\.floatingPreset\.translateSpring/);
 assert.match(modal,/\.\.\.floatingPreset\.scaleSpring/);
 assert.match(modal,/duration:reduceMotion\?0:transitions\.fixed\.enterMs/);
 assert.match(modal,/duration:reduceMotion\?0:transitions\.fixed\.exitMs/);
 assert.match(motion,/fixed:\{enterMs:280,exitMs:230\}/);
 assert.match(motion,/ios:\{enterY:6,enterScale:1,enterMs:145,exitY:6,exitScale:1,exitMs:105/);
 assert.match(modal,/onDismiss=\{Platform.OS==='ios'\?reportDismiss:undefined\}/);
});

test('Library category search is a single bottom dock and empty content centers in the remaining section',()=>{
 const page=source('app/library/[category].tsx');
 const header=page.indexOf('<PageHeader'),body=page.indexOf('testID="library-category-content"'),dock=page.indexOf('testID="library-category-bottom-search"');
 assert.ok(header>=0&&body>=0&&body<dock);
 assert.equal((page.match(/<SearchField /g)||[]).length,1);
 assert.match(page,/headerRowHeight=\{SECONDARY_SCREEN_HEADER_HEIGHT\}/);
 assert.match(page,/<Host style=\{\{flex:1\}\} ignoreSafeArea="container" testID="library-native-keyboard-viewport">\s*<VStack spacing=\{spacing\.sm\} modifiers=\{\[padding\(\{bottom:dockClearance\}\)\]\}>/);
 assert.match(page,/<RNHostView>\{content\}<\/RNHostView>\s*<RNHostView matchContents=\{\{vertical:true\}\}>\{search\}<\/RNHostView>/);
 assert.doesNotMatch(page,/KeyboardAvoidingView|Keyboard\.addListener|Animated\./);
 assert.match(page,/testID="library-category-content" style=\{\{flex:1,minHeight:0,\s*justifyContent:categoryItems.length\?\x27flex-start\x27:\x27center\x27\}\}/);
 assert.match(page,/style=\{\{width:'100%',paddingHorizontal:native\?spacing.screen:0\}\}/);
 assert.match(page,/const dockClearance=Math\.max\(spacing\.sm,taskDockSafeAreaCompensation\(insets\.bottom\)\)/);
 assert.match(page,/nativeDockOwnsBottomInset=\{native\}/);
 assert.match(page,/placeholder=\{'Search '\+presentation\.title\}/);
 assert.match(page,/description=\{normalized\?'Try another search or clear the search field\.':presentation\.emptyDescription\}/);
 assert.doesNotMatch(page.slice(dock,page.indexOf('return <Shell',dock)),/backgroundColor|position:'absolute'|<GlassSurface/);
});

test('secondary header and Library content reserve share actual row height',()=>{
 const shell=source('src/ui/Shell.tsx'),header=source('src/ui/PageHeader.tsx'),geometry=source('src/ui/headerMaterialMath.ts');
 assert.match(geometry,/export const SECONDARY_SCREEN_HEADER_HEIGHT=62/);
 assert.match(header,/height:mainShellChrome\?MAIN_SCREEN_HEADER_HEIGHT:SECONDARY_SCREEN_HEADER_HEIGHT/);
 assert.match(shell,/headerRowHeight=MAIN_SCREEN_HEADER_HEIGHT/);
 assert.match(shell,/const headerBottom=Math.max\(insets.top,8\)\+headerRowHeight/);
});

test('one viewport centers the complete shared empty composition including Create',()=>{
 const page=source('app/library/[category].tsx'),shared=source('src/ui/SharedList.tsx');
 assert.match(page,/testID="library-category-content" style=\{\{flex:1,minHeight:0,\s*justifyContent:categoryItems.length\?'flex-start':'center'\}\}/);
 assert.match(page,/style=\{\{width:'100%',paddingHorizontal:native\?spacing.screen:0\}\}>\s*\{emptyState\}/);
 const empty=shared.slice(shared.indexOf('export function ListEmptyState('));
 assert.match(empty,/width:'100%',alignItems:'center',justifyContent:'center',paddingHorizontal:spacing\.lg,gap:spacing\.base/);
 assert.match(empty,/<MatteAction label=\{createLabel\}/);
 assert.doesNotMatch(empty,/marginTop|position:'absolute'|translateY/);
});
