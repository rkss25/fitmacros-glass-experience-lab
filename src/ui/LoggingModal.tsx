import React,{createContext,useCallback,useContext,useMemo,useRef,useState} from 'react';
import {FlatList,Keyboard,KeyboardAvoidingView,Platform,ScrollView,Text,View} from 'react-native';
import {Plus,Search} from 'lucide-react-native';
import {usePathname,useRouter} from 'expo-router';
import {useDemo} from '../data/demo';
import {useCatalog,referencedCatalogFoods,uniqueFoods} from '../data/catalogAccess';
import {savedEntryCatalogId} from '../domain/catalogReference';
import {collectionAsFood} from '../domain/personalLibrary';
import {dateKey,findByBarcode,makeEntry,makeNutrients} from '../domain/logic';
import {favoriteFoods,isActualLoggedEntry,recentLoggedFoods,reviewHasUnsavedChanges,
 type LogFoodResult} from '../domain/logFoodDiscovery';
import {buildSearchResults,createFoodSearchIndex,hydrateSearchWindow,SEARCH_PAGE_SIZE,SEARCH_TABS,
 searchTabCounts,type SearchResults,type SearchTab} from '../domain/searchResults.mjs';
import {dishPortion,parsePortion,portionWithEditedMass,defaultLogAmount,foodMeasureUnit,gramsToMeasured,measuredToGrams,numberText,newPortion,entryPortionDraft,portionSnapshot,type PortionDraft} from '../domain/servingAmount';
import type {Food,LogEntry,Meal} from '../domain/types';
import {libraryInterpret,suggestedFoods,type ResolvedFood} from '../domain/smartLog';
import {ConfirmationContent,type ConfirmationItem} from './FoodDetailsContent';
import {dishAsPortionedFood} from '../domain/dishRecipe';
import {applyLoggedPortion,loggedMeasureUnit,snapshotFood,reviewFood} from '../domain/confirmationDraft';
import {FoodResultContent} from './FoodResultContent';
import {ListContentRow,ListEmptyRow,ListGroup,ListGroupCell,ListSearchEmptyState} from './SharedList';
import {SegmentedTabs} from './SegmentedTabs';
import {colors,spacing,sectionStackGap,sectionHeading,fullWidthAccentTintActionStyle} from './tokens';
import {MatteAction} from './MatteAction';
import {FullscreenCamera} from './FullscreenCamera';
import {FixedModal,type NativeFixedScrollBody} from './ModalPresentation';
import {QuickSearch,type QuickSearchHandle} from './QuickSearch';
import {taskDockEmptySearchClearance,taskDockScrollClearance,taskDockSafeAreaCompensation} from './taskDockGeometry';
import {NativeActionMenu} from './NativeActionMenu';
import {chooseFoodPhotoFromLibrary} from './foodPhotoPicker';
import {createSubmissionGate} from './submissionGate';
import {useDiaryNavigation,useLastMainRoute} from './Shell';
import {completeDiarySave,restoreMainRoute} from './diaryNavigation';
import {useAppearance} from './appearance';
import {showToast} from './ToastMaster';
import {logFoodNoMatchFeedback,shouldShowLogFoodFeedback} from './logFoodFeedback';

type Source='suggestions'|'search'|'barcode'|'photo'|'review';
type Start={day?:string;meal?:Meal};
type LoggingContextType={open:(start?:Start)=>void;close:()=>void;isOpen:boolean};
const Context=createContext<LoggingContextType|null>(null);
const emptySearchResults:SearchResults={All:[],Recents:[],Favorites:[]};
const initialSearchLimits=():Record<SearchTab,number>=>({
 All:SEARCH_PAGE_SIZE,Recents:SEARCH_PAGE_SIZE,Favorites:SEARCH_PAGE_SIZE,
});
const searchEmptyCopy:Record<SearchTab,{title:string;description:string}>={
 All:{title:'No Results Found',description:'No foods match your search. Try another name or use Manual Entry.'},
 Recents:{title:'No Matching Recents',description:'No previously logged foods match. Try another name or browse All.'},
 Favorites:{title:'No Matching Favorites',description:'No favorites match. Try another name or browse All.'},
};
export function useLogging(){const ctx=useContext(Context);if(!ctx)throw Error('LoggingProvider missing');return ctx;}
const fallbackMeal=():Meal=>{const h=new Date().getHours();return h<11?'Breakfast':h<16?'Lunch':h<21?'Dinner':'Snack';};
/** A search suggestion is one shared menu-list row with a fixed glyph
 * and horizontally scrollable name. Press cancels when the name is dragged.
 */
