import React,{createContext,useCallback,useContext,useMemo,useRef,useState} from 'react';
import {BackHandler,Keyboard,KeyboardAvoidingView,Platform,ScrollView,Text,TextInput,View} from 'react-native';
import {Mic,Plus,ScanBarcode,Search,Sparkles,Star,X} from 'lucide-react-native';
import {usePathname,useRouter} from 'expo-router';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useDemo} from '../data/demo';
import {useCatalog,referencedCatalogFoods,uniqueFoods,searchCatalogPages} from '../data/catalogAccess';
import {savedEntryCatalogId} from '../domain/catalogReference';
import {collectionAsFood} from '../domain/personalLibrary';
import {dateKey,findByBarcode,makeEntry,makeNutrients} from '../domain/logic';
import {favoriteFoods,hasLogFoodSearchResults,logFoodBackTarget,logFoodSearchSections,recentLoggedFoods,reviewHasUnsavedChanges,
 type LogFoodResult,type LogFoodSectionKey} from '../domain/logFoodDiscovery';
import {defaultLogAmount,foodMeasureUnit,gramsToMeasured,measuredToGrams,numberText,newPortion,entryPortionDraft,portionSnapshot,type PortionDraft} from '../domain/servingAmount';
import type {Food,LogEntry,Meal} from '../domain/types';
import {libraryInterpret,suggestedFoods,type ResolvedFood} from '../domain/smartLog';
import {ConfirmationContent} from './FoodDetailsContent';
import {applyLoggedPortion,loggedMeasureUnit,snapshotFood,reviewFood} from '../domain/confirmationDraft';
import {FoodResultContent} from './FoodResultContent';
import {ListContentRow,ListEmptyRow,ListGroup,ListSearchEmptyState} from './SharedList';
import {colors,spacing,sectionStackGap,sectionHeading,controlSizes,fullWidthAccentTintActionStyle} from './tokens';
import {MatteAction} from './MatteAction';
import {FullscreenCamera} from './FullscreenCamera';
import {VoiceRecorderModal} from './VoiceRecorderModal';
import {FixedModal} from './ModalPresentation';
import {SystemGlassAction} from './SystemGlassAction';
import {GlassInteractionGroup,GlassSurface} from './GlassSurface';
import {FlatIconAction} from './FlatIconAction';
import {BottomTaskDockTransition} from './BottomTaskDockTransition';
import {quickSearchCompactTextWidth,quickSearchComposerInset,quickSearchEditorMetrics,quickSearchExpandedTextWidth,quickSearchInputGeometry,quickSearchLeadingActionWidth,quickSearchNeedsExpandedComposer,quickSearchInputMinHeight,taskDockContentClearance,taskDockEmptySearchClearance,taskDockExtraSideInset,taskDockScrollClearance} from './taskDockGeometry';
import {NativeActionMenu} from './NativeActionMenu';
import {chooseFoodPhotoFromLibrary} from './foodPhotoPicker';
import {useNativeSpeech} from './NativeSpeech';
import {createSubmissionGate} from './submissionGate';
import {ShellContentScrollView,useLastMainRoute} from './Shell';
import {useAppearance} from './appearance';
import {logFoodNoMatchFeedback,shouldShowLogFoodFeedback} from './logFoodFeedback';

