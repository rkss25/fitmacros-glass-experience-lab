import React,{useCallback,useMemo,useRef,useState} from 'react';
import {FlatList,ScrollView,View} from 'react-native';
import {useDemo} from '../data/demo';
import {useCatalog,referencedCatalogFoods,uniqueFoods} from '../data/catalogAccess';
import {savedEntryCatalogId} from '../domain/catalogReference';
import {collectionAsFood} from '../domain/personalLibrary';
import {makeNutrients} from '../domain/logic';
import {favoriteFoods,isActualLoggedEntry,recentLoggedFoods,type LogFoodResult} from '../domain/logFoodDiscovery';
import {buildSearchResults,createFoodSearchIndex,hydrateSearchWindow,SEARCH_PAGE_SIZE,SEARCH_TABS,searchTabCounts,type SearchContext,type SearchResults,type SearchTab} from '../domain/searchResults.mjs';
import {defaultLogAmount,foodMeasureUnit,measuredToGrams} from '../domain/servingAmount';
import type {Food} from '../domain/types';
import {FoodResultContent} from './FoodResultContent';
import {ListContentRow,ListGroupCell,ListSearchEmptyState} from './SharedList';
import {SegmentedTabs} from './SegmentedTabs';
import {taskDockEmptySearchClearance,taskDockSafeAreaCompensation} from './taskDockGeometry';
import type {NativeFixedScrollBody} from './ModalPresentation';

const emptySearchResults:SearchResults={All:[],Recents:[],Favorites:[]};
const initialSearchLimits=():Record<SearchTab,number>=>({
 All:SEARCH_PAGE_SIZE,Recents:SEARCH_PAGE_SIZE,Favorites:SEARCH_PAGE_SIZE,
});
const searchEmptyCopy:Record<SearchTab,{title:string;description:string}>={
 All:{title:'No Results Found',description:'No foods match your search. Try another name or use Manual Entry.'},
 Recents:{title:'No Matching Recents',description:'No previously logged foods match. Try another name or browse All.'},
 Favorites:{title:'No Matching Favorites',description:'No favorites match. Try another name or browse All.'},
};
/** A result uses the exact same grouped-list press, divider, inset and
 * shared food presentation as the other menu lists. No standalone cards.
 */
export function LogFoodResultRow({item,onPress,index,actionLabel='Review'}:{
 item:LogFoodResult;onPress:()=>void;index:number;actionLabel?:string;
}){
 const food=item.food;
 const mass=item.loggedEntry?.grams??measuredToGrams(defaultLogAmount(food),
  foodMeasureUnit(food),food.gramsPerMl);
 const nutrients=item.loggedEntry?.nutrients??(
  Number.isFinite(mass)?makeNutrients(food,mass):{});
 return <ListContentRow index={index} label={actionLabel+' '+food.name} onPress={onPress}>
  <FoodResultContent presentation="compact" food={food}
   loggedEntry={item.loggedEntry} nutrients={nutrients}/>
 </ListContentRow>;
}


