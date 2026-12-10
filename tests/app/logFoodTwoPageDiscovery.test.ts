import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import type {Food,LogEntry,Meal} from '../../src/domain/types';
import {makeNutrients} from '../../src/domain/logic';
import {collectionAsFood,type LibraryCollection} from '../../src/domain/personalLibrary';
import {gramsToMeasured,measuredToGrams} from '../../src/domain/servingAmount';
import {favoriteFoods,logFoodBackTarget,recentLoggedFoods,
 reviewHasUnsavedChanges} from '../../src/domain/logFoodDiscovery';
import {buildSearchResults,createFoodSearchIndex,searchTabCounts,SEARCH_TABS} from '../../src/domain/searchResults.mjs';

const food=(id:string,name:string,source='Personal food'):Food=>({
 id,name,subtitle:'',source,sourceUrl:'',barcode:null,
 per100:{calories:100,protein:10,carbohydrates:12,total_fat:2}
});
const entry=(item:Food,grams:number,createdAt:number):LogEntry=>({
 id:'entry-'+item.id+'-'+createdAt,foodId:item.id,foodName:item.name,
 date:'2026-11-18',meal:'Lunch',grams,createdAt,
 measureUnit:'g',nutrients:makeNutrients(item,grams)
});

test('Favorites are explicit persisted IDs, never invented recent favorites',()=>{
 const a=food('a','Apple'),b=food('b','Banana');
 assert.deepEqual(favoriteFoods([], [a,b]),[]);
 assert.deepEqual(favoriteFoods(['b','b','deleted','a'],[a,b]).map(row=>row.food.id),['b','a']);
});

test('Favorite identities work for foods, recipes, meals and actual orphaned historical snapshots',()=>{
 const a=food('food-a','Apple'),r=food('recipe-r','Recipe','Personal recipe'),m=food('meal-m','Meal','Personal meal');
 const old=food('historical','Old logged food','Original reference');
 const latest=entry(old,150,3),earlier=entry(old,100,1),demo={...entry(old,999,4),id:'demo-history-1-1'};
 const rows=favoriteFoods(['food-a','recipe-r','meal-m','historical','missing'],[a,r,m],[earlier,latest,demo]);
 assert.deepEqual(rows.map(row=>row.food.id),['food-a','recipe-r','meal-m','historical']);
 assert.equal(rows[3]?.loggedEntry,latest);
 assert.equal(rows[3]?.loggedEntry?.nutrients.calories,150);
 assert.equal(rows[3]?.food.source,'Logged food snapshot');
 assert.deepEqual(favoriteFoods(['historical'],[],[demo]),[]);
 assert.deepEqual(favoriteFoods([],[],[latest]),[]);
});

test('Recent selections are distinct, newest first and retain the logged portion snapshot',()=>{
 const a=food('a','Apple'),b=food('b','Banana');
 const logged=[entry(a,100,2),entry(b,90,3),entry(a,185,4),
  {...entry(a,500,400),id:'demo-history-1-1'},
  {...entry(b,300,600),id:'seed-egg'}];
 const rows=recentLoggedFoods(logged,[a,b]);
 assert.deepEqual(rows.map(row=>row.food.id),['a','b']);
 assert.equal(rows[0]?.loggedEntry?.grams,185);
 assert.equal(rows[0]?.loggedEntry?.nutrients.calories,185);
 assert.deepEqual(recentLoggedFoods(logged,[]),[],'Never construct missing foods from log snapshots');
 assert.deepEqual(recentLoggedFoods(logged.filter(row=>row.id.startsWith('demo-history-')||
  row.id.startsWith('seed-')),[a,b]),[],'Generated demo history cannot pose as Recents');
});

test('Page 2 unifies all identities and independently counts the three views',()=>{
 assert.deepEqual(SEARCH_TABS,['All','Recents','Favorites']);
 const refs=Array.from({length:13},(_,i)=>food('ref-'+i,'Chicken '+i,'USDA'));
 const own=Array.from({length:7},(_,i)=>food('my-'+i,'Chicken custom '+i));
 const recipe=Array.from({length:6},(_,i)=>food('recipe-'+i,'Chicken recipe '+i,'Personal recipe'));
 const meal=Array.from({length:6},(_,i)=>food('meal-'+i,'Chicken meal '+i,'Personal meal'));
 const personal=[...own,...recipe,...meal];
 const logs=recentLoggedFoods(own.map((v,i)=>entry(v,100+i,i+1)),own);
 const favorites=favoriteFoods([own[0]!.id,recipe[0]!.id,meal[0]!.id],personal);
 const index=createFoodSearchIndex(refs);
 const results=buildSearchResults('Chicken',personal,logs,favorites,index);
 assert.deepEqual(searchTabCounts(results),[32,7,3]);
 assert.equal(new Set(results.All.map(row=>row.identity)).size,32);
 assert.ok(results.All.some(row=>row.food?.source==='Personal recipe'));
 assert.ok(results.All.some(row=>row.food?.source==='Personal meal'));
 assert.equal(results.Recents[0]!.loggedEntry,logs[0]!.loggedEntry);
 assert.deepEqual(searchTabCounts(buildSearchResults('unmatched',personal,logs,favorites,index)),[0,0,0]);
});