function SearchSuggestionRow({name,onPress,index}:{
 name:string;onPress:()=>void;index:number;
}){
 return <ListContentRow index={index} label={'Search for '+name} onPress={onPress}>
  <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
   <View accessible={false} style={{width:30,height:36,alignItems:'center',justifyContent:'center'}}>
    <Search size={18} color={colors.accent}/>
   </View>
   <ScrollView horizontal directionalLockEnabled keyboardShouldPersistTaps="handled"
    showsHorizontalScrollIndicator={false} style={{flex:1,minWidth:0}}
    contentContainerStyle={{alignItems:'center',minHeight:36}}>
    <Text selectable={false} style={{fontSize:15,color:colors.ink}}>{name}</Text>
   </ScrollView>
  </View>
 </ListContentRow>;
}
/** A result uses the exact same grouped-list press, divider, inset and
 * shared food presentation as the other menu lists. No standalone cards.
 */
function LogFoodResultRow({item,onPress,index}:{
 item:LogFoodResult;onPress:()=>void;index:number;
}){
 const food=item.food;
 const mass=item.loggedEntry?.grams??measuredToGrams(defaultLogAmount(food),
  foodMeasureUnit(food),food.gramsPerMl);
 const nutrients=item.loggedEntry?.nutrients??(
  Number.isFinite(mass)?makeNutrients(food,mass):{});
 return <ListContentRow index={index} label={'Review '+food.name} onPress={onPress}>
  <FoodResultContent presentation="compact" food={food}
   loggedEntry={item.loggedEntry} nutrients={nutrients}/>
 </ListContentRow>;
}

