import React,{createContext,useCallback,useContext,useMemo,useRef,useState} from 'react';
import {BackHandler,Keyboard,KeyboardAvoidingView,Platform,ScrollView,Text,TextInput,View} from 'react-native';
import {Mic,Plus,ScanBarcode,Search,Sparkles,X} from 'lucide-react-native';
import {usePathname,useRouter} from 'expo-router';
import {useDemo} from '../data/demo';
import {foodCatalog} from '../data/catalog';
import {collectionAsFood} from '../domain/personalLibrary';
import {dateKey,findByBarcode,makeEntry,makeNutrients,searchFoods} from '../domain/logic';
import {defaultLogAmount,foodMeasureUnit,gramsToMeasured,measuredToGrams,numberText} from '../domain/servingAmount';
import type {Food,Meal} from '../domain/types';
import {libraryInterpret,suggestedFoods,type ResolvedFood} from '../domain/smartLog';
import {NutrientStrip} from './NutrientIcons';
import {FoodResultContent} from './FoodResultContent';
import {fixedModalCardFill,colors,searchFieldFill,radii,spacing} from './tokens';
import {MatteAction} from './MatteAction';
import {FullscreenCamera} from './FullscreenCamera';
import {VoiceRecorderModal} from './VoiceRecorderModal';
import {FloatingModal} from './ModalPresentation';
import {ConfirmationActions} from './ConfirmationActions';
import {SystemGlassAction} from './SystemGlassAction';
import {GlassSurface} from './GlassSurface';
import {FlatIconAction} from './FlatIconAction';
import {NativeActionMenu} from './NativeActionMenu';
import {chooseFoodPhotoFromLibrary} from './foodPhotoPicker';
import {useNativeSpeech} from './NativeSpeech';
import {createSubmissionGate} from './submissionGate';
import {useLastMainRoute} from './Shell';