type SpeechRecognizer={
 lang:string;interimResults:boolean;continuous:boolean;
 onresult:((event:{results:ArrayLike<{0:{transcript:string}}>})=>void)|null;
 onerror:((event:{error:string})=>void)|null;
 onend:(()=>void)|null;start:()=>void;stop:()=>void;
};
type Source='suggestions'|'search'|'barcode'|'photo'|'review';
type Start={day?:string;meal?:Meal};
type LoggingContextType={open:(start?:Start)=>void;close:()=>void;requestClose:()=>void;isOpen:boolean;page:React.ReactNode;pageTitle:string};
const Context=createContext<LoggingContextType|null>(null);
export function useLogging(){const ctx=useContext(Context);if(!ctx)throw Error('LoggingProvider missing');return ctx;}
/** Full-screen route consumes the existing LoggingProvider, never a parallel logging state. */
export function LoggingPage(){
 const {page,requestClose}=useLogging();
 React.useEffect(()=>{
  if(Platform.OS!=='android')return;
  const subscription=BackHandler.addEventListener('hardwareBackPress',()=>{requestClose();return true;});
  return ()=>subscription.remove();
 },[requestClose]);
 return <>{page}</>;
}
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
 const insets=useSafeAreaInsets();
 const router=useRouter(),pathname=usePathname(),{state,updateEntries,toggleFavoriteFood}=useDemo();
 const lastMainRoute=useLastMainRoute();
 // One food-log commit per sheet opening; fast double taps cannot duplicate meals.
 const saveGate=useRef(createSubmissionGate());
 const [savePending,setSavePending]=useState(false),[saveError,setSaveError]=useState('');
 const [composerPhase,setComposerPhase]=useState<'idle'|'open'|'closing'>('idle');
 const pendingComposerRoute=useRef<{day:string;meal?:Meal}|null>(null);
 const composerMounted=composerPhase!=='idle';
 const open=pathname==='/log-entry'||composerPhase==='open'&&pathname!=='/log';
 const [screen,setScreen]=useState<Source>('suggestions');
 const [day,setDay]=useState(dateKey()),[meal,setMeal]=useState<Meal>('Breakfast');
 const [query,setQuery]=useState('');
 const [searchInputHeight,setSearchInputHeight]=useState(quickSearchInputMinHeight);
 const [searchInputScrollEnabled,setSearchInputScrollEnabled]=useState(false);
 const [composerWidth,setComposerWidth]=useState(0);
 const [trailingActionWidth,setTrailingActionWidth]=useState(44);
 const [compactTextWraps,setCompactTextWraps]=useState(false);
 const [expanded,setExpanded]=useState<Partial<Record<LogFoodSectionKey,boolean>>>({});
 const [reviewBaseline,setReviewBaseline]=useState<{day:string;meal:Meal;portions:string[]}>(()=>({day:dateKey(),meal:'Breakfast',portions:[]}));
 const [reviewOrigin,setReviewOrigin]=useState<'suggestions'|'search'>('suggestions');
 const reviewExit=useRef<{savedDay?:string;restoreDay:string;restoreMeal:Meal}|null>(null);
 const [items,setItems]=useState<(ResolvedFood&{reviewKey:string;original?:LogEntry;favoriteId?:string})[]>([]),[portions,setPortions]=useState<PortionDraft[]>([]);
 const reviewEpoch=useRef(0);
 const finishComposerDismissal=useCallback(()=>{
  const destination=pendingComposerRoute.current;pendingComposerRoute.current=null;
  setComposerPhase('idle');
  if(destination?.meal)router.push({pathname:'/manual',params:{day:destination.day,meal:destination.meal}});
  else if(destination)router.replace({pathname:'/today',params:{day:destination.day}});
 },[router]);
 const [barcode,setBarcode]=useState(''),[message,setMessage]=useState('');
 const [voiceText,setVoiceText]=useState(''),[listening,setListening]=useState(false);
 const [voiceOpen,setVoiceOpen]=useState(false),[inputFocused,setInputFocused]=useState(false);
 const [voicePhase,setVoicePhase]=useState<'idle'|'waiting'|'presented'|'closing'>('idle');
 const [recognizer,setRecognizer]=useState<{stop:()=>void}|null>(null);
 const {start:startNativeSpeech,stop:stopNativeSpeech}=useNativeSpeech(),nativeIos=Platform.OS==='ios';
 const nativeSpeechDevice=Platform.OS==='ios'||Platform.OS==='android';
 // The routed Log Food page remains mounted beneath the native immersive camera FixedModal.
 const [cameraPhase,setCameraPhase]=useState<'idle'|'waiting'|'presented'|'closing'>('idle');
 const cameraReturn=useRef<Source>('suggestions');
 const openCamera=()=>{Keyboard.dismiss();if(nativeIos){setMessage('');setCameraPhase('presented');}setScreen('photo');};
 const openScanner=()=>{Keyboard.dismiss();if(nativeIos){setMessage('');setCameraPhase('presented');}setScreen('barcode');};
 const choosePhoto=()=>{
  Keyboard.dismiss();
  void chooseFoodPhotoFromLibrary().then(uri=>{
   if(uri)setMessage('Photo selected. AI image nutrition analysis is not connected; use Search or Manual Entry to log.');
  }).catch(()=>setMessage('Unable to open the photo library. Check device permissions.'));
 };
 const resetSearch=()=>{
  Keyboard.dismiss();
  setInputFocused(false);setQuery('');setCompactTextWraps(false);setSearchInputHeight(quickSearchInputMinHeight);setSearchInputScrollEnabled(false);setScreen('suggestions');setMessage('');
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
 const favoriteRows=useMemo(()=>favoriteFoods(state.favoriteFoodIds??[],allFoods).slice(0,4),[state.favoriteFoodIds,allFoods]);
 const indexedSearch=useCallback((term:string,limit:number)=>catalog.search(term,{limit}),[catalog]);
 const suggestions=useMemo(()=>suggestedFoods(allFoods,
  state.entries.slice(-20).reverse().map(e=>savedEntryCatalogId(e,catalog.curated)),meal,catalog.curated?indexedSearch:undefined).slice(0,4),
  [allFoods,meal,state.entries,catalog,indexedSearch]);
 const sections=useMemo(()=>{
  const base=logFoodSearchSections(query,catalog.curated?[]:catalog.demoFoods(),userFoods,recipeFoods,mealFoods,recentRows);
  if(!catalog.curated||!query.trim())return base;
  return base.map(section=>{
   const kind=section.key==='topResults'?'food':section.key==='recipes'?'recipe':section.key==='meals'?'meal':null;
   if(!kind)return section;
   const limit=expanded[section.key]?500:section.initialCount+1;
   const indexed:LogFoodResult[]=searchCatalogPages(catalog,query,kind,limit).map(food=>({food}));
   const seen=new Set(section.items.map(i=>i.food.id));
   return {...section,items:[...section.items,...indexed.filter(i=>!seen.has(i.food.id))]};
  });
 },[query,userFoods,recipeFoods,mealFoods,recentRows,catalog,expanded]);
 const allSearchSectionsEmpty=!!query.trim()&&!hasLogFoodSearchResults(sections);
 // Centered no-results content owns routine search misses; keep actual errors.
 const showLogFoodFeedback=shouldShowLogFoodFeedback(message,screen,allSearchSectionsEmpty);
 const composerStacked=query.length>0&&compactTextWraps;
 const compactMeasureWidth=quickSearchCompactTextWidth(composerWidth,trailingActionWidth);
 const expandedMeasureWidth=quickSearchExpandedTextWidth(composerWidth);
 const closeVoice=useCallback(()=>{
  stopNativeSpeech();recognizer?.stop();setRecognizer(null);setListening(false);
  if(nativeIos&&voicePhase!=='idle')setVoicePhase('closing');
  setVoiceOpen(false);
 },[recognizer,stopNativeSpeech,nativeIos,voicePhase]);
 const hide=useCallback(()=>{
  closeVoice();setMessage('');
  if(composerMounted){Keyboard.dismiss();setComposerPhase('closing');}
  else if(pathname==='/log-entry'){
   if(router.canGoBack())router.back();else router.replace('/today');
  }
 },[closeVoice,pathname,router,composerMounted]);
 const dirty=reviewHasUnsavedChanges(screen,meal,portions.flatMap(p=>[p.serving,p.weight]),reviewBaseline)||
  (screen==='review'&&day!==reviewBaseline.day);
 const finishReviewDismissal=useCallback(()=>{
  const exit=reviewExit.current;
  if(!exit)return;
  reviewExit.current=null;
  setItems([]);setPortions([]);setMessage('');
  if(exit.savedDay){
   if(composerMounted){pendingComposerRoute.current={day:exit.savedDay};setComposerPhase('closing');}
   else router.replace({pathname:'/today',params:{day:exit.savedDay}});
   return;
  }
  setDay(exit.restoreDay);setMeal(exit.restoreMeal);
 },[router,composerMounted]);
 const closeReview=useCallback((savedDay?:string)=>{
  if(reviewExit.current)return;
  Keyboard.dismiss();reviewExit.current={savedDay,restoreDay:reviewBaseline.day,restoreMeal:reviewBaseline.meal};
  setScreen(reviewOrigin);
  if(!nativeIos)finishReviewDismissal();
 },[reviewOrigin,nativeIos,finishReviewDismissal,reviewBaseline.day,reviewBaseline.meal]);
 const requestClose=useCallback(()=>{
  // The presented FixedModal owns X, swipe and dirty discard, not the underlying route.
  if(screen==='review'||reviewExit.current)return;
  const action=logFoodBackTarget(screen,dirty);
  if(action==='pageOne'){
   Keyboard.dismiss();setInputFocused(false);setScreen('suggestions');setMessage('');
  }else hide();
 },[screen,dirty,hide]);
 const resetDraft=useCallback((input:Start={})=>{
  saveGate.current=createSubmissionGate();
  setSavePending(false);setSaveError('');
  const draftDay=input.day??dateKey(),draftMeal=input.meal??fallbackMeal();
  setDay(draftDay);setMeal(draftMeal);
  setScreen('suggestions');setQuery('');setCompactTextWraps(false);setSearchInputHeight(quickSearchInputMinHeight);setSearchInputScrollEnabled(false);setExpanded({});setItems([]);setPortions([]);
  setReviewBaseline({day:draftDay,meal:draftMeal,portions:[]});
  setReviewOrigin('suggestions');reviewExit.current=null;
  setMessage('');setBarcode('');setVoiceOpen(false);setInputFocused(false);setVoicePhase('idle');setCameraPhase('idle');
 },[]);
 const start=useCallback((input:Start={})=>{
  resetDraft(input);
  if(!composerMounted&&pathname!=='/log-entry')router.push('/log-entry');
 },[pathname,router,resetDraft,composerMounted]);
 // NativeTabs does not promise a cancellable selection event. The action
 // route has no composer/page UI. Restore the last content destination
 // before presenting the one existing native FixedModal.
 React.useLayoutEffect(()=>{
  if(pathname!=='/log')return;
  if(composerPhase==='idle'){
   resetDraft();pendingComposerRoute.current=null;setComposerPhase('open');
  }
  router.navigate(lastMainRoute);
 },[pathname,resetDraft,router,lastMainRoute,composerPhase]);
 const setSearchQuery=useCallback((value:string)=>{
  setQuery(value);if(!value.length){setCompactTextWraps(false);
   setSearchInputHeight(quickSearchInputMinHeight);setSearchInputScrollEnabled(false);}
  setScreen('search');setExpanded({});setMessage('');
 },[]);
 const enterReview=(parts:ResolvedFood[],amounts:string[],from:'suggestions'|'search',
  activate=true,recall?:PortionDraft,original?:LogEntry,favoriteId?:string)=>{
  const next=amounts.map((amount,index)=>index===0&&recall?recall:newPortion(amount));
  setReviewBaseline({day,meal,portions:next.flatMap(p=>[p.serving,p.weight])});
  setReviewOrigin(from);reviewExit.current=null;saveGate.current=createSubmissionGate();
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
  Keyboard.dismiss();
  const portions=[numberText(amount)];
  enterReview([{food,grams:mass,source:'library',phrase:food.name}],portions,
   screen==='search'||!!query.trim()?'search':'suggestions',!fromCamera,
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
 const startVoice=()=>{
  if(nativeSpeechDevice){
   stopNativeSpeech(); // Retry must end an existing native session before requesting a new one.
   setMessage('');setVoiceText('');setListening(false);
   void startNativeSpeech({
    onStart:()=>setListening(true),
    onResult:words=>setVoiceText(words),
    onEnd:()=>setListening(false),
    onError:reason=>{setMessage('Microphone: '+reason);setListening(false);}
   });
   return;
  }
  if(Platform.OS!=='web'||typeof window==='undefined'){setMessage('Voice transcription is unavailable on this device. Text search is available.');return;}
  const W=window as unknown as {SpeechRecognition?:new()=>SpeechRecognizer;webkitSpeechRecognition?:new()=>SpeechRecognizer};
  const Speech=W.SpeechRecognition??W.webkitSpeechRecognition;
  if(!Speech){setMessage('This browser does not support speech recognition. Please use text logging.');return;}
  recognizer?.stop();
  const rec=new Speech();rec.lang='en-US';rec.interimResults=true;rec.continuous=false;
  rec.onresult=(event:{results:ArrayLike<{0:{transcript:string}}>})=>{
   const words=Array.from(event.results).map(v=>v[0].transcript).join(' ');
   setVoiceText(words);
  };
  rec.onerror=(event:{error:string})=>{setMessage('Microphone: '+event.error);setListening(false);};
  rec.onend=()=>setListening(false);
  setRecognizer(rec);setMessage('');setVoiceText('');setListening(true);
  try{rec.start();}catch{setListening(false);setMessage('Microphone could not start. Check browser permissions.');}
 };
 const openVoice=()=>{
  Keyboard.dismiss();
  setVoiceOpen(true);
  if(nativeIos){
   // The routed page remains mounted underneath the native voice presentation.
   setVoicePhase('presented');
  }else startVoice();
 };
 const voiceDidDismiss=()=>{
  if(nativeIos&&voicePhase==='closing')setVoicePhase('idle');
 };
 const save=()=>{
  if(!items.length||portions.length!==items.length||saveGate.current.locked)return;
  const amounts=portions.map((value,i)=>reviewFood(items[i]!.food,value,defaultLogAmount(items[i]!.food),items[i]!.original).grams);
  if(amounts.length!==items.length||amounts.some(v=>!Number.isFinite(v)||v<=0||v>5000)){
   setMessage('Enter a valid weight or volume (up to 5000 g equivalent).');return;
  }
  const gate=saveGate.current;
  setSavePending(true);setSaveError('');Keyboard.dismiss();
  void gate.run(async()=>{
   const now=Date.now();
   const changes=items.map((part,i)=>{
    const id='log-'+now+'-'+i+'-'+Math.random().toString(36).slice(2);
    if(part.original){
     const snapshot=applyLoggedPortion(part.original,portions[i]!);
     if(!snapshot)throw Error('Invalid portion');
     return {...snapshot,id,createdAt:now+i,meal,date:day};
    }
    return {...makeEntry(part.food,amounts[i]!,meal,day,id,now+i),portion:portionSnapshot(portions[i]!)};
   });
   await updateEntries(changes);
   if(saveGate.current!==gate)return;
   closeVoice();closeReview(day);
  }).catch(()=>{
   if(saveGate.current===gate)setSaveError('This entry was not saved on this device. Try again.');
  }).finally(()=>{
   if(saveGate.current===gate)setSavePending(false);
  });
 };
 const reviewVisible=open&&screen==='review'&&cameraPhase==='idle'&&voicePhase==='idle'&&!voiceOpen;
 const reviewInvalid=portions.length!==items.length||!items.length||portions.some((portion,i)=>!items[i]||!reviewFood(items[i]!.food,portion,defaultLogAmount(items[i]!.food),items[i]!.original).valid);
 const browseScreen=screen==='review'?reviewOrigin:screen;
 const pageTitle=browseScreen==='search'?'Search or Ask':'Log Food';
 const page=<>
   <KeyboardAvoidingView testID="logging-full-page" style={{flex:1,
    paddingHorizontal:composerMounted?0:spacing.screen,paddingTop:0,gap:spacing.md}}
    behavior={Platform.OS==='ios'?'padding':undefined}>
    {/*
      This single flexible content viewport is what KAV RESIZES when the
      keyboard opens. The scroll view and absolute dock are both children
      of it, so the dock cannot remain anchored below the keyboard.
      No opaque footer, second glass layer, or nested absolute wrapper.
    */}
    <View testID="logging-avoiding-viewport" style={{flex:1}}>
     {browseScreen==='suggestions'?
     <ShellContentScrollView testID="log-food-page-one" style={{flex:1}} keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{gap:sectionStackGap,paddingBottom:taskDockScrollClearance}}>
      <View style={{gap:spacing.xs}}>
       <View style={{minHeight:sectionHeading.minHeight,justifyContent:'center'}}>
        <Text style={{fontSize:sectionHeading.fontSize,fontWeight:sectionHeading.fontWeight,color:colors.ink}}>Favorites</Text>
       </View>
       <ListGroup>
        {favoriteRows.length?favoriteRows.map((item,index)=>
         <LogFoodResultRow key={item.food.id} index={index} item={item}
          onPress={()=>select(item.food)}/>):
         <ListEmptyRow message="No favorites yet. Favorite foods from their confirmation screen."/>}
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
          onPress={()=>setSearchQuery(food.name)}/>):
         <ListEmptyRow message="Search suggestions will appear here."/>}
       </ListGroup>
      </View>
      <MatteAction kind="accentTint" feedback="darken" immediate label="Manual Entry"
       onPress={()=>{Keyboard.dismiss();closeVoice();if(composerMounted){pendingComposerRoute.current={day,meal};setComposerPhase('closing');}else router.replace({pathname:'/manual',params:{day,meal}});}}
       style={{...fullWidthAccentTintActionStyle}}>
       <Plus size={18} color={colors.accent}/>
       <Text style={{fontSize:16,fontWeight:'600',color:colors.accent}}>Manual Entry</Text>
      </MatteAction>
     </ShellContentScrollView>:
     <ShellContentScrollView testID="log-food-page-two" style={{flex:1}} keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{gap:sectionStackGap,
       // Empty-state centering uses a fixed four-line reserve. Populated
       // results alone follow the actual growing input height.
       paddingBottom:allSearchSectionsEmpty?taskDockEmptySearchClearance:
        taskDockContentClearance(searchInputHeight,composerStacked),
       ...(allSearchSectionsEmpty?{flexGrow:1}:{})}}>
      {allSearchSectionsEmpty?
       <ListSearchEmptyState title="No Results Found"
        description="No foods match your search. Try another name or use Manual Entry."/>:
       sections.map(section=><View key={section.key} style={{gap:spacing.xs}}>
       <View style={{minHeight:sectionHeading.minHeight,justifyContent:'center'}}>
        <Text style={{fontSize:sectionHeading.fontSize,fontWeight:sectionHeading.fontWeight,color:colors.ink}}>{section.title}</Text>
       </View>
       <ListGroup>
        {section.items.length?
         section.items.slice(0,expanded[section.key]?undefined:section.initialCount).map((item,index)=>
          <LogFoodResultRow key={item.food.id} index={index} item={item}
           onPress={()=>select(item.food,false,item.loggedEntry)}/>):
         <ListEmptyRow message={'No matching '+section.title.toLowerCase()+'.'}/>}
       </ListGroup>
       {section.items.length>section.initialCount&&
        <MatteAction kind="text" immediate
         label={(expanded[section.key]?'Show Less':'Show More')+' '+section.title}
         onPress={()=>setExpanded(current=>({...current,[section.key]:!current[section.key]}))}
         style={{minHeight:44,alignSelf:'flex-start',paddingHorizontal:4,justifyContent:'center'}}>
         <Text style={{fontSize:14,color:colors.accent}}>
          {expanded[section.key]?'Show Less':'Show More'}
         </Text>
        </MatteAction>}
      </View>)}
     </ShellContentScrollView>}
     {screen!=='review'&&showLogFoodFeedback?<Text accessibilityRole="alert" style={{fontSize:12,color:message.startsWith('Matched')?colors.accent:colors.danger,lineHeight:17}}>{message}</Text>:null}
     {/* Voice exclusively owns the bottom task area until its native modal
         dismissal completes; never reveal Quick Search behind the glass. */}
     {(browseScreen==='suggestions'||browseScreen==='search')&&!voiceOpen&&voicePhase==='idle'&&
     <BottomTaskDockTransition keyboardFocused={inputFocused} rootBottomInset={composerMounted?0:insets.bottom}>
     <View pointerEvents="box-none" style={{
      // Resting controls stay narrower. With Search focused, this extra
      // inset becomes zero and the dock fills the standard page gutter.
      paddingHorizontal:taskDockExtraSideInset(inputFocused||browseScreen==='search')
     }}>
     <GlassInteractionGroup spacing={spacing.md} testID="quick-add-dock" style={{flexDirection:'row',alignItems:'flex-end',
      minHeight:controlSizes.confirmation,gap:spacing.sm}}>
      {/* One genuine glass shell and ONE persistent TextInput. When compact
           text no longer fits beside Plus and Ask/Mic, it becomes a full-width
           writing row ABOVE the same controls, without an expand button. */}
      <GlassSurface variant="floating" radius={controlSizes.confirmation/2} interactive
       onLayout={event=>{
        const width=Math.round(event.nativeEvent.layout.width);
        setComposerWidth(previous=>previous===width?previous:width);
       }}
       style={{flex:1,minHeight:controlSizes.confirmation,
        borderRadius:controlSizes.confirmation/2,paddingHorizontal:quickSearchComposerInset,
        justifyContent:composerStacked?'flex-start':'center',
        paddingTop:composerStacked?quickSearchEditorMetrics.expandedTopInset:quickSearchEditorMetrics.compactVerticalInset,
        paddingBottom:composerStacked?quickSearchEditorMetrics.expandedBottomInset:quickSearchEditorMetrics.compactVerticalInset}}>
       {/* Measure ALWAYS at the compact text width, including while expanded,
           so deleting text collapses reliably and never oscillates.
           This is passive text, NOT another editor or tappable surface. */}
       {query.length>0&&compactMeasureWidth>0?
        <View pointerEvents="none" accessible={false} accessibilityElementsHidden
         importantForAccessibility="no-hide-descendants"
         style={{position:'absolute',top:0,left:0,opacity:0}}>
         <Text onTextLayout={event=>{
          const next=quickSearchNeedsExpandedComposer(query,event.nativeEvent.lines,compactMeasureWidth);
          setCompactTextWraps(previous=>previous===next?previous:next);
          if(!next){setSearchInputHeight(quickSearchInputMinHeight);setSearchInputScrollEnabled(false);}
         }} style={{width:compactMeasureWidth,fontSize:quickSearchEditorMetrics.fontSize,
          lineHeight:quickSearchEditorMetrics.lineHeight,color:colors.ink}}>{query}</Text>
        </View>:null}
       {/* The native TextInput stays mounted and receives ONE measured line at
           a time. Measure its actual full-width wrapping with the same iOS
           text engine; a 44pt-tall editable frame is NOT the line size. */}
       {composerStacked&&expandedMeasureWidth>0?
        <View pointerEvents="none" accessible={false} accessibilityElementsHidden
         importantForAccessibility="no-hide-descendants"
         style={{position:'absolute',top:0,left:0,opacity:0}}>
         <Text onTextLayout={event=>{
          const next=quickSearchInputGeometry(event.nativeEvent.lines);
          setSearchInputHeight(previous=>previous===next.height?previous:next.height);
          setSearchInputScrollEnabled(previous=>previous===next.scrollEnabled?previous:next.scrollEnabled);
         }} style={{width:expandedMeasureWidth,fontSize:quickSearchEditorMetrics.fontSize,
          lineHeight:quickSearchEditorMetrics.lineHeight,color:colors.ink}}>
          {query.endsWith('\n')?query+'\u200b':query}
         </Text>
        </View>:null}
       <TextInput testID="food-quick-search-input"
        accessibilityLabel="Search or Ask food" placeholder="Search or Ask"
        placeholderTextColor={colors.muted} value={query}
        onFocus={()=>{setInputFocused(true);setScreen(current=>current==='suggestions'?'search':current);}}
        onBlur={()=>setInputFocused(false)}
        onChangeText={setSearchQuery}
        multiline scrollEnabled={composerStacked&&searchInputScrollEnabled}
        submitBehavior="blurAndSubmit" autoCapitalize="none" returnKeyType="search"
        textAlignVertical="top"
        style={{width:'100%',minWidth:0,height:composerStacked?searchInputHeight:quickSearchInputMinHeight,
         paddingLeft:composerStacked?quickSearchEditorMetrics.expandedHorizontalInset:quickSearchLeadingActionWidth+quickSearchComposerInset,
         paddingRight:composerStacked?quickSearchEditorMetrics.expandedHorizontalInset:Math.max(44,trailingActionWidth)+quickSearchComposerInset,
         marginBottom:composerStacked?quickSearchEditorMetrics.expandedActionGap:0,
         color:colors.ink,fontSize:quickSearchEditorMetrics.fontSize,
         lineHeight:quickSearchEditorMetrics.lineHeight,paddingVertical:0,
         ...(Platform.OS==='web'?({outlineWidth:0} as object):{})}}/>
       <View pointerEvents="box-none" testID="quick-search-action-row"
        style={{height:quickSearchLeadingActionWidth,flexDirection:'row',
         alignItems:'center',justifyContent:'space-between',
         ...(composerStacked?{}:{position:'absolute',
          left:quickSearchComposerInset,right:quickSearchComposerInset,bottom:2})}}>
        <NativeActionMenu items={[
         {id:'photo',title:'Take Photo',image:'camera',onPress:openCamera},
         {id:'library',title:'Choose From Photo Library',image:'photo.on.rectangle',onPress:choosePhoto}
        ]}>
         <View accessible accessibilityRole="button" accessibilityLabel="Photo and library options"
          style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
          <Plus size={25} strokeWidth={2.15} color={colors.ink}/>
         </View>
        </NativeActionMenu>
        <View onLayout={event=>{
         const width=Math.ceil(event.nativeEvent.layout.width);
         setTrailingActionWidth(previous=>previous===width?previous:width);
        }}>
         {query.trim()?
          <MatteAction testID="food-quick-ask" kind="accent" feedback="darken" immediate
           label="Ask to interpret locally" onPress={interpret}
           style={{borderRadius:17,paddingHorizontal:12,minHeight:34,
            justifyContent:'center',flexDirection:'row',alignItems:'center',gap:5,marginRight:4}}>
           <Sparkles size={14} color="#FFFFFF"/>
           <Text style={{fontSize:13,fontWeight:'600',color:'#FFFFFF'}}>Ask</Text>
          </MatteAction>:
          <FlatIconAction label="Voice Log" onPress={openVoice}
           style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
           <Mic size={22} color={colors.ink}/>
          </FlatIconAction>}
        </View>
       </View>
      </GlassSurface>
      {inputFocused||browseScreen==='search'?
       <SystemGlassAction size={controlSizes.confirmation}
        label="Close food search" onPress={resetSearch}>
        <X size={21} color={colors.ink}/>
       </SystemGlassAction>:
       <SystemGlassAction size={controlSizes.confirmation}
        label="Scan barcode" onPress={openScanner}>
        <ScanBarcode size={22} color={colors.ink}/>
       </SystemGlassAction>}
     </GlassInteractionGroup>
     </View>
     </BottomTaskDockTransition>}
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
     items={items.map((part,i)=>({
      key:part.reviewKey,food:part.food,original:part.original,
      portion:portions[i]??newPortion(defaultLogAmount(part.food)),reference:defaultLogAmount(part.food),
      onPortionChange:value=>setPortions(old=>old.map((item,j)=>j===i?value:item)),
      onRemove:()=>{setItems(old=>old.filter((_,j)=>j!==i));setPortions(old=>old.filter((_,j)=>j!==i));},
      showSource:true,accessory:<MatteAction kind="text" immediate
        label={(state.favoriteFoodIds??[]).includes((part.favoriteId??part.food.id))?'Remove from Favorites':'Add to Favorites'}
        onPress={()=>toggleFavoriteFood((part.favoriteId??part.food.id))}
        style={{minWidth:44,minHeight:44,flexDirection:'row',alignItems:'center',justifyContent:'flex-end',gap:spacing.xs}}>
        <Star size={16} color={colors.accent}
         fill={(state.favoriteFoodIds??[]).includes((part.favoriteId??part.food.id))?colors.accent:'none'}/>
        <Text style={{fontSize:14,fontWeight:'600',color:colors.accent}}>
         {(state.favoriteFoodIds??[]).includes((part.favoriteId??part.food.id))?'Favorited':'Favorite'}
        </Text>
       </MatteAction>
     }))}/>
    {message!==''&&<Text accessibilityRole="alert" style={{fontSize:12,color:message.startsWith('Matched')?colors.accent:colors.danger}}>{message}</Text>}
   </View>
  </FixedModal>
  <FullscreenCamera visible={open&&(screen==='photo'||screen==='barcode')&&(!nativeIos||cameraPhase==='presented')}
   mode={screen==='barcode'?'barcode':'photo'}
   onClose={()=>closeCameraTo(query.trim()?'search':'suggestions')}
   onDismiss={cameraDidDismiss}
   onModeChange={value=>{if(nativeIos)setMessage('');setScreen(value);}} onMessage={setMessage}
   feedback={nativeIos?message:''}
   barcode={barcode} onBarcodeChange={setBarcode}
   onBarcodeLookup={()=>{const found=catalog.barcode(barcode)??findByBarcode(userFoods,barcode);
    if(found)select(found,true);else setMessage('No verified barcode match in this demo.');}}
   onPhoto={()=>setMessage('Photo captured. AI image nutrition analysis is not connected; use Search or Manual to log this meal.')}
   onBarcode={code=>{setBarcode(code);const found=catalog.barcode(code)??findByBarcode(userFoods,code);
    if(found)select(found,true);else setMessage('Barcode '+code+' is not in the verified offline library.');}}/>
  <VoiceRecorderModal visible={voiceOpen&&open&&(!nativeIos||voicePhase==='presented')}
   onShown={nativeIos?startVoice:undefined} onDismissComplete={nativeIos?voiceDidDismiss:undefined}
   listening={listening} transcript={voiceText}
   error={message.startsWith('Microphone')||message.startsWith('This browser')||message.startsWith('Voice transcription')?message:''}
   onRestart={startVoice} onClose={closeVoice} onUse={()=>{
    closeVoice();const transcript=voiceText.trim();setQuery(transcript);const resolution=libraryInterpret(transcript,catalog.curated?personalFoods:allFoods,catalog.curated?indexedSearch:undefined);
    if(resolution.status==='matched'){
     enterReview(resolution.items,resolution.items.map(v=>numberText(gramsToMeasured(v.grams,
      foodMeasureUnit(v.food),v.food.gramsPerMl))),'search');
    }else{setScreen('search');setMessage(resolution.status==='ambiguous'?'Choose the closest match in the library.':logFoodNoMatchFeedback.voice);}
   }}/>
 </>;
 return <Context.Provider value={{open:start,close:hide,requestClose,isOpen:open,pageTitle,page}}>{children}
  {composerMounted?<FixedModal visible={composerPhase==='open'&&pathname!=='/log'} title={pageTitle}
   testID="plus-log-food-fixed-modal" scrollContent={false} onClose={hide} dismissLabel="Close Log Food"
   dismissDisabled={savePending||screen==='review'||cameraPhase!=='idle'||voicePhase!=='idle'||voiceOpen}
   onDismissComplete={finishComposerDismissal}>
   {page}{overlays}
  </FixedModal>:overlays}
 </Context.Provider>;
}
