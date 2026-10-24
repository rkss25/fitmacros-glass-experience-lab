import React,{createContext,useCallback,useContext,useMemo,useState} from 'react';
import {Platform,Pressable,ScrollView,Text,TextInput,View} from 'react-native';
import {Mic,Plus,ScanBarcode,Search} from 'lucide-react-native';
import {useRouter} from 'expo-router';
import {useDemo} from '../data/demo';
import {foodCatalog} from '../data/catalog';
import {dateKey,findByBarcode,makeEntry,makeNutrients,searchFoods} from '../domain/logic';
import {defaultLogAmount,foodMeasureUnit,gramsToMeasured,measuredToGrams,numberText} from '../domain/servingAmount';
import type {Food,Meal} from '../domain/types';
import {libraryInterpret,suggestedFoods,type ResolvedFood} from '../domain/smartLog';
import {NutrientStrip} from './NutrientIcons';
import {fixedModalCardFill,colors,searchFieldFill,flatSelectionColor} from './tokens';
import {pressFeedback} from './interactionMotion';
import {FullscreenCamera} from './FullscreenCamera';
import {VoiceRecorderModal} from './VoiceRecorderModal';
import {FixedModal} from './ModalPresentation';
import {GlassControl} from './GlassSurface';

type SpeechRecognizer={
 lang:string;interimResults:boolean;continuous:boolean;
 onresult:((event:{results:ArrayLike<{0:{transcript:string}}>})=>void)|null;
 onerror:((event:{error:string})=>void)|null;
 onend:(()=>void)|null;start:()=>void;stop:()=>void;
};
type Source='suggestions'|'search'|'barcode'|'photo'|'review';
type LibraryTab='fitmacros'|'mine';
type Start={day?:string;meal?:Meal};
type LoggingContextType={open:(start?:Start)=>void;close:()=>void;isOpen:boolean};
const Context=createContext<LoggingContextType|null>(null);
export function useLogging(){const ctx=useContext(Context);if(!ctx)throw Error('LoggingProvider missing');return ctx;}
const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const fallbackMeal=():Meal=>{const h=new Date().getHours();return h<11?'Breakfast':h<16?'Lunch':h<21?'Dinner':'Snack';};
function GlassButton({label,children,onPress}:{label:string;children:React.ReactNode;onPress:()=>void}){
 return <GlassControl label={label} onPress={onPress} style={{width:44,height:44}}>
  {children}
 </GlassControl>;
}
export function LoggingProvider({children}:{children:React.ReactNode}){
 const router=useRouter(),{state,addEntry}=useDemo();
 const [open,setOpen]=useState(false),[screen,setScreen]=useState<Source>('suggestions');
 const [day,setDay]=useState(dateKey()),[meal,setMeal]=useState<Meal>('Breakfast');
 const [query,setQuery]=useState(''),[tab,setTab]=useState<LibraryTab>('fitmacros');
 const [items,setItems]=useState<ResolvedFood[]>([]),[grams,setGrams]=useState<string[]>([]);
 const [barcode,setBarcode]=useState(''),[message,setMessage]=useState('');
 const [voiceText,setVoiceText]=useState(''),[listening,setListening]=useState(false);
 const [voiceOpen,setVoiceOpen]=useState(false),[inputFocused,setInputFocused]=useState(false);
 const [recognizer,setRecognizer]=useState<{stop:()=>void}|null>(null);
 const allFoods=useMemo(()=>[...(state.userFoods??[]),...foodCatalog],[state.userFoods]);
 const matching=useMemo(()=>tab==='mine'?(state.userFoods??[]):foodCatalog,[tab,state.userFoods]);
 const suggestions=useMemo(()=>suggestedFoods(allFoods,state.entries.slice(-20).reverse().map(e=>e.foodId),meal),[allFoods,meal,state.entries]);
 const results=useMemo(()=>searchFoods(matching,query,35),[matching,query]);
 const closeVoice=useCallback(()=>{recognizer?.stop();setRecognizer(null);setListening(false);setVoiceOpen(false);},[recognizer]);
 const hide=useCallback(()=>{closeVoice();setOpen(false);setMessage('');},[closeVoice]);
 const start=(input:Start={})=>{
  setDay(input.day??dateKey());setMeal(input.meal??fallbackMeal());
  setScreen('suggestions');setQuery('');setTab('fitmacros');setItems([]);setGrams([]);
  setMessage('');setBarcode('');setVoiceOpen(false);setOpen(true);
 };
 const select=(food:Food)=>{const amount=defaultLogAmount(food),mass=measuredToGrams(amount,foodMeasureUnit(food),food.gramsPerMl);
  if(!Number.isFinite(mass)){setMessage('This food needs verified density before volume logging.');return;}
  setItems([{food,grams:mass,source:'library',phrase:food.name}]);setGrams([String(amount)]);setScreen('review');setMessage('');};
 const interpret=()=>{
  if(!query.trim())return;
  const result=libraryInterpret(query,allFoods);
  if(result.status==='matched'){setItems(result.items);setGrams(result.items.map(v=>numberText(gramsToMeasured(v.grams,
   foodMeasureUnit(v.food),v.food.gramsPerMl))));setScreen('review');setMessage('Matched using your food libraries. Review portions before saving.');}
  else if(result.status==='ambiguous'){setScreen('search');setMessage('Several foods may match. Choose the most accurate entry from the library.');}
  else{setScreen('search');setMessage('A reliable library match was not found. AI nutrition estimation is not connected in this Lab; refine the search or use Manual Log.');}
 };
 const startVoice=()=>{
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
 const save=()=>{
  if(!items.length)return;
  const amounts=grams.map((value,i)=>measuredToGrams(Number(value),foodMeasureUnit(items[i]!.food),items[i]!.food.gramsPerMl));
  if(amounts.some((v,i)=>grams[i]?.trim()===''||!Number.isFinite(v)||v<=0||v>5000)){
   setMessage('Enter a valid weight or volume (up to 5000 g equivalent).');return;
  }
  items.forEach((part,i)=>addEntry(makeEntry(part.food,amounts[i]!,meal,day,'log-'+Date.now()+'-'+i+'-'+Math.random().toString(36).slice(2),Date.now()+i)));
  hide();router.replace({pathname:'/today',params:{day}});
 };
 return <Context.Provider value={{open:start,close:hide,isOpen:open}}>{children}
  <FixedModal visible={open&&screen!=='photo'&&screen!=='barcode'}
   title={screen==='review'?'Confirm Food':screen==='search'?'Search or Ask':'Log Food'}
   onClose={hide} onConfirm={screen==='review'?save:undefined}
   dirty={screen==='review'||query.trim().length>0||screen==='search'}
   scrollContent={false} testID="logging-fixed-modal">
     {screen==='review'?<ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:13,paddingBottom:30}}>
      <Text style={{fontSize:13,color:colors.muted}}>Review portions and meal category before saving.</Text>
      {items.map((part,i)=><View key={part.food.id+'-'+i} style={{backgroundColor:fixedModalCardFill,borderRadius:20,padding:14,gap:9}}>
       <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>{part.food.name}</Text>
       <Text style={{fontSize:11,color:colors.muted}}>Source: {part.food.source}</Text>
       <View style={{flexDirection:'row',alignItems:'center',gap:7}}>
        <Text style={{fontSize:13,color:colors.muted}}>{foodMeasureUnit(part.food)==='mL'?'Volume (mL)':'Weight (g)'}</Text>
        <TextInput accessibilityLabel={(foodMeasureUnit(part.food)==='mL'?'Volume (mL)':'Weight (g)')+' for '+part.food.name} keyboardType="decimal-pad"
         value={grams[i]??String(defaultLogAmount(part.food))} onChangeText={v=>setGrams(a=>a.map((old,j)=>j===i?v:old))}
         style={{backgroundColor:searchFieldFill,flex:1,minHeight:45,borderRadius:16,textAlign:'center',fontSize:17,color:colors.ink}}/>
       </View>
       <NutrientStrip nutrients={makeNutrients(part.food,Math.max(0,measuredToGrams(
        Number(grams[i]??defaultLogAmount(part.food)),foodMeasureUnit(part.food),part.food.gramsPerMl)||0))}/>
      </View>)}
      <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>Meal category</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>
       {meals.map(m=><Pressable key={m} accessibilityRole="button" accessibilityLabel={'Choose '+m} onPress={()=>setMeal(m)}
        style={({pressed})=>[{paddingHorizontal:13,minHeight:42,justifyContent:'center',borderRadius:24,backgroundColor:meal===m?'#DFF5E6':'#FFFFFF'},pressFeedback(pressed,'selection')]}>
        <Text style={{color:meal===m?colors.accent:colors.ink,fontSize:13}}>{m}</Text>
       </Pressable>)}
      </View>
      <Text style={{fontSize:12,color:colors.muted}}>Date: {day} · USDA and user-library values are scaled to the selected portions.</Text>
      <Pressable testID="logging-confirm-save" accessibilityRole="button" accessibilityLabel="Confirm food log" onPress={save}
       style={({pressed})=>[{backgroundColor:colors.accent,borderRadius:25,minHeight:51,alignItems:'center',justifyContent:'center'},pressFeedback(pressed,'control')]}>
       <Text style={{color:'#FFFFFF',fontSize:16,fontWeight:'600'}}>Confirm & Save</Text>
      </Pressable>
     </ScrollView>:screen==='suggestions'?<View style={{flex:1,justifyContent:'space-between'}}>
      <View style={{gap:13}}>
       <Text style={{fontSize:16,fontWeight:'500',color:colors.ink}}>Suggested searches</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
        {suggestions.slice(0,6).map(food=><Pressable key={food.id} accessibilityRole="button" accessibilityLabel={'Suggest '+food.name}
         onPress={()=>{setQuery(food.name);setScreen('search');}} style={({pressed})=>[{width:'31%',flexDirection:'row',gap:4,backgroundColor:colors.paper,borderRadius:23,minHeight:45,paddingHorizontal:7,alignItems:'center',justifyContent:'center'},pressFeedback(pressed,'selection')]}>
         <Search size={13} color={colors.accent}/><Text numberOfLines={1} style={{fontSize:12,color:colors.ink}}>{food.name}</Text>
        </Pressable>)}
       </View>
       <Pressable accessibilityRole="button" accessibilityLabel="Manual Log" onPress={()=>{hide();router.push({pathname:'/manual',params:{day,meal}});}}
        style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7,minHeight:45,alignSelf:'flex-start',borderRadius:24,backgroundColor:colors.paper,paddingHorizontal:15}}>
        <Plus size={17} color={colors.accent}/><Text style={{fontSize:14,color:colors.ink}}>Manual</Text>
       </Pressable>
       
      </View>
     </View>:<View style={{flex:1,gap:10}}>
      <View style={{flexDirection:'row',gap:7}}>
       {(['fitmacros','mine'] as LibraryTab[]).map(t=><Pressable key={t} accessibilityRole="button"
        accessibilityLabel={t==='mine'?'My Library':'fitmacros Library'} onPress={()=>setTab(t)}
        style={({pressed})=>[{minHeight:42,paddingHorizontal:15,borderRadius:23,backgroundColor:tab===t?'#E3F7E8':'#FFFFFF',justifyContent:'center'},pressFeedback(pressed,'selection')]}>
        <Text style={{color:tab===t?colors.accent:colors.ink}}>{t==='mine'?'My Library':'fitmacros Library'}</Text>
       </Pressable>)}
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
       {results.slice(0,24).map(food=><Pressable key={food.id} accessibilityRole="button" accessibilityLabel={'Choose '+food.name}
        onPress={()=>select(food)} style={({pressed})=>[{padding:12,minHeight:60,backgroundColor:fixedModalCardFill,marginBottom:6,borderRadius:17,justifyContent:'center',gap:4},pressFeedback(pressed,'row')]}>
        <Text numberOfLines={1} style={{fontSize:14,color:colors.ink}}>{food.name}</Text>
        {food.curated&&<Text style={{fontSize:11,color:colors.muted}}>
         Raw · Default {defaultLogAmount(food)} {foodMeasureUnit(food)}
        </Text>}
        <NutrientStrip nutrients={makeNutrients(food,measuredToGrams(
         defaultLogAmount(food),foodMeasureUnit(food),food.gramsPerMl))}/>
       </Pressable>)}
       {tab==='mine'&&!results.length&&<Text style={{color:colors.muted,padding:15}}>Your saved custom foods will appear here. Use Manual Log to create one.</Text>}
      </ScrollView>
     </View>}
     {message?<Text accessibilityRole="alert" style={{fontSize:12,color:message.startsWith('Matched')?colors.accent:colors.danger,lineHeight:17}}>{message}</Text>:null}
     {(screen==='suggestions'||screen==='search')&&<View style={{flexDirection:'row',alignItems:'center',gap:8}}>
      <View style={{flex:1,minHeight:52,borderRadius:26,backgroundColor:colors.paper,
        borderWidth:inputFocused?1:0,borderColor:colors.accent,
       flexDirection:'row',alignItems:'center',gap:7,paddingLeft:13,paddingRight:8}}>
       <Search size={19} color={colors.ink}/>
       <TextInput accessibilityLabel="Search or Ask food" placeholder="Search or Ask" placeholderTextColor={colors.muted}
        value={query} onFocus={()=>setInputFocused(true)} onBlur={()=>setInputFocused(false)}
         onChangeText={text=>{setQuery(text);if(text)setScreen('search');}}
        style={{flex:1,minWidth:0,height:49,color:colors.ink,fontSize:15,
          ...(Platform.OS==='web'?({outlineWidth:0} as object):{})}}/>
       {!!query.trim()&&<Pressable accessibilityRole="button" accessibilityLabel="Ask to interpret food" onPress={interpret}
        style={{backgroundColor:flatSelectionColor,borderRadius:19,paddingHorizontal:11,height:36,justifyContent:'center'}}>
        <Text style={{fontWeight:'600',color:colors.accent,fontSize:12}}>Ask</Text>
       </Pressable>}
       <Pressable accessibilityRole="button" accessibilityLabel="Voice Log"
        onPress={()=>{setVoiceOpen(true);startVoice();}} style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
        <Mic size={21} color={colors.ink}/>
       </Pressable>
      </View>
      <GlassButton label="Scan food or barcode" onPress={()=>setScreen('photo')}><ScanBarcode size={22} color={colors.ink}/></GlassButton>
     </View>}
  </FixedModal>
  <FullscreenCamera visible={open&&(screen==='photo'||screen==='barcode')}
   mode={screen==='barcode'?'barcode':'photo'}
   onClose={()=>setScreen(query.trim()?'search':'suggestions')}
   onModeChange={setScreen} onMessage={setMessage}
   barcode={barcode} onBarcodeChange={setBarcode}
   onBarcodeLookup={()=>{const found=findByBarcode(allFoods,barcode);
    if(found)select(found);else setMessage('No verified barcode match in this demo.');}}
   onPhoto={()=>setMessage('Photo captured. AI image nutrition analysis is not connected; use Search or Manual to log this meal.')}
   onBarcode={code=>{setBarcode(code);const found=findByBarcode(allFoods,code);
    if(found)select(found);else setMessage('Barcode '+code+' is not in the verified offline library.');}}/>
  <VoiceRecorderModal visible={voiceOpen&&open} listening={listening} transcript={voiceText}
   error={message.startsWith('Microphone')||message.startsWith('This browser')||message.startsWith('Voice transcription')?message:''}
   onRestart={startVoice} onClose={closeVoice} onUse={()=>{
    closeVoice();const transcript=voiceText.trim();setQuery(transcript);const resolution=libraryInterpret(transcript,allFoods);
    if(resolution.status==='matched'){setItems(resolution.items);setGrams(resolution.items.map(v=>numberText(gramsToMeasured(v.grams,
     foodMeasureUnit(v.food),v.food.gramsPerMl))));setScreen('review');}
    else{setScreen('search');setMessage(resolution.status==='ambiguous'?'Choose the closest match in the library.':'No reliable library match. Refine the search or add manually.');}
   }}/>
 </Context.Provider>;
}