type SpeechRecognizer={
 lang:string;interimResults:boolean;continuous:boolean;
 onresult:((event:{results:ArrayLike<{0:{transcript:string}}>})=>void)|null;
 onerror:((event:{error:string})=>void)|null;
 onend:(()=>void)|null;start:()=>void;stop:()=>void;
};
type Source='suggestions'|'search'|'barcode'|'photo'|'review';
type LibraryTab='fitmacros'|'mine';
type Start={day?:string;meal?:Meal};
type LoggingContextType={open:(start?:Start)=>void;searchQuery:string;setSearchQuery:(value:string)=>void;close:()=>void;requestClose:()=>void;isOpen:boolean;page:React.ReactNode;pageTitle:string;savePage?:()=>void};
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
const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const fallbackMeal=():Meal=>{const h=new Date().getHours();return h<11?'Breakfast':h<16?'Lunch':h<21?'Dinner':'Snack';};
export function LoggingProvider({children}:{children:React.ReactNode}){
 const router=useRouter(),pathname=usePathname(),{state,addEntry}=useDemo();
 const lastMainRoute=useLastMainRoute();
 // One food-log commit per sheet opening; fast double taps cannot duplicate meals.
 const saveGate=useRef(createSubmissionGate());
 const nativeSearchTab=Platform.OS==='ios'&&pathname==='/log';
 const open=pathname==='/log-entry'||pathname==='/log';
 const [screen,setScreen]=useState<Source>('suggestions');
 const [day,setDay]=useState(dateKey()),[meal,setMeal]=useState<Meal>('Breakfast');
 const [query,setQuery]=useState(''),[tab,setTab]=useState<LibraryTab>('fitmacros');
 const [items,setItems]=useState<ResolvedFood[]>([]),[grams,setGrams]=useState<string[]>([]);
 const [barcode,setBarcode]=useState(''),[message,setMessage]=useState('');
 const [voiceText,setVoiceText]=useState(''),[listening,setListening]=useState(false);
 const [voiceOpen,setVoiceOpen]=useState(false),[inputFocused,setInputFocused]=useState(false);
 const [discardOpen,setDiscardOpen]=useState(false);
 const [voicePhase,setVoicePhase]=useState<'idle'|'waiting'|'presented'|'closing'>('idle');
 const [recognizer,setRecognizer]=useState<{stop:()=>void}|null>(null);
 const {start:startNativeSpeech,stop:stopNativeSpeech}=useNativeSpeech(),nativeIos=Platform.OS==='ios';
 const nativeSpeechDevice=Platform.OS==='ios'||Platform.OS==='android';
 // A routed page remains under the fullscreen camera; no fixed sheet must detach.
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
  setInputFocused(false);setQuery('');setScreen('suggestions');setMessage('');
 };
 const closeCameraTo=(next:Source)=>{
  if(nativeIos){cameraReturn.current=next;setCameraPhase('closing');}
  else setScreen(next);
 };
 const cameraDidDismiss=()=>{
  if(nativeIos&&cameraPhase==='closing'){setCameraPhase('idle');setScreen(cameraReturn.current);}
 };
 const myFoods=useMemo(()=>[...(state.userFoods??[]),
  ...(state.userCollections??[]).map(item=>collectionAsFood(item,[...(state.userFoods??[]),...foodCatalog],state.userCollections??[]))
   .filter((food):food is Food=>food!==null)],[state.userFoods,state.userCollections]);
 const allFoods=useMemo(()=>[...myFoods,...foodCatalog],[myFoods]);
 const matching=useMemo(()=>tab==='mine'?myFoods:foodCatalog,[tab,myFoods]);
 const suggestions=useMemo(()=>suggestedFoods(allFoods,state.entries.slice(-20).reverse().map(e=>e.foodId),meal),[allFoods,meal,state.entries]);
 const results=useMemo(()=>searchFoods(matching,query,35),[matching,query]);
 const closeVoice=useCallback(()=>{
  stopNativeSpeech();recognizer?.stop();setRecognizer(null);setListening(false);
  if(nativeIos&&voicePhase!=='idle')setVoicePhase('closing');
  setVoiceOpen(false);
 },[recognizer,stopNativeSpeech,nativeIos,voicePhase]);
 const hide=useCallback(()=>{
  closeVoice();setMessage('');setDiscardOpen(false);
  if(pathname==='/log')router.replace(lastMainRoute);
  else if(pathname==='/log-entry'){
   if(router.canGoBack())router.back();else router.replace('/today');
  }
 },[closeVoice,pathname,router,lastMainRoute]);
 const dirty=screen==='review'||query.trim().length>0||screen==='search';
 const requestClose=useCallback(()=>{if(dirty)setDiscardOpen(true);else hide();},[dirty,hide]);
 const resetDraft=useCallback((input:Start={})=>{
  saveGate.current=createSubmissionGate();
  setDay(input.day??dateKey());setMeal(input.meal??fallbackMeal());
  setScreen('suggestions');setQuery('');setTab('fitmacros');setItems([]);setGrams([]);
  setMessage('');setBarcode('');setVoiceOpen(false);setInputFocused(false);setVoicePhase('idle');setCameraPhase('idle');setDiscardOpen(false);
 },[]);
 const start=useCallback((input:Start={})=>{
  resetDraft(input);
  if(pathname!=='/log-entry')router.push('/log-entry');
 },[pathname,router,resetDraft]);
 // The search tab is a genuine destination, not a transient route redirect.
 React.useEffect(()=>{
  if(pathname==='/log')resetDraft();
 },[pathname,resetDraft]);
 const setSearchQuery=useCallback((value:string)=>{
  setQuery(value);setScreen(value.trim()?'search':'suggestions');setMessage('');
 },[]);
 const select=(food:Food,fromCamera=false)=>{const amount=defaultLogAmount(food),mass=measuredToGrams(amount,foodMeasureUnit(food),food.gramsPerMl);
  if(!Number.isFinite(mass)){setMessage('This food needs verified density before volume logging.');return;}
  Keyboard.dismiss();
  setItems([{food,grams:mass,source:'library',phrase:food.name}]);setGrams([String(amount)]);if(fromCamera)closeCameraTo('review');else setScreen('review');setMessage('');};
 const interpret=()=>{
  if(!query.trim())return;
  const result=libraryInterpret(query,allFoods);
  if(result.status==='matched'){setItems(result.items);setGrams(result.items.map(v=>numberText(gramsToMeasured(v.grams,
   foodMeasureUnit(v.food),v.food.gramsPerMl))));setScreen('review');setMessage('Matched using your food libraries. Review portions before saving.');}
  else if(result.status==='ambiguous'){setScreen('search');setMessage('Several foods may match. Choose the most accurate entry from the library.');}
  else{setScreen('search');setMessage('A reliable library match was not found. AI nutrition estimation is not connected in this Lab; refine the search or use Manual Log.');}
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
  if(!items.length||saveGate.current.locked)return;
  const amounts=grams.map((value,i)=>measuredToGrams(Number(value),foodMeasureUnit(items[i]!.food),items[i]!.food.gramsPerMl));
  if(amounts.some((v,i)=>grams[i]?.trim()===''||!Number.isFinite(v)||v<=0||v>5000)){
   setMessage('Enter a valid weight or volume (up to 5000 g equivalent).');return;
  }
  void saveGate.current.run(()=>{
   items.forEach((part,i)=>addEntry(makeEntry(part.food,amounts[i]!,meal,day,'log-'+Date.now()+'-'+i+'-'+Math.random().toString(36).slice(2),Date.now()+i)));
   closeVoice();setMessage('');router.replace({pathname:'/today',params:{day}});
  }).catch(()=>setMessage('Unable to save this food log. Please review the entries and retry.'));
 };
 return <Context.Provider value={{open:start,close:hide,requestClose,isOpen:open,
  searchQuery:query,setSearchQuery,
  pageTitle:screen==='review'?'Confirm Food':screen==='search'?'Search or Ask':'Log Food',
  savePage:screen==='review'?save:undefined,page:
  <>
   <KeyboardAvoidingView testID="logging-full-page" style={{flex:1,
    paddingHorizontal:spacing.screen,paddingTop:spacing.sm,gap:spacing.md}}
    behavior={Platform.OS==='ios'?'padding':undefined}>
     {screen==='review'?<ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:13,paddingBottom:30}}>
      <Text style={{fontSize:13,color:colors.muted}}>Review portions and meal category before saving.</Text>
      {items.map((part,i)=><View key={part.food.id+'-'+i} style={{backgroundColor:fixedModalCardFill,borderRadius:radii.innerCard,padding:14,gap:9}}>
       <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>{part.food.name}</Text>
       <Text style={{fontSize:11,color:colors.muted}}>Source: {part.food.source}</Text>
       <View style={{flexDirection:'row',alignItems:'center',gap:7}}>
        <Text style={{fontSize:13,color:colors.muted}}>{foodMeasureUnit(part.food)==='mL'?'Volume (mL)':'Weight (g)'}</Text>
        <TextInput accessibilityLabel={(foodMeasureUnit(part.food)==='mL'?'Volume (mL)':'Weight (g)')+' for '+part.food.name} keyboardType="decimal-pad"
         value={grams[i]??String(defaultLogAmount(part.food))} onChangeText={v=>setGrams(a=>a.map((old,j)=>j===i?v:old))}
         style={{backgroundColor:searchFieldFill,flex:1,minHeight:45,borderRadius:radii.field,textAlign:'center',fontSize:17,color:colors.ink}}/>
       </View>
       <NutrientStrip nutrients={makeNutrients(part.food,Math.max(0,measuredToGrams(
        Number(grams[i]??defaultLogAmount(part.food)),foodMeasureUnit(part.food),part.food.gramsPerMl)||0))}/>
      </View>)}
      <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>Meal category</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>
       {meals.map(m=><MatteAction key={m} kind="chip" immediate label={'Choose '+m}
        accessibilityState={{selected:meal===m}} onPress={()=>setMeal(m)}
        style={{paddingHorizontal:13,minHeight:44,justifyContent:'center',borderRadius:24}}>
        <Text style={{color:meal===m?colors.accent:colors.ink,fontSize:13}}>{m}</Text>
       </MatteAction>)}
      </View>
      <Text style={{fontSize:12,color:colors.muted}}>Date: {day} · USDA and user-library values are scaled to the selected portions.</Text>
           </ScrollView>:screen==='suggestions'?<View style={{flex:1,justifyContent:'space-between'}}>
      <View style={{gap:spacing.base}}>
       <Text style={{fontSize:16,fontWeight:'500',color:colors.ink}}>Suggested searches</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',columnGap:spacing.sm,rowGap:spacing.sm}}>
        {suggestions.slice(0,6).map(food=><MatteAction key={food.id} kind="chip" immediate
         accessibilityState={{selected:false}} label={'Suggest '+food.name}
         onPress={()=>{if(nativeSearchTab)select(food);else{setQuery(food.name);setScreen('search');}}}
         style={{flexDirection:'row',gap:7,borderRadius:24,minHeight:47,
          paddingHorizontal:13,alignItems:'center',justifyContent:'center',maxWidth:'100%'}}>
         <Search size={15} color={colors.accent}/>
         <Text style={{fontSize:14,flexShrink:1,color:colors.ink}}>{food.name}</Text>
        </MatteAction>)}
       </View>
       <MatteAction kind="accent" feedback="darken" immediate label="Manual Entry"
        onPress={()=>{Keyboard.dismiss();closeVoice();router.replace({pathname:'/manual',params:{day,meal}});}}
        style={{width:'100%',flexDirection:'row',alignItems:'center',justifyContent:'center',
         gap:8,minHeight:52,borderRadius:26,marginTop:spacing.sm}}>
        <Plus size={19} color="#FFFFFF"/>
        <Text style={{fontSize:16,fontWeight:'600',color:'#FFFFFF'}}>Manual Entry</Text>
       </MatteAction>
      </View>
     </View>:<View style={{flex:1,gap:10}}>
      <View style={{flexDirection:'row',gap:7}}>
       {(['fitmacros','mine'] as LibraryTab[]).map(t=><MatteAction key={t} kind="chip" immediate
        label={t==='mine'?'My Library':'fitmacros Library'}
        accessibilityState={{selected:tab===t}} onPress={()=>setTab(t)}
        style={{minHeight:44,paddingHorizontal:15,borderRadius:23,justifyContent:'center'}}>
        <Text style={{color:tab===t?colors.accent:colors.ink}}>{t==='mine'?'My Library':'fitmacros Library'}</Text>
       </MatteAction>)}
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
       {results.slice(0,24).map(food=><MatteAction key={food.id} kind="card" surface="modal-card" feedback="darken"
        label={'Choose '+food.name} onPress={()=>select(food)}
        style={{padding:12,minHeight:60,marginBottom:6,borderRadius:radii.listRow,justifyContent:'center',gap:4}}>
        <FoodResultContent presentation="compact" food={food}
         nutrients={makeNutrients(food,measuredToGrams(
          defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl))}/>
       </MatteAction>)}
       {tab==='mine'&&!results.length&&<Text style={{color:colors.muted,padding:15}}>Your saved custom foods will appear here. Use Manual Log to create one.</Text>}
      </ScrollView>
     </View>}
     {message?<Text accessibilityRole="alert" style={{fontSize:12,color:message.startsWith('Matched')?colors.accent:colors.danger,lineHeight:17}}>{message}</Text>:null}
     {(screen==='suggestions'||screen==='search')&&
     <View testID="quick-add-dock" style={{flexDirection:'row',alignItems:'center',gap:spacing.sm}}>
      <GlassSurface variant="popup" radius={28} interactive style={{
       flex:1,minHeight:56,borderRadius:28,flexDirection:'row',alignItems:'center',
       paddingLeft:5,paddingRight:5,overflow:'hidden'}}>
       <NativeActionMenu items={[
        {id:'photo',title:'Take Photo',image:'camera',onPress:openCamera},
        {id:'library',title:'Choose From Photo Library',image:'photo.on.rectangle',onPress:choosePhoto}
       ]}>
        <View accessible accessibilityRole="button" accessibilityLabel="Photo and library options"
         style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
         <Plus size={22} color={colors.accent}/>
        </View>
       </NativeActionMenu>
       {nativeSearchTab?
        <Text accessibilityLabel="Search foods through the native search bar"
         numberOfLines={1} style={{flex:1,minWidth:0,color:colors.muted,fontSize:14}}>
         {query.trim()?query:'Search, Ask, Voice or Photo'}
        </Text>:
        <TextInput accessibilityLabel="Search or Ask food" placeholder="Search or Ask"
         placeholderTextColor={colors.muted} value={query}
         onFocus={()=>{setInputFocused(true);setScreen(current=>current==='suggestions'?'search':current);}}
         onBlur={()=>setInputFocused(false)}
         onChangeText={setSearchQuery}
         autoCapitalize="none" returnKeyType="search"
         style={{flex:1,minWidth:0,height:49,color:colors.ink,fontSize:15,
          ...(Platform.OS==='web'?({outlineWidth:0} as object):{})}}/>}
       {!!query.trim()&&<MatteAction kind="accentTint" feedback="darken" immediate
        label="Ask to interpret locally" onPress={interpret}
        style={{borderRadius:18,paddingHorizontal:10,height:35,justifyContent:'center',
         flexDirection:'row',alignItems:'center',gap:4}}>
        <Sparkles size={15} color={colors.accent}/>
        <Text style={{fontWeight:'600',color:colors.accent,fontSize:12}}>Ask</Text>
       </MatteAction>}
       <FlatIconAction label="Voice Log" onPress={openVoice}
        style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
        <Mic size={21} color={colors.ink}/>
       </FlatIconAction>
      </GlassSurface>
      {!nativeSearchTab&&(inputFocused||screen==='search')?<SystemGlassAction size={48}
       label="Close food search" onPress={resetSearch}>
       <X size={21} color={colors.ink}/>
      </SystemGlassAction>:
      <SystemGlassAction size={48} label="Scan barcode" onPress={openScanner}>
       <ScanBarcode size={22} color={colors.ink}/>
      </SystemGlassAction>}
     </View>}
   </KeyboardAvoidingView>
   <FloatingModal visible={discardOpen} title="Discard changes?" titleAlign="left"
    onClose={()=>setDiscardOpen(false)} maxWidth={390} testID="logging-page-discard">
    <ConfirmationActions visible={discardOpen}
     message="Changes to this food log will not be saved."
     cancelLabel="Continue editing" confirmLabel="Discard changes"
     onCancel={()=>setDiscardOpen(false)}
     onConfirm={()=>{setDiscardOpen(false);hide();}}/>
   </FloatingModal>
  </>
  }}>{children}
  <FullscreenCamera visible={open&&(screen==='photo'||screen==='barcode')&&(!nativeIos||cameraPhase==='presented')}
   mode={screen==='barcode'?'barcode':'photo'}
   onClose={()=>closeCameraTo(query.trim()?'search':'suggestions')}
   onDismiss={cameraDidDismiss}
   onModeChange={value=>{if(nativeIos)setMessage('');setScreen(value);}} onMessage={setMessage}
   feedback={nativeIos?message:''}
   barcode={barcode} onBarcodeChange={setBarcode}
   onBarcodeLookup={()=>{const found=findByBarcode(allFoods,barcode);
    if(found)select(found,true);else setMessage('No verified barcode match in this demo.');}}
   onPhoto={()=>setMessage('Photo captured. AI image nutrition analysis is not connected; use Search or Manual to log this meal.')}
   onBarcode={code=>{setBarcode(code);const found=findByBarcode(allFoods,code);
    if(found)select(found,true);else setMessage('Barcode '+code+' is not in the verified offline library.');}}/>
  <VoiceRecorderModal visible={voiceOpen&&open&&(!nativeIos||voicePhase==='presented')}
   onShown={nativeIos?startVoice:undefined} onDismissComplete={nativeIos?voiceDidDismiss:undefined}
   listening={listening} transcript={voiceText}
   error={message.startsWith('Microphone')||message.startsWith('This browser')||message.startsWith('Voice transcription')?message:''}
   onRestart={startVoice} onClose={closeVoice} onUse={()=>{
    closeVoice();const transcript=voiceText.trim();setQuery(transcript);const resolution=libraryInterpret(transcript,allFoods);
    if(resolution.status==='matched'){setItems(resolution.items);setGrams(resolution.items.map(v=>numberText(gramsToMeasured(v.grams,
     foodMeasureUnit(v.food),v.food.gramsPerMl))));setScreen('review');}
    else{setScreen('search');setMessage(resolution.status==='ambiguous'?'Choose the closest match in the library.':'No reliable library match. Refine the search or add manually.');}
   }}/>
 </Context.Provider>;
}