test('Recipe and Meal results retain composition rather than fabricated flat nutrition',()=>{
 const apple=food('apple','Apple'),rice=food('rice','Rice');
 const recipe:LibraryCollection={id:'recipe-1',name:'Apple rice',kind:'recipe',
  ingredients:[{foodId:'apple',grams:50},{foodId:'rice',grams:50}],updatedAt:1};
 const meal:LibraryCollection={id:'meal-1',name:'Lunch combo',kind:'meal',
  ingredients:[{recipeId:'recipe-1',grams:100},{foodId:'apple',grams:100}],updatedAt:2};
 const one=collectionAsFood(recipe,[apple,rice],[recipe,meal]);
 const two=collectionAsFood(meal,[apple,rice],[recipe,meal]);
 if(!one||!two)throw new Error('Expected valid recipe and meal composition');
 assert.equal(one.source,'Personal recipe');
 assert.equal(two.source,'Personal meal');
 assert.equal(one.defaultLogAmount,100);
 assert.equal(two.defaultLogAmount,200);
 assert.equal(two.per100.calories,100);
});

test('mL servings retain real mass for nutrient calculations and display',()=>{
 const drink={...food('water','Water'),measureUnit:'mL' as const,gramsPerMl:1.05,defaultLogAmount:250};
 const mass=measuredToGrams(250,'mL',drink.gramsPerMl);
 assert.equal(mass,262.5);
 assert.equal(gramsToMeasured(mass,'mL',drink.gramsPerMl),250);
 assert.equal(makeNutrients(drink,mass).calories,262.5);
 assert.ok(Number.isNaN(measuredToGrams(250,'mL',undefined)),'Never fabricate volume density');
});

test('Search and viewing never open discard; only real review portion/category edits do',()=>{
 assert.equal(logFoodBackTarget('suggestions',false),'close');
 assert.equal(logFoodBackTarget('search',false),'pageOne');
 assert.equal(logFoodBackTarget('search',true),'pageOne','Query is never a draft');
 assert.equal(logFoodBackTarget('review',false),'leaveReview');
 assert.equal(logFoodBackTarget('review',true),'discardReview');
 const baseline:{meal:Meal;portions:string[]}={meal:'Lunch',portions:['100']};
 for(const screen of ['suggestions','search','barcode','photo'])
  assert.equal(reviewHasUnsavedChanges(screen,'Dinner',['500'],baseline),false,screen);
 assert.equal(reviewHasUnsavedChanges('review','Lunch',['100.0'],baseline),false);
 assert.equal(reviewHasUnsavedChanges('review','Lunch',['110'],baseline),true);
 assert.equal(reviewHasUnsavedChanges('review','Dinner',['100'],baseline),true);
 assert.equal(reviewHasUnsavedChanges('review','Lunch',[''],baseline),true);
});

