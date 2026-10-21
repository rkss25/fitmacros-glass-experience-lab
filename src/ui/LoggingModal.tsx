import React,{createContext,useCallback,useContext,useEffect,useMemo,useState} from 'react';
import {Animated,KeyboardAvoidingView,Modal,PanResponder,Platform,Pressable,ScrollView,Text,TextInput,View,useWindowDimensions} from 'react-native';
import {Mic,Plus,ScanBarcode,Search,X} from 'lucide-react-native';
import {useRouter} from 'expo-router';
import {useDemo} from '../data/demo';
import {foodCatalog} from '../data/catalog';
import {dateKey,findByBarcode,makeEntry,makeNutrients,searchFoods} from '../domain/logic';
import type {Food,Meal} from '../domain/types';
import {libraryInterpret,suggestedFoods,type ResolvedFood} from '../domain/smartLog';
import {NutrientStrip} from './NutrientIcons';
import {colors,spacing,radii} from './tokens';
import {CameraCapture} from './CameraCapture';
import {VoiceRecorderModal} from './VoiceRecorderModal';
import {isDesktopExperience} from './platformLayout';
import {ModalHeaderBlur} from './HeaderChrome';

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
 return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
  style={{width:44,height:44,borderRadius:22,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'}}>{children}</Pressable>;
}
export function LoggingProvider({children}:{children:React.ReactNode}){
 const router=useRouter(),{state,addEntry}=useDemo(),{width,height}=useWindowDimensions();
 const [keyboardInset,setKeyboardInset]=useState(0);
 const [sheetOffset]=useState(()=>new Animated.Value(300));
 const [dragOffset]=useState(()=>new Animated.Value(0));
 const [scrollAtTop,setScrollAtTop]=useState(true);
 const [open,setOpen]=useState(false),[screen,setScreen]=useState<Source>('suggestions');
 const [day,setDay]=useState(dateKey()),[meal,setMeal]=useState<Meal>('Breakfast');
 const [query,setQuery]=useState(''),[tab,setTab]=useState<LibraryTab>('fitmacros');
 const [items,setItems]=useState<ResolvedFood[]>([]),[grams,setGrams]=useState<string[]>([]);
 const [barcode,setBarcode]=useState(''),[message,setMessage]=useState('');
 const [voiceText,setVoiceText]=useState(''),[listening,setListening]=useState(false);
 const [voiceOpen,setVoiceOpen]=useState(false),[inputFocused,setInputFocused]=useState(false);
 const [recognizer,setRecognizer]=useState<{stop:()=>void}|null>(null);
 useEffect(()=>{if(open)Animated.spring(sheetOffset,{toValue:0,useNativeDriver:true,friction:10,tension:90}).start();else sheetOffset.setValue(300);},[open,sheetOffset]);
 useEffect(()=>{
  if(Platform.OS!=='web'||typeof window==='undefined'||!window.visualViewport)return;
  const viewport=window.visualViewport;
  const measure=()=>setKeyboardInset(Math.max(0,Math.round(window.innerHeight-viewport.height-viewport.offsetTop)));
  viewport.addEventListener('resize',measure);viewport.addEventListener('scroll',measure);
  return ()=>{viewport.removeEventListener('resize',measure);viewport.removeEventListener('scroll',measure);};
 },[]);
 const allFoods=useMemo(()=>[...(state.userFoods??[]),...foodCatalog],[state.userFoods]);
 const matching=useMemo(()=>tab==='mine'?(state.userFoods??[]):foodCatalog,[tab,state.userFoods]);
 const suggestions=useMemo(()=>suggestedFoods(allFoods,state.entries.slice(-20).reverse().map(e=>e.foodId),meal),[allFoods,meal,state.entries]);
 const results=useMemo(()=>searchFoods(matching,query,35),[matching,query]);
 const closeVoice=useCallback(()=>{recognizer?.stop();setRecognizer(null);setListening(false);setVoiceOpen(false);},[recognizer]);
 const hide=useCallback(()=>{closeVoice();setOpen(false);setMessage('');},[closeVoice]);
 const swipe=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponderCapture:(_,g)=>g.dy>17&&Math.abs(g.dy)>Math.abs(g.dx)*1.3&&scrollAtTop,
  onPanResponderMove:(_,g)=>dragOffset.setValue(Math.max(0,g.dy)),
  onPanResponderRelease:(_,g)=>{
   if(g.dy>125||g.vy>1.2){hide();return;}
   Animated.spring(dragOffset,{toValue:0,useNativeDriver:true}).start();
  },
  onPanResponderTerminate:()=>Animated.spring(dragOffset,{toValue:0,useNativeDriver:true}).start()
 }),[dragOffset,hide,scrollAtTop]);
 const start=(input:Start={})=>{
  setDay(input.day??dateKey());setMeal(input.meal??fallbackMeal());
  setScreen('suggestions');setQuery('');setTab('fitmacros');setItems([]);setGrams([]);
  setMessage('');setBarcode('');setVoiceOpen(false);dragOffset.setValue(0);setScrollAtTop(true);setOpen(true);
 };
 const select=(food:Food,amount=100)=>{setItems([{food,grams:amount,source:'library',phrase:food.name}]);setGrams([String(amount)]);setScreen('review');setMessage('');};
 const interpret=()=>{
  if(!query.trim())return;
  const result=libraryInterpret(query,allFoods);
  if(result.status==='matched'){setItems(result.items);setGrams(result.items.map(v=>String(v.grams)));setScreen('review');setMessage('Matched using your food libraries. Review portions before saving.');}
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
  const amounts=grams.map(Number);
  if(amounts.some(v=>!Number.isFinite(v)||v<=0||v>5000)){setMessage('Serving must be between 1 and 5000 g.');return;}
  items.forEach((part,i)=>addEntry(makeEntry(part.food,amounts[i]!,meal,day,'log-'+Date.now()+'-'+i+'-'+Math.random().toString(36).slice(2),Date.now()+i)));
  hide();router.replace({pathname:'/today',params:{day}});
 };
 return <Context.Provider value={{open:start,close:hide,isOpen:open}}>{children}
  <Modal visible={open} animationType="fade" transparent onRequestClose={hide}>
   <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined}
    style={{flex:1,backgroundColor:'rgba(0,0,0,.31)',justifyContent:'flex-end',paddingBottom:keyboardInset}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Dismiss logging" onPress={hide} style={{flex:1}}/>
    <Animated.View {...swipe.panHandlers} style={{alignSelf:'center',width:'100%',maxWidth:isDesktopExperience(Platform.OS,width)?760:640,
     height:Math.min(680,screen==='suggestions'?535:710,Math.max(280,height-keyboardInset-28)),transform:[{translateY:Animated.add(sheetOffset,dragOffset)}],
     maxHeight:'93%',backgroundColor:colors.canvas,borderRadius:radii.sheet,overflow:'hidden',
     paddingHorizontal:spacing.screen,paddingTop:spacing.md,paddingBottom:spacing.xl,gap:spacing.md}}>

     <ModalHeaderBlur height={80}/>
     <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',
      minHeight:49,zIndex:1}}>
      <Text style={{fontSize:23,fontWeight:'600',color:colors.ink}}>
       {screen==='review'?'Confirm Food':screen==='photo'?'Photo Log':screen==='barcode'?'Barcode Scan':screen==='search'?'Search or Ask':''}
      </Text>
      <GlassButton label="Close logging modal" onPress={hide}><X size={22} color={colors.ink}/></GlassButton>
     </View>
     {screen==='review'?<ScrollView onScroll={e=>{const atTop=e.nativeEvent.contentOffset.y<=1;setScrollAtTop(prev=>prev===atTop?prev:atTop)}} scrollEventThrottle={16} keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:13,paddingBottom:30}}>
      <Text style={{fontSize:13,color:colors.muted}}>Review portions and meal category before saving.</Text>
      {items.map((part,i)=><View key={part.food.id+'-'+i} style={{backgroundColor:'#FFFFFF',borderRadius:20,padding:14,gap:9}}>
       <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>{part.food.name}</Text>
       <Text style={{fontSize:11,color:colors.muted}}>Source: {part.food.source}</Text>
       <View style={{flexDirection:'row',alignItems:'center',gap:7}}>
        <Text style={{fontSize:13,color:colors.muted}}>Serving (g)</Text>
        <TextInput accessibilityLabel={'Serving size for '+part.food.name} keyboardType="decimal-pad"
         value={grams[i]??'100'} onChangeText={v=>setGrams(a=>a.map((old,j)=>j===i?v:old))}
         style={{backgroundColor:'#F3F5F3',flex:1,minHeight:45,borderRadius:16,textAlign:'center',fontSize:17,color:colors.ink}}/>
       </View>
       <NutrientStrip nutrients={makeNutrients(part.food,Math.max(0,Number(grams[i]??100)||0))}/>
      </View>)}
      <Text style={{fontSize:14,fontWeight:'600',color:colors.ink}}>Meal category</Text>
      <View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>
       {meals.map(m=><Pressable key={m} accessibilityRole="button" accessibilityLabel={'Choose '+m} onPress={()=>setMeal(m)}
        style={{paddingHorizontal:13,minHeight:42,justifyContent:'center',borderRadius:24,backgroundColor:meal===m?'#DFF5E6':'#FFFFFF'}}>
        <Text style={{color:meal===m?colors.accent:colors.ink,fontSize:13}}>{m}</Text>
       </Pressable>)}
      </View>
      <Text style={{fontSize:12,color:colors.muted}}>Date: {day} · USDA and user-library values are scaled to the selected portions.</Text>
      <Pressable testID="logging-confirm-save" accessibilityRole="button" accessibilityLabel="Confirm food log" onPress={save}
       style={{backgroundColor:colors.accent,borderRadius:25,minHeight:51,alignItems:'center',justifyContent:'center'}}>
       <Text style={{color:'#FFFFFF',fontSize:16,fontWeight:'600'}}>Confirm & Save</Text>
      </Pressable>
     </ScrollView>:screen==='photo'||screen==='barcode'?<View style={{flex:1,gap:9}}>
      <CameraCapture key={screen} mode={screen} onPhoto={()=>{setMessage('Photo captured. AI image nutrition analysis is not connected; use Search or Manual to log this meal.');}}
       onMessage={setMessage} onBarcode={code=>{setBarcode(code);const found=findByBarcode(allFoods,code);
        if(found)select(found);else setMessage('Barcode '+code+' is not in the verified offline library.');}}/>
      {screen==='barcode'&&<View style={{flexDirection:'row',gap:7}}>
       <TextInput accessibilityLabel="Barcode number" placeholder="Enter UPC / EAN" value={barcode} onChangeText={setBarcode}
        keyboardType="number-pad" style={{flex:1,minHeight:46,borderRadius:20,backgroundColor:'#FFFFFF',paddingHorizontal:15,fontSize:15,color:colors.ink}}/>
       <Pressable accessibilityRole="button" accessibilityLabel="Look up barcode" onPress={()=>{
        const found=findByBarcode(allFoods,barcode);if(found)select(found);else setMessage('No verified barcode match in this demo.');
       }} style={{minWidth:85,minHeight:46,backgroundColor:colors.accent,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
        <Text style={{color:'#FFFFFF'}}>Look up</Text>
       </Pressable>
      </View>}
      <View style={{flexDirection:'row',gap:9}}>
       <Pressable accessibilityRole="button" accessibilityLabel="Switch to photo camera" onPress={()=>setScreen('photo')}
        style={{flex:1,minHeight:44,borderRadius:23,backgroundColor:screen==='photo'?'#DDF3E5':'#FFFFFF',justifyContent:'center',alignItems:'center'}}>
        <Text style={{color:colors.ink}}>Photo</Text>
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel="Switch to barcode camera" onPress={()=>setScreen('barcode')}
        style={{flex:1,minHeight:44,borderRadius:23,backgroundColor:screen==='barcode'?'#DDF3E5':'#FFFFFF',justifyContent:'center',alignItems:'center'}}>
        <Text style={{color:colors.ink}}>Barcode</Text>
       </Pressable>
      </View>
     </View>:screen==='suggestions'?<View style={{flex:1,justifyContent:'space-between'}}>
      <View style={{gap:13}}>
       <Text style={{fontSize:16,fontWeight:'500',color:colors.ink}}>Suggested searches</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
        {suggestions.slice(0,6).map(food=><Pressable key={food.id} accessibilityRole="button" accessibilityLabel={'Suggest '+food.name}
         onPress={()=>{setQuery(food.name);setScreen('search');}} style={{width:'31%',flexDirection:'row',gap:4,backgroundColor:'#FFFFFF',borderRadius:23,minHeight:45,
          paddingHorizontal:7,alignItems:'center',justifyContent:'center'}}>
         <Search size={13} color={colors.accent}/><Text numberOfLines={1} style={{fontSize:12,color:colors.ink}}>{food.name}</Text>
        </Pressable>)}
       </View>
       <Pressable accessibilityRole="button" accessibilityLabel="Manual Log" onPress={()=>{hide();router.push({pathname:'/manual',params:{day,meal}});}}
        style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7,minHeight:45,alignSelf:'flex-start',borderRadius:24,backgroundColor:'#FFFFFF',paddingHorizontal:15}}>
        <Plus size={17} color={colors.accent}/><Text style={{fontSize:14,color:colors.ink}}>Manual</Text>
       </Pressable>
       
      </View>
     </View>:<View style={{flex:1,gap:10}}>
      <View style={{flexDirection:'row',gap:7}}>
       {(['fitmacros','mine'] as LibraryTab[]).map(t=><Pressable key={t} accessibilityRole="button"
        accessibilityLabel={t==='mine'?'My Library':'fitmacros Library'} onPress={()=>setTab(t)}
        style={{minHeight:42,paddingHorizontal:15,borderRadius:23,backgroundColor:tab===t?'#E3F7E8':'#FFFFFF',justifyContent:'center'}}>
        <Text style={{color:tab===t?colors.accent:colors.ink}}>{t==='mine'?'My Library':'fitmacros Library'}</Text>
       </Pressable>)}
      </View>
      <ScrollView onScroll={e=>{const atTop=e.nativeEvent.contentOffset.y<=1;setScrollAtTop(prev=>prev===atTop?prev:atTop)}} scrollEventThrottle={16} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
       {results.slice(0,24).map(food=><Pressable key={food.id} accessibilityRole="button" accessibilityLabel={'Choose '+food.name}
        onPress={()=>select(food)} style={{padding:12,minHeight:60,backgroundColor:'#FFFFFF',
         marginBottom:6,borderRadius:17,justifyContent:'center',gap:4}}>
        <Text numberOfLines={1} style={{fontSize:14,color:colors.ink}}>{food.name}</Text>
        <NutrientStrip nutrients={food.per100}/>
       </Pressable>)}
       {tab==='mine'&&!results.length&&<Text style={{color:colors.muted,padding:15}}>Your saved custom foods will appear here. Use Manual Log to create one.</Text>}
      </ScrollView>
     </View>}
     {message?<Text accessibilityRole="alert" style={{fontSize:12,color:message.startsWith('Matched')?colors.accent:colors.danger,lineHeight:17}}>{message}</Text>:null}
     {(screen==='suggestions'||screen==='search')&&<View style={{flexDirection:'row',alignItems:'center',gap:8}}>
      <View style={{flex:1,minHeight:52,borderRadius:26,backgroundColor:'#FFFFFF',
        borderWidth:inputFocused?1:0,borderColor:colors.accent,
       flexDirection:'row',alignItems:'center',gap:7,paddingLeft:13,paddingRight:8}}>
       <Search size={19} color={colors.ink}/>
       <TextInput accessibilityLabel="Search or Ask food" placeholder="Search or Ask" placeholderTextColor="#777F79"
        value={query} onFocus={()=>setInputFocused(true)} onBlur={()=>setInputFocused(false)}
         onChangeText={text=>{setQuery(text);if(text)setScreen('search');}}
        style={{flex:1,minWidth:0,height:49,color:colors.ink,fontSize:15,
          ...(Platform.OS==='web'?({outlineWidth:0} as object):{})}}/>
       {!!query.trim()&&<Pressable accessibilityRole="button" accessibilityLabel="Ask to interpret food" onPress={interpret}
        style={{backgroundColor:'#E0F5E7',borderRadius:19,paddingHorizontal:11,height:36,justifyContent:'center'}}>
        <Text style={{fontWeight:'600',color:colors.accent,fontSize:12}}>Ask</Text>
       </Pressable>}
       <Pressable accessibilityRole="button" accessibilityLabel="Voice Log"
        onPress={()=>{setVoiceOpen(true);startVoice();}} style={{width:44,height:44,alignItems:'center',justifyContent:'center'}}>
        <Mic size={21} color={colors.ink}/>
       </Pressable>
      </View>
      <GlassButton label="Scan food or barcode" onPress={()=>setScreen('photo')}><ScanBarcode size={22} color={colors.ink}/></GlassButton>
     </View>}
    </Animated.View>
   </KeyboardAvoidingView>
  </Modal>
  <VoiceRecorderModal visible={voiceOpen&&open} listening={listening} transcript={voiceText}
   error={message.startsWith('Microphone')||message.startsWith('This browser')||message.startsWith('Voice transcription')?message:''}
   onRestart={startVoice} onClose={closeVoice} onUse={()=>{
    closeVoice();const transcript=voiceText.trim();setQuery(transcript);const resolution=libraryInterpret(transcript,allFoods);
    if(resolution.status==='matched'){setItems(resolution.items);setGrams(resolution.items.map(v=>String(v.grams)));setScreen('review');}
    else{setScreen('search');setMessage(resolution.status==='ambiguous'?'Choose the closest match in the library.':'No reliable library match. Refine the search or add manually.');}
   }}/>
 </Context.Provider>;
}