/** One source inventory for normal and ingredient discovery; no second catalog query engine. */
export function useFoodSearchSources(){
 const {state}=useDemo();
 const catalog=useCatalog();
 // Keep Personal Food, Recipe and Meal identities distinct at the source.
 const userFoods=useMemo(()=>state.userFoods??[],[state.userFoods]);
 const referenceFoods=useMemo(()=>catalog.curated?referencedCatalogFoods(catalog,state.userCollections??[]):catalog.demoFoods(),[catalog,state.userCollections]);
 const publishedRecipes=useMemo(()=>referenceFoods.filter(f=>('catalogKind' in f)&&f.catalogKind==='recipe'),[referenceFoods]);
 const collectionFoods=useMemo(()=>(state.userCollections??[]).map(collection=>({
  kind:collection.kind,
  food:collectionAsFood(collection,[...userFoods,...referenceFoods],state.userCollections??[],publishedRecipes)
 })).filter((row):row is {kind:'recipe'|'meal';food:Food}=>row.food!==null),
 [userFoods,state.userCollections,referenceFoods,publishedRecipes]);
 const recipeFoods=useMemo(()=>collectionFoods.filter(row=>row.kind==='recipe').map(row=>row.food),[collectionFoods]);
 const mealFoods=useMemo(()=>collectionFoods.filter(row=>row.kind==='meal').map(row=>row.food),[collectionFoods]);
 const personalFoods=useMemo(()=>[...userFoods,...recipeFoods,...mealFoods],[userFoods,recipeFoods,mealFoods]);
 const savedFoods=useMemo(()=>{
  if(!catalog.curated)return catalog.demoFoods();
  const ids=new Set([...(state.favoriteFoodIds??[]),...state.entries.filter(e=>!e.id.startsWith('demo-history-')&&!e.id.startsWith('seed-')).map(e=>savedEntryCatalogId(e,true))]);
  return [...ids].flatMap(id=>{const f=catalog.detail(id);return f?[f]:[]});
 },[catalog,state.favoriteFoodIds,state.entries]);
 const allFoods=useMemo(()=>uniqueFoods([...personalFoods,...savedFoods]),[personalFoods,savedFoods]);
 const recentRows=useMemo(()=>recentLoggedFoods(state.entries,allFoods,catalog.curated),[state.entries,allFoods,catalog]);
 const allFavoriteRows=useMemo(()=>favoriteFoods(state.favoriteFoodIds??[],allFoods,state.entries,catalog.curated),[state.favoriteFoodIds,allFoods,state.entries,catalog.curated]);
 const favoriteRows=useMemo(()=>allFavoriteRows.slice(0,4),[allFavoriteRows]);
 const searchIndex=useMemo(()=>catalog.searchIndex??createFoodSearchIndex(catalog.demoFoods()),[catalog]);
 const usage=useMemo(()=>{
  const counts=new Map<string,number>();
  for(const entry of state.entries){if(!isActualLoggedEntry(entry))continue;
   const id=savedEntryCatalogId(entry,catalog.curated);counts.set(id,Math.min(3,(counts.get(id)??0)+1));}
  return counts;
 },[state.entries,catalog.curated]);

 return {catalog,userFoods,personalFoods,allFoods,recentRows,allFavoriteRows,favoriteRows,searchIndex,usage};
}
export function useFoodSearchResults({query,active,sources,context='food'}:{
 query:string;active:boolean;sources:ReturnType<typeof useFoodSearchSources>;context?:SearchContext;
}){
 const {personalFoods,recentRows,allFavoriteRows,searchIndex,usage}=sources;
 const searchSession=active;
 const [searchTab,setSearchTab]=useState<SearchTab>('All');
 const [searchWindow,setSearchWindow]=useState(()=>({query:'',limits:initialSearchLimits()}));
 const searchList=useRef<FlatList<LogFoodResult&{identity:string}>>(null);
 const searchResults=useMemo(()=>searchSession?
  buildSearchResults(query,personalFoods,recentRows,allFavoriteRows,searchIndex,usage,context):emptySearchResults,
  [searchSession,query,personalFoods,recentRows,allFavoriteRows,searchIndex,usage,context]);
 const resultCounts=useMemo(()=>searchTabCounts(searchResults),[searchResults]);
 const selectedSearchRows=searchResults[searchTab];
 const selectedSearchEmpty=selectedSearchRows.length===0;
 const hydratedSearch=useMemo(()=>new Map<string,Food>(),[searchResults]);
 const visibleLimit=searchWindow.query===query?searchWindow.limits[searchTab]:SEARCH_PAGE_SIZE;
 const visibleSearchRows=useMemo(()=>hydrateSearchWindow(searchIndex,selectedSearchRows,
  visibleLimit,hydratedSearch),[searchIndex,selectedSearchRows,visibleLimit,hydratedSearch]);
 const loadMoreSearch=useCallback(()=>{
  setSearchWindow(current=>{
   if(current.query!==query)return current;
   const next=Math.min(selectedSearchRows.length,current.limits[searchTab]+SEARCH_PAGE_SIZE);
   return next<=current.limits[searchTab]?current:{...current,limits:{...current.limits,[searchTab]:next}};
  });
 },[query,searchTab,selectedSearchRows.length]);
 const selectSearchTab=useCallback((index:number)=>{
  const next=SEARCH_TABS[index];if(!next||next===searchTab)return;
  searchList.current?.scrollToOffset({offset:0,animated:false});setSearchTab(next);
 },[searchTab]);

 const resetResults=useCallback(()=>{setSearchTab('All');setSearchWindow({query:'',limits:initialSearchLimits()});},[]);
 const updateResultQuery=useCallback((value:string)=>{setSearchWindow({query:value,limits:initialSearchLimits()});searchList.current?.scrollToOffset({offset:0,animated:false});},[]);
 return {searchTab,resultCounts,selectedSearchRows,selectedSearchEmpty,visibleSearchRows,searchList,loadMoreSearch,selectSearchTab,resetResults,updateResultQuery};
}
export function FoodSearchResults({model,geometry,searchDockClearance,onSelect,context='food'}:{
 model:ReturnType<typeof useFoodSearchResults>;geometry:NativeFixedScrollBody;searchDockClearance:number;
 onSelect:(item:LogFoodResult)=>void;context?:SearchContext;
}){
 const {searchTab,resultCounts,selectedSearchRows,selectedSearchEmpty,visibleSearchRows,searchList,loadMoreSearch,selectSearchTab}=model;
 return      <View style={{flex:1,paddingTop:geometry.topInset}}>
      <SegmentedTabs items={SEARCH_TABS} counts={resultCounts}
       selectedIndex={SEARCH_TABS.indexOf(searchTab)} onSelect={selectSearchTab}
       testID="log-food-search-tabs"/>
      {selectedSearchEmpty?
       <ScrollView contentInsetAdjustmentBehavior="never" style={{flex:1}} keyboardShouldPersistTaps="handled"
        onScroll={event=>geometry.onScroll(event.nativeEvent.contentOffset.y)} scrollEventThrottle={16}
        testID="log-food-page-two" showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow:1,paddingBottom:taskDockEmptySearchClearance+taskDockSafeAreaCompensation(geometry.safeAreaBottom)}}>
        <ListSearchEmptyState title={searchEmptyCopy[searchTab].title}
         description={context==='ingredient'&&searchTab==='All'?'No eligible ingredients match your search. Try another name.':searchEmptyCopy[searchTab].description}/>
       </ScrollView>:
       <FlatList ref={searchList} data={visibleSearchRows}
        keyExtractor={item=>item.identity} initialNumToRender={10} maxToRenderPerBatch={10}
        windowSize={7} onEndReached={loadMoreSearch} onEndReachedThreshold={0.5}
        contentInsetAdjustmentBehavior="never" style={{flex:1}} keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none" showsVerticalScrollIndicator={false}
        onScroll={event=>geometry.onScroll(event.nativeEvent.contentOffset.y)} scrollEventThrottle={16}
        testID="log-food-page-two"
        contentContainerStyle={{paddingBottom:searchDockClearance+taskDockSafeAreaCompensation(geometry.safeAreaBottom)}}
        renderItem={({item,index})=><ListGroupCell first={index===0} last={index===selectedSearchRows.length-1}>
         <LogFoodResultRow index={index} item={item}
          actionLabel={context==='ingredient'?'Choose':'Review'} onPress={()=>onSelect(item)}/>
        </ListGroupCell>}/>}
     </View>;
}