test('One active Log Food renderer, one shared selector, one Search field and shared row',()=>{
 const src=(path:string)=>readFileSync(path,'utf8');
 const modal=src('src/ui/LoggingModal.tsx');
 const shared=src('src/ui/FoodSearchResults.tsx');
 const row=src('src/ui/FoodEntryContent.tsx');
 assert.match(modal,/testID="log-food-page-one"/);
 assert.match(shared,/testID="log-food-page-two"/);
 assert.match(shared,/<SegmentedTabs items=\{SEARCH_TABS\} counts=\{resultCounts\}/);
 assert.match(shared,/<FlatList ref=\{searchList\} data=\{visibleSearchRows\}/);
 assert.doesNotMatch(modal,/sections\.map\(section=>|expanded\[section\.key\]|Show More|Show Less|searchCatalogPages/);
 assert.match(modal,/screen==='review'/);
 assert.match(modal,/reviewHasUnsavedChanges\(/);
 assert.doesNotMatch(modal,/LibraryTab|setTab\(|results\.slice\(0,24\)/);
 assert.equal((modal.match(/testID="food-quick-search-input"/g)||[]).length,1);
 assert.match(row,/<MetricGlyph metric="weight" size=\{19\} badge\/>/);
 assert.match(row,/foodEntryLogRowLayout:ViewStyle/);
 assert.match(src('src/ui/MealSection.tsx'),/style=\{\{\.\.\.foodEntryLogRowLayout,gap:0,/);
 assert.match(modal,/<ListGroup>/);
 assert.equal((modal.match(/minHeight:sectionHeading\.minHeight,justifyContent:'center'/g)||[]).length,3);
 assert.match(src('src/ui/MealSection.tsx'),/minHeight:sectionHeading\.minHeight/);
 assert.match(src('src/ui/tokens.ts'),/export const sectionHeading=\{minHeight:44,fontSize:18/);
 assert.match(modal,/<ListContentRow index=\{index\}/);
 assert.match(modal,/<ListEmptyRow message=/);
 assert.match(src('src/ui/SharedList.tsx'),/export function ListContentRow/);
 assert.match(src('src/ui/SharedList.tsx'),/export function ListEmptyRow/);
 assert.doesNotMatch(modal,/kind="card" feedback="darken" immediate/);
 assert.match(modal,/<ScrollView horizontal directionalLockEnabled/);
 assert.match(shared,/label=\{actionLabel\+' '\+food\.name\}/);
 assert.match(modal,/suggestions\.map\(\(food,index\)=>/);
 assert.match(modal,/<ScrollView horizontal directionalLockEnabled/);
 assert.match(modal,/createSubmissionGate\(\)/);
 assert.match(modal,/completeDiarySave\(diary,router,destination\.day,openedFromLogs\.current\)/);
 assert.match(src('src/ui/MealSection.tsx'),/FoodEntryContent/);
 assert.match(src('src/ui/FoodResultContent.tsx'),/FoodEntryContent/);
 assert.match(src('src/ui/LogTaskSummary.tsx'),/ConfirmationContent/);
 assert.match(src('src/ui/FoodDetailsContent.tsx'),/FoodEntryContent/);
 assert.match(modal,/nativeScrollBody=\{geometry=>/);
});

test('Go to Date Today refreshes native displayed month as well as Logs selection',()=>{
 const src=(path:string)=>readFileSync(path,'utf8');
 const sheet=src('src/ui/GoToDateSheet.tsx');
 const calendar=src('src/ui/DateCalendar.ios.tsx');
 const contract=src('src/ui/DateCalendar.types.ts');
 const swift=src('modules/fitmacros-calendar/ios/FitmacrosCalendarModule.swift');
 assert.match(sheet,/const jumpToToday=\(\)=>\{/);
 assert.match(sheet,/setTodayFocus\(previous=>\(\{day,revision:previous\.revision\+1\}\)\)/);
 assert.match(sheet,/select\(day\)/);
 assert.match(sheet,/focusRequest=\{todayFocus\.revision\?/);
 assert.match(contract,/focusRequest\?:string/);
 assert.match(calendar,/focusRequest=\{focusRequest\}/);
 assert.match(swift,/Prop\("focusRequest"\)/);
 assert.match(swift,/\.onChange\(of: focusRequest\)/);
 assert.match(swift,/func setFocusRequest\(_ value: String\?\)/);
 assert.match(sheet,/<FloatingModal variant="calendar" scrollContent=\{false\}/);
});

test('Log Food uses the actual Logs section spacing and appearance-aware list material',()=>{
 const src=(path:string)=>readFileSync(path,'utf8');
 const diary=src('app/(main)/today.tsx');
 const quick=src('src/ui/LoggingModal.tsx');
 const shared=src('src/ui/SharedList.tsx');
 const appearance=src('src/ui/appearance.tsx');
 const tokens=src('src/ui/tokens.ts');
 assert.match(tokens,/export const sectionStackGap=14/);
 assert.match(diary,/gap:sectionStackGap,flex:wide\?1/);
 assert.match(quick,/contentContainerStyle=\{\{gap:sectionStackGap,paddingTop:geometry.topInset,\s*paddingBottom:taskDockScrollClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)\}\}/);
 assert.match(quick,/paddingBottom:taskDockEmptySearchClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(quick,/paddingBottom:searchDockClearance\+taskDockSafeAreaCompensation\(geometry.safeAreaBottom\)/);
 assert.match(shared,/const \{isDark\}=useAppearance\(\)/);
 assert.match(shared,/backgroundColor:modal\?fixedModalCardFillForAppearance\(isDark\):cardFillForAppearance\(isDark\)/);
 assert.match(shared,/paddingVertical:groupedMenuRow\.verticalInset/);
 assert.match(tokens,/export function cardFillForAppearance\(dark:boolean\)/);
 assert.match(appearance,/applyAppearancePalette\(value==='dark'\|\|\(value==='system'&&Appearance\.getColorScheme\(\)==='dark'\)\)/);
 assert.match(appearance,/useLayoutEffect\(\(\)=>\{\s*applyAppearancePalette\(isDark\)/);
 assert.doesNotMatch(shared,/backgroundColor:'#FFFFFF'/);
});