export function LoggingProvider({children}:{children:React.ReactNode}){
 useAppearance(); // Theme changes refresh search, review and row token colors.
 const router=useRouter(),pathname=usePathname(),{state,updateEntries}=useDemo();
 const lastMainRoute=useLastMainRoute();
 const diary=useDiaryNavigation();
 const openedFromLogs=useRef(false);
 // One food-log commit per sheet opening; fast double taps cannot duplicate meals.
 const saveGate=useRef(createSubmissionGate());
 const saveStamps=useRef(new Map<string,{id:string;createdAt:number}>());
 const [savePending,setSavePending]=useState(false),[saveError,setSaveError]=useState('');
 const [composerPhase,setComposerPhase]=useState<'idle'|'open'|'closing'>('idle');
 const composerPhaseRef=useRef<'idle'|'open'|'closing'>('idle');
 const legacyPending=useRef(false);
 const pendingComposerRoute=useRef<{day:string;meal?:Meal}|null>(null);
 const composerMounted=composerPhase!=='idle';
 const open=composerPhase==='open';
 const [screen,setScreen]=useState<Source>('suggestions');
 const [day,setDay]=useState(dateKey()),[meal,setMeal]=useState<Meal>('Breakfast');
 const [query,setQuery]=useState('');
 const [searchDockClearance,setSearchDockClearance]=useState(taskDockScrollClearance);
 const quickSearch=useRef<QuickSearchHandle>(null);
 const cancelSearchSpeech=useCallback(()=>quickSearch.current?.cancelSpeech(),[]);
 const [searchTab,setSearchTab]=useState<SearchTab>('All');
 const [searchWindow,setSearchWindow]=useState(()=>({query:'',limits:initialSearchLimits()}));
 const searchList=useRef<FlatList<LogFoodResult&{identity:string}>>(null);
 const [reviewBaseline,setReviewBaseline]=useState<{day:string;meal:Meal;portions:string[]}>(()=>({day:dateKey(),meal:'Breakfast',portions:[]}));
 const [reviewOrigin,setReviewOrigin]=useState<'suggestions'|'search'>('suggestions');
 const reviewExit=useRef<{savedDay?:string;restoreDay:string;restoreMeal:Meal}|null>(null);
 const [items,setItems]=useState<(ResolvedFood&{reviewKey:string;original?:LogEntry;favoriteId?:string;dishEdited?:true})[]>([]),[portions,setPortions]=useState<PortionDraft[]>([]);
 const reviewEpoch=useRef(0);
 const finishComposerDismissal=useCallback(()=>{
  if(composerPhaseRef.current==='idle')return;
  const destination=pendingComposerRoute.current;pendingComposerRoute.current=null;
  composerPhaseRef.current='idle';setComposerPhase('idle');
  if(destination?.meal)router.push({pathname:'/manual',params:{day:destination.day,meal:destination.meal,returnToLogs:openedFromLogs.current?'1':'0'}});
  else if(destination)completeDiarySave(diary,router,destination.day,openedFromLogs.current);
 },[diary,router]);
 const [barcode,setBarcode]=useState(''),[message,setMessage]=useState('');
 const nativeIos=Platform.OS==='ios';
 // The same Log Food sheet remains mounted beneath camera.
 const [cameraPhase,setCameraPhase]=useState<'idle'|'waiting'|'presented'|'closing'>('idle');
 const cameraReturn=useRef<Source>('suggestions');
 const cameraOrigin=useRef<'suggestions'|'search'>('suggestions');
 const openCamera=()=>{cancelSearchSpeech();cameraOrigin.current=screen==='search'?'search':'suggestions';Keyboard.dismiss();if(nativeIos){setMessage('');setCameraPhase('presented');}setScreen('photo');};
 const openScanner=()=>{cancelSearchSpeech();cameraOrigin.current=screen==='search'?'search':'suggestions';Keyboard.dismiss();if(nativeIos){setMessage('');setCameraPhase('presented');}setScreen('barcode');};
 const choosePhoto=()=>{
  cancelSearchSpeech();Keyboard.dismiss();
  void chooseFoodPhotoFromLibrary().then(uri=>{
   if(uri)setMessage('Photo selected. AI image nutrition analysis is not connected; use Search or Manual Entry to log.');
  }).catch(()=>setMessage('Unable to open the photo library. Check device permissions.'));
 };
 const resetSearch=()=>{
  setScreen('suggestions');setQuery('');setSearchTab('All');setSearchWindow({query:'',limits:initialSearchLimits()});setMessage('');
  setSearchDockClearance(taskDockScrollClearance);
 };
 const closeCameraTo=(next:Source)=>{
  if(nativeIos){cameraReturn.current=next;setCameraPhase('closing');}
  else setScreen(next);
 };
 const cameraDidDismiss=()=>{
  if(nativeIos&&cameraPhase==='closing'){setCameraPhase('idle');setScreen(cameraReturn.current);}
 };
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
 const indexedSearch=useCallback((term:string,limit:number)=>catalog.search(term,{limit}),[catalog]);
 const suggestions=useMemo(()=>suggestedFoods(allFoods,
  state.entries.slice(-20).reverse().map(e=>savedEntryCatalogId(e,catalog.curated)),meal,catalog.curated?indexedSearch:undefined).slice(0,4),
  [allFoods,meal,state.entries,catalog,indexedSearch]);
 const searchIndex=useMemo(()=>catalog.searchIndex??createFoodSearchIndex(catalog.demoFoods()),[catalog]);
 const usage=useMemo(()=>{
  const counts=new Map<string,number>();
  for(const entry of state.entries){if(!isActualLoggedEntry(entry))continue;
   const id=savedEntryCatalogId(entry,catalog.curated);counts.set(id,Math.min(3,(counts.get(id)??0)+1));}
  return counts;
 },[state.entries,catalog.curated]);
 const searchSession=screen==='search'||(screen==='review'&&reviewOrigin==='search')||
  ((screen==='photo'||screen==='barcode')&&cameraOrigin.current==='search');
 const searchResults=useMemo(()=>searchSession?
  buildSearchResults(query,personalFoods,recentRows,allFavoriteRows,searchIndex,usage):emptySearchResults,
  [searchSession,query,personalFoods,recentRows,allFavoriteRows,searchIndex,usage]);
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
 // Centered tab empty content owns routine misses; keep actionable errors.
 const showLogFoodFeedback=shouldShowLogFoodFeedback(message,screen,selectedSearchEmpty);
 const closeComposer=useCallback(()=>{
  if(composerPhaseRef.current!=='open')return;
  // Native SwiftUI owns first-responder teardown during its dismissal.
  composerPhaseRef.current='closing';if(!nativeIos)Keyboard.dismiss();setComposerPhase('closing');
 },[nativeIos]);
 const hide=useCallback(()=>{
  if(composerPhaseRef.current!=='open'||saveGate.current.locked||reviewExit.current)return;
  cancelSearchSpeech();setMessage('');closeComposer();
 },[cancelSearchSpeech,closeComposer]);
 const reviewItems:ConfirmationItem[]=items.map((part,i)=>({
      key:part.reviewKey,food:part.food,original:part.dishEdited?undefined:part.original,
      portion:portions[i]??newPortion(defaultLogAmount(part.food)),reference:defaultLogAmount(part.food),
      onPortionChange:value=>setPortions(old=>old.map((item,j)=>j===i?value:item)),
      onDishChange:part.food.dish?dish=>{
       const food=dishAsPortionedFood(part.food,dish);
       setItems(old=>old.map(item=>item.reviewKey===part.reviewKey?{...item,food,dishEdited:true}:item));
       setPortions(old=>old.map((value,j)=>j===i?portionWithEditedMass(value,defaultLogAmount(food)):value));
      }:undefined,
      onRemove:()=>{setItems(old=>old.filter((_,j)=>j!==i));setPortions(old=>old.filter((_,j)=>j!==i));},
      favoriteId:part.favoriteId,
     }));
 const reviewInvalid=portions.length!==items.length||!items.length||portions.some((portion,i)=>!items[i]||!reviewFood(items[i]!.food,portion,defaultLogAmount(items[i]!.food),items[i]!.dishEdited?undefined:items[i]!.original).valid);
 const dirty=reviewHasUnsavedChanges(screen,meal,portions.flatMap(p=>[p.serving,p.weight]),reviewBaseline)||
  (screen==='review'&&(day!==reviewBaseline.day||items.some(part=>part.dishEdited)));
 const finishReviewDismissal=useCallback(()=>{
  const exit=reviewExit.current;
  if(!exit)return;
  reviewExit.current=null;
  setItems([]);setPortions([]);setMessage('');
  if(exit.savedDay){
   pendingComposerRoute.current={day:exit.savedDay};closeComposer();
   return;
  }
  setDay(exit.restoreDay);setMeal(exit.restoreMeal);
 },[closeComposer]);
 const closeReview=useCallback((savedDay?:string)=>{
  if(reviewExit.current)return;
  Keyboard.dismiss();reviewExit.current={savedDay,restoreDay:reviewBaseline.day,restoreMeal:reviewBaseline.meal};
  setScreen(reviewOrigin);
  if(!nativeIos)finishReviewDismissal();
 },[reviewOrigin,nativeIos,finishReviewDismissal,reviewBaseline.day,reviewBaseline.meal]);
 const resetDraft=useCallback((input:Start={})=>{
  saveGate.current=createSubmissionGate();
  setSavePending(false);setSaveError('');
  const draftDay=input.day??dateKey(),draftMeal=input.meal??fallbackMeal();
  setDay(draftDay);setMeal(draftMeal);
  setScreen('suggestions');setQuery('');setSearchDockClearance(taskDockScrollClearance);setSearchTab('All');setSearchWindow({query:'',limits:initialSearchLimits()});setItems([]);setPortions([]);
  setReviewBaseline({day:draftDay,meal:draftMeal,portions:[]});
  setReviewOrigin('suggestions');reviewExit.current=null;
  setMessage('');setBarcode('');setCameraPhase('idle');cameraOrigin.current='suggestions';
 },[]);
 const start=useCallback((input:Start={})=>{
  if(composerPhaseRef.current!=='idle')return;
  composerPhaseRef.current='open';
  openedFromLogs.current=pathname==='/today';
  resetDraft({...input,day:input.day??(openedFromLogs.current?diary.getSnapshot().selectedDay:undefined)});
  pendingComposerRoute.current=null;setComposerPhase('open');
 },[diary,pathname,resetDraft]);
 // Native Search activation trial and legacy links share this route recovery.
 // Restore the previous content route before opening; Add Food remains direct.
 React.useEffect(()=>{
  if(pathname==='/log'||pathname==='/log-entry'){
   if(!legacyPending.current){legacyPending.current=true;router.replace(restoreMainRoute(lastMainRoute,diary.getSnapshot()));}
   return;
  }
  if(legacyPending.current){legacyPending.current=false;start();}
 },[pathname,router,lastMainRoute,start,diary]);
 const setSearchQuery=useCallback((value:string)=>{
  setQuery(value);setSearchWindow({query:value,limits:initialSearchLimits()});
  searchList.current?.scrollToOffset({offset:0,animated:false});
  setScreen('search');setMessage('');
 },[]);
 const enterReview=(parts:ResolvedFood[],amounts:string[],from:'suggestions'|'search',
  activate=true,recall?:PortionDraft,original?:LogEntry,favoriteId?:string)=>{
  const next=amounts.map((amount,index)=>index===0&&recall?recall:parts[index]?.food.dish?dishPortion(parsePortion(amount)):newPortion(amount));
  setReviewBaseline({day,meal,portions:next.flatMap(p=>[p.serving,p.weight])});
  setReviewOrigin(from);reviewExit.current=null;saveGate.current=createSubmissionGate();saveStamps.current.clear();
  setSavePending(false);setSaveError('');
  const epoch=++reviewEpoch.current;
  setItems(parts.map((part,index)=>({...part,reviewKey:epoch+'-'+index,original:index===0?original:undefined,favoriteId:index===0?favoriteId:undefined})));setPortions(next);if(activate)setScreen('review');setMessage('');
 };
 const select=(food:Food,fromCamera=false,previous?:LogEntry)=>{
  const favoriteId=food.id;
  if(previous)food=snapshotFood(previous);
  const unit=previous?loggedMeasureUnit(previous):foodMeasureUnit(food);
  const amount=previous?gramsToMeasured(previous.grams,unit,food.gramsPerMl):
   defaultLogAmount(food);
  const mass=previous?.grams??measuredToGrams(amount,unit,food.gramsPerMl);
  if(!Number.isFinite(mass)||!Number.isFinite(amount)){
   setMessage('This food needs verified density before volume logging.');return;
  }
  cancelSearchSpeech();Keyboard.dismiss();
  const portions=[numberText(amount)];
  enterReview([{food,grams:mass,source:'library',phrase:food.name}],portions,
   fromCamera?cameraOrigin.current:screen==='search'||!!query.trim()?'search':'suggestions',!fromCamera,
   previous?entryPortionDraft(previous,unit,food.gramsPerMl):undefined,previous,favoriteId);
  // Keep the native camera mounted until its dismissal callback completes.
  if(fromCamera)closeCameraTo('review');
 };
 const interpret=()=>{
  if(!query.trim())return;
  const result=libraryInterpret(query,catalog.curated?personalFoods:allFoods,catalog.curated?indexedSearch:undefined);
  if(result.status==='matched'){
   enterReview(result.items,result.items.map(v=>numberText(gramsToMeasured(v.grams,
    foodMeasureUnit(v.food),v.food.gramsPerMl))),'search');
   setMessage('Matched using your food libraries. Review portions before saving.');
  }
  else if(result.status==='ambiguous'){setScreen('search');setMessage('Several foods may match. Choose the most accurate entry from the library.');}
  else{setScreen('search');setMessage(logFoodNoMatchFeedback.ask);}
 };
 const save=()=>{
  if(reviewInvalid||saveGate.current.locked)return;
  const amounts=portions.map((value,i)=>reviewFood(items[i]!.food,value,defaultLogAmount(items[i]!.food),items[i]!.dishEdited?undefined:items[i]!.original).grams);
  if(amounts.length!==items.length||amounts.some(v=>!Number.isFinite(v)||v<=0||v>5000)){
   setMessage('Enter a valid weight or volume (up to 5000 g equivalent).');return;
  }
  const gate=saveGate.current;
  setSavePending(true);setSaveError('');Keyboard.dismiss();
  void gate.run(async()=>{
   const now=Date.now();
   const changes=items.map((part,i)=>{
    let stamp=saveStamps.current.get(part.reviewKey);
    if(!stamp){stamp={id:'log-'+now+'-'+i+'-'+Math.random().toString(36).slice(2),createdAt:now+i};saveStamps.current.set(part.reviewKey,stamp);}
    const {id,createdAt}=stamp;
    if(part.original&&!part.dishEdited){
     const snapshot=applyLoggedPortion(part.original,portions[i]!);
     if(!snapshot)throw Error('Invalid portion');
     return {...snapshot,id,createdAt,meal,date:day};
    }
    return {...makeEntry(part.food,amounts[i]!,meal,day,id,createdAt),portion:portionSnapshot(portions[i]!)};
   });
   await updateEntries(changes);
   if(saveGate.current!==gate)return;
   showToast('success',changes.length===1?'Food logged':changes.length+' entries logged');
   cancelSearchSpeech();closeReview(day);
  }).catch(()=>{
   if(saveGate.current===gate)setSaveError('This entry was not saved on this device. Try again.');
  }).finally(()=>{
   if(saveGate.current===gate)setSavePending(false);
  });
 };
 const reviewVisible=open&&screen==='review'&&cameraPhase==='idle';
 const browseScreen=screen==='review'?reviewOrigin:screen;
 const pageTitle=browseScreen==='search'?'Search or Ask':'Log Food';
 const renderBody=(geometry:NativeFixedScrollBody)=> <>
   <KeyboardAvoidingView testID="logging-modal-body" style={{flex:1,
    paddingHorizontal:geometry.horizontalInset,gap:spacing.md}}
    enabled={!nativeIos}>
    {/*
      The native SwiftUI fixed sheet owns keyboard safe-area resizing.
      Disable RN KeyboardAvoidingView on iOS to avoid a competing
      screen-coordinate offset inside the nested RNHostView.
      The scroll view and dock share this one flexible sheet viewport.
      No opaque footer, second glass layer, or nested absolute wrapper.
    */}
    <View testID="logging-avoiding-viewport" style={{flex:1}}>
     {browseScreen==='suggestions'?
     <ScrollView contentInsetAdjustmentBehavior="never" onScroll={event=>geometry.onScroll(event.nativeEvent.contentOffset.y)} scrollEventThrottle={16} testID="log-food-page-one" style={{flex:1}} keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{gap:sectionStackGap,paddingTop:geometry.topInset,
       paddingBottom:taskDockScrollClearance+taskDockSafeAreaCompensation(geometry.safeAreaBottom)}}>
      <View style={{gap:spacing.xs}}>
       <View style={{minHeight:sectionHeading.minHeight,justifyContent:'center'}}>
        <Text style={{fontSize:sectionHeading.fontSize,fontWeight:sectionHeading.fontWeight,color:colors.ink}}>Favorites</Text>
       </View>
       <ListGroup>
        {favoriteRows.length?favoriteRows.map((item,index)=>
         <LogFoodResultRow key={item.food.id} index={index} item={item}
          onPress={()=>select(item.food,false,item.loggedEntry)}/>):
         <ListEmptyRow message="No favorites yet. Use More on a confirmation entry to add a favorite."/>}
       </ListGroup>
      </View>
      <View style={{gap:spacing.xs}}>
       <View style={{minHeight:sectionHeading.minHeight,justifyContent:'center'}}>
        <Text style={{fontSize:sectionHeading.fontSize,fontWeight:sectionHeading.fontWeight,color:colors.ink}}>Recents</Text>
       </View>
       <ListGroup>
        {recentRows.slice(0,4).length?recentRows.slice(0,4).map((item,index)=>
         <LogFoodResultRow key={item.food.id} index={index} item={item}
          onPress={()=>select(item.food,false,item.loggedEntry)}/>):
         <ListEmptyRow message="Recently logged foods will appear here."/>}
       </ListGroup>
      </View>
      <View style={{gap:spacing.xs}}>
       <View style={{minHeight:sectionHeading.minHeight,justifyContent:'center'}}>
        <Text style={{fontSize:sectionHeading.fontSize,fontWeight:sectionHeading.fontWeight,color:colors.ink}}>Search</Text>
       </View>
       <ListGroup>
        {suggestions.length?suggestions.map((food,index)=>
         <SearchSuggestionRow key={food.id} index={index} name={food.name}
          onPress={()=>{cancelSearchSpeech();setSearchQuery(food.name);}}/>):
         <ListEmptyRow message="Search suggestions will appear here."/>}
       </ListGroup>
      </View>
      <MatteAction kind="accentTint" feedback="darken" immediate label="Manual Entry"
       onPress={()=>{Keyboard.dismiss();cancelSearchSpeech();pendingComposerRoute.current={day,meal};closeComposer();}}
       style={{...fullWidthAccentTintActionStyle}}>
       <Plus size={18} color={colors.accent}/>
       <Text style={{fontSize:16,fontWeight:'600',color:colors.accent}}>Manual Entry</Text>
      </MatteAction>
     </ScrollView>:
     <View style={{flex:1,paddingTop:geometry.topInset}}>
      <SegmentedTabs items={SEARCH_TABS} counts={resultCounts}
       selectedIndex={SEARCH_TABS.indexOf(searchTab)} onSelect={selectSearchTab}
       testID="log-food-search-tabs"/>
      {selectedSearchEmpty?
       <ScrollView contentInsetAdjustmentBehavior="never" style={{flex:1}} keyboardShouldPersistTaps="handled"
        onScroll={event=>geometry.onScroll(event.nativeEvent.contentOffset.y)} scrollEventThrottle={16}
        testID="log-food-page-two" showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow:1,paddingBottom:taskDockEmptySearchClearance+taskDockSafeAreaCompensation(geometry.safeAreaBottom)}}>
        <ListSearchEmptyState title={searchEmptyCopy[searchTab].title}
         description={searchEmptyCopy[searchTab].description}/>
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
          onPress={()=>select(item.food,false,item.loggedEntry)}/>
        </ListGroupCell>}/>}
     </View>}
     {screen!=='review'&&showLogFoodFeedback?<Text accessibilityRole="alert" style={{fontSize:12,color:message.startsWith('Matched')?colors.accent:colors.danger,lineHeight:17}}>{message}</Text>:null}
     {(browseScreen==='suggestions'||browseScreen==='search')&&
       <QuickSearch ref={quickSearch} mode="search-and-ask" placement="overlay"
        value={query} onChangeText={setSearchQuery} sessionOpen={browseScreen==='search'}
        onActivate={()=>setScreen(current=>current==='suggestions'?'search':current)}
        onClose={resetSearch} enabled={open&&screen!=='review'&&cameraPhase==='idle'}
        rootBottomInset={geometry.safeAreaBottom} onContentClearanceChange={setSearchDockClearance}
        testID="food-quick-search-input" label="Search or Ask food" placeholder="Search or Ask"
        onAsk={interpret} onScan={openScanner}
        leadingAction={<NativeActionMenu items={[
         {id:'photo',title:'Take Photo',image:'camera',onPress:openCamera},
         {id:'library',title:'Choose From Photo Library',image:'photo.on.rectangle',onPress:choosePhoto}
        ]}>
         <View accessible accessibilityRole="button" accessibilityLabel="Photo and library options"
          style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
          <Plus size={25} strokeWidth={2.15} color={colors.ink}/>
         </View>
        </NativeActionMenu>}/>}
     </View>
   </KeyboardAvoidingView>
  </>;
 const overlays=<>
  <FixedModal visible={reviewVisible} title="Confirm Food" testID="confirm-food-fixed-modal"
   onClose={()=>{if(!saveGate.current.locked)closeReview();}} onDismissComplete={finishReviewDismissal}
   onConfirm={save} dirty={dirty?true:undefined} confirmDisabled={reviewInvalid||savePending}
   dismissDisabled={savePending} confirmLabel={savePending?'Saving food log':'Confirm food log'} dismissLabel="Cancel food log">
   <View style={{gap:sectionStackGap}} pointerEvents={savePending?'none':'auto'}>
    {saveError!==''&&<Text accessibilityRole="alert" style={{fontSize:14,color:colors.danger}}>{saveError}</Text>}
    <ConfirmationContent key={items[0]?.reviewKey.split('-')[0]??'empty'}
     context={{day,meal,onDayChange:setDay,onMealChange:setMeal}}
     items={reviewItems}/>
    {message!==''&&<Text accessibilityRole="alert" style={{fontSize:12,color:message.startsWith('Matched')?colors.accent:colors.danger}}>{message}</Text>}
   </View>
  </FixedModal>
  <FullscreenCamera visible={open&&(screen==='photo'||screen==='barcode')&&(!nativeIos||cameraPhase==='presented')}
   mode={screen==='barcode'?'barcode':'photo'}
   onClose={()=>closeCameraTo(cameraOrigin.current)}
   onDismiss={cameraDidDismiss}
   onModeChange={value=>{if(nativeIos)setMessage('');setScreen(value);}} onMessage={setMessage}
   feedback={nativeIos?message:''}
   barcode={barcode} onBarcodeChange={setBarcode}
   onBarcodeLookup={()=>{const found=catalog.barcode(barcode)??findByBarcode(userFoods,barcode);
    if(found)select(found,true);else setMessage('No verified barcode match in this demo.');}}
   onPhoto={()=>setMessage('Photo captured. AI image nutrition analysis is not connected; use Search or Manual to log this meal.')}
   onBarcode={code=>{setBarcode(code);const found=catalog.barcode(code)??findByBarcode(userFoods,code);
    if(found)select(found,true);else setMessage('Barcode '+code+' is not in the verified offline library.');}}/>
  </>;
 const loggingContext=useMemo(()=>({open:start,close:hide,isOpen:open}),[start,hide,open]);
 return <Context.Provider value={loggingContext}>{children}
  {composerMounted&&<FixedModal visible={open} title={pageTitle}
   testID="log-food-fixed-modal" onClose={hide} dismissLabel="Close Log Food"
   dismissDisabled={savePending||screen==='review'||cameraPhase!=='idle'}
   onDismissComplete={finishComposerDismissal}
   nativeScrollBody={geometry=><>{renderBody(geometry)}{overlays}</>}>
   {null}
  </FixedModal>}
 </Context.Provider>;
}
