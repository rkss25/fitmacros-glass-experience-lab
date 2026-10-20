import React,{createContext,useContext,useMemo,useState} from 'react';
import {Modal,Platform,Pressable,ScrollView,Text,TextInput,View} from 'react-native';
import {Camera,ChevronRight,ImagePlus,Mic,Plus,RefreshCw,ScanBarcode,Search,Sparkles,Flashlight, X} from 'lucide-react-native';
import {useRouter} from 'expo-router';
import {useDemo} from '../data/demo';
import {foodCatalog} from '../data/catalog';
import {dateKey,findByBarcode,makeEntry,makeNutrients,searchFoods} from '../domain/logic';
import type {Food,Meal} from '../domain/types';
import {libraryInterpret,suggestedFoods,type ResolvedFood} from '../domain/smartLog';
import {NutrientStrip} from './NutrientIcons';
import {colors} from './tokens';

type SpeechRecognizer={
 lang:string;interimResults:boolean;continuous:boolean;
 onresult:((event:{results:ArrayLike<{0:{transcript:string}}>})=>void)|null;
 onerror:((event:{error:string})=>void)|null;
 onend:(()=>void)|null;start:()=>void;stop:()=>void;
};
type Source='suggestions'|'search'|'barcode'|'photo'|'voice'|'review';
type LibraryTab='fitmacros'|'mine';
type Start={day?:string;meal?:Meal};
type LoggingContextType={open:(start?:Start)=>void;close:()=>void;isOpen:boolean};
const Context=createContext<LoggingContextType|null>(null);
export function useLogging(){const ctx=useContext(Context);if(!ctx)throw Error('LoggingProvider missing');return ctx;}
const meals:Meal[]=['Breakfast','Lunch','Dinner','Snack'];
const fallbackMeal=():Meal=>{const h=new Date().getHours();return h<11?'Breakfast':h<16?'Lunch':h<21?'Dinner':'Snack';};
function webMedia(kind:'photo'|'barcode',done:(file:File)=>void,library=false){
 if(Platform.OS!=='web'||typeof document==='undefined')return false;
 const input=document.createElement('input');input.type='file';input.accept='image/*';
 if(!library)input.capture='environment';
 input.style.display='none';document.body.appendChild(input);
 input.onchange=()=>{const file=input.files?.[0];if(file)done(file);input.remove();};
 input.oncancel=()=>input.remove();input.click();return true;
}
async function detectBarcode(file:File):Promise<string|null>{
 const Scanner=(window as unknown as {BarcodeDetector?:new(opts:{formats:string[]})=>{detect:(image:ImageBitmap)=>Promise<{rawValue:string}[]>}}).BarcodeDetector;
 if(!Scanner||typeof createImageBitmap==='undefined')return null;
 const bitmap=await createImageBitmap(file);
 try{const codes=await new Scanner({formats:['ean_13','ean_8','upc_a','upc_e']}).detect(bitmap);
  return codes[0]?.rawValue??null;
 }finally{bitmap.close();}
}
function GlassButton({label,children,onPress}:{label:string;children:React.ReactNode;onPress:()=>void}){
 return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
  style={{width:43,height:43,borderRadius:22,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'}}>{children}</Pressable>;
}
export function LoggingProvider({children}:{children:React.ReactNode}){
 const router=useRouter(),{state,addEntry}=useDemo();
 const [open,setOpen]=useState(false),[screen,setScreen]=useState<Source>('suggestions');
 const [day,setDay]=useState(dateKey()),[meal,setMeal]=useState<Meal>('Breakfast');
 const [query,setQuery]=useState(''),[tab,setTab]=useState<LibraryTab>('fitmacros');
 const [items,setItems]=useState<ResolvedFood[]>([]),[grams,setGrams]=useState<string[]>([]);
 const [barcode,setBarcode]=useState(''),[message,setMessage]=useState('');
 const [voiceText,setVoiceText]=useState(''),[listening,setListening]=useState(false);
 const [recognizer,setRecognizer]=useState<{stop:()=>void}|null>(null);
 const [photo,setPhoto]=useState<string|null>(null);
 const allFoods=useMemo(()=>[...(state.userFoods??[]),...foodCatalog],[state.userFoods]);
 const matching=useMemo(()=>tab==='mine'?(state.userFoods??[]):foodCatalog,[tab,state.userFoods]);
 const suggestions=useMemo(()=>suggestedFoods(allFoods,state.entries.slice(-20).reverse().map(e=>e.foodId),meal),[allFoods,meal,state.entries]);
 const results=useMemo(()=>searchFoods(matching,query,35),[matching,query]);
 const hide=()=>{setOpen(false);recognizer?.stop();setRecognizer(null);setListening(false);setMessage('');};
 const start=(input:Start={})=>{
  setDay(input.day??dateKey());setMeal(input.meal??fallbackMeal());
  setScreen('suggestions');setQuery('');setTab('fitmacros');setItems([]);setGrams([]);
  setMessage('');setPhoto(null);setBarcode('');setOpen(true);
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
  if(Platform.OS!=='web'||typeof window==='undefined'){setMessage('Speech recognition is not yet connected on this platform. Text search remains available.');return;}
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
 const media=(kind:'photo'|'barcode',gallery=false)=>{
  setScreen(kind);setMessage('');
  const ok=webMedia(kind,file=>{
   if(kind==='photo'){setPhoto(file.name);setMessage('Photo selected. Image interpretation is not connected in this Lab. You can search its foods or enter them manually.');return;}
   void detectBarcode(file).then(code=>{
    if(!code){setMessage('Barcode decoding is not supported by this browser or no barcode was found. Enter the code below.');return;}
    setBarcode(code);const found=findByBarcode(allFoods,code);
    if(found)select(found);else setMessage('Barcode '+code+' is not in the verified offline library.');
   }).catch(()=>setMessage('Could not decode this barcode. Enter the number below.'));
  },gallery);
  if(!ok)setMessage('Device camera integration is not connected in this Lab. Use food search or manual entry.');
 };
 const save=()=>{
  if(!items.length)return;
  const amounts=grams.map(Number);
  if(amounts.some(v=>!Number.isFinite(v)||v<=0||v>5000)){setMessage('Serving must be between 1 and 5000 g.');return;}
  items.forEach((part,i)=>addEntry(makeEntry(part.food,amounts[i]!,meal,day,'log-'+Date.now()+'-'+i+'-'+Math.random().toString(36).slice(2),Date.now()+i)));
  hide();router.replace({pathname:'/today',params:{day}});
 };
 return <Context.Provider value={{open:start,close:hide,isOpen:open}}>{children}
  <Modal visible={open} animationType="slide" transparent onRequestClose={hide}>
   <View style={{flex:1,backgroundColor:'rgba(0,0,0,.31)',justifyContent:'flex-end'}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Dismiss logging" onPress={hide} style={{flex:1}}/>
    <View style={{alignSelf:'center',width:'100%',maxWidth:640,height:Math.min(680,screen==='suggestions'?565:710),
     maxHeight:'93%',backgroundColor:'#F6F7F5',borderTopLeftRadius:30,borderTopRightRadius:30,
     paddingHorizontal:18,paddingTop:14,paddingBottom:24,gap:12}}>
     <View style={{alignItems:'center',marginBottom:1}}><View style={{width:40,height:4,borderRadius:3,backgroundColor:'#DBE1DC'}}/></View>
     <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
      <Text style={{fontSize:23,fontWeight:'600',color:colors.ink}}>
       {screen==='review'?'Confirm Food':screen==='voice'?'Voice Log':screen==='photo'?'Photo Log':screen==='barcode'?'Barcode Scan':screen==='search'?'Search or Ask':'Log Food'}
      </Text>
      <GlassButton label="Close logging modal" onPress={hide}><X size={22} color={colors.ink}/></GlassButton>
     </View>
     {screen==='voice'?<View style={{flex:1,gap:16}}>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
       <Pressable accessibilityRole="button" accessibilityLabel="Restart voice log" onPress={startVoice}
        style={{width:44,height:44,borderRadius:22,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'}}>
        <RefreshCw size={21} color={colors.ink}/>
       </Pressable>
       <Text style={{fontSize:13,color:colors.muted}}>{listening?'Listening…':'Recording stopped'}</Text>
      </View>
      <View style={{alignItems:'center',justifyContent:'center',gap:16,flex:1}}>
       <View style={{width:82,height:82,borderRadius:41,backgroundColor:colors.accent,alignItems:'center',justifyContent:'center'}}><Mic size={36} color="#FFFFFF"/></View>
       <Text style={{fontSize:16,color:colors.ink,textAlign:'center'}}>{voiceText||'Tell us what you ate'}</Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Use voice transcript" onPress={()=>{recognizer?.stop();setQuery(voiceText);setScreen('search');}}
       disabled={!voiceText.trim()} style={{backgroundColor:voiceText?colors.accent:'#C7D0CA',borderRadius:24,minHeight:48,alignItems:'center',justifyContent:'center'}}>
       <Text style={{color:'#FFFFFF',fontWeight:'600'}}>Continue with transcript</Text>
      </Pressable>
     </View>:screen==='review'?<ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:13,paddingBottom:30}}>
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
     </ScrollView>:screen==='photo'||screen==='barcode'?<View style={{flex:1,gap:13,justifyContent:'space-between'}}>
      <View style={{backgroundColor:'#161B17',borderRadius:24,flex:1,alignItems:'center',justifyContent:'center',gap:14,padding:16}}>
       {screen==='photo'?<Camera color="#FFFFFF" size={45}/>:<ScanBarcode color="#FFFFFF" size={50}/>}
       <Text style={{color:'#FFFFFF',fontSize:14,textAlign:'center'}}>{screen==='photo'?'Use your camera or choose a photo':'Frame a barcode or select an image'}</Text>
       {photo&&<Text style={{color:'#FFFFFF',fontSize:12}}>{photo}</Text>}
      </View>
      {screen==='barcode'&&<TextInput accessibilityLabel="Barcode number" placeholder="Enter UPC / EAN"
       value={barcode} onChangeText={setBarcode} keyboardType="number-pad" style={{height:49,borderRadius:20,backgroundColor:'#FFFFFF',paddingHorizontal:15,fontSize:16}}/>}
      {screen==='barcode'&&<Pressable accessibilityRole="button" accessibilityLabel="Look up barcode"
       onPress={()=>{const found=findByBarcode(allFoods,barcode);if(found)select(found);else setMessage('No verified match for that barcode.');}}
       style={{minHeight:45,backgroundColor:'#E0F5E7',borderRadius:23,alignItems:'center',justifyContent:'center'}}>
       <Text style={{color:colors.accent,fontWeight:'600'}}>Look up barcode</Text>
      </Pressable>}
      <View style={{flexDirection:'row',gap:10,justifyContent:'space-between'}}>
       <Pressable accessibilityRole="button" accessibilityLabel="Change scan mode" onPress={()=>setScreen(screen==='photo'?'barcode':'photo')}
        style={{backgroundColor:'#FFFFFF',borderRadius:24,paddingHorizontal:14,minHeight:48,justifyContent:'center'}}>
        <Text style={{color:colors.ink}}>{screen==='photo'?'Barcode':'Photo'}</Text>
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel={screen==='photo'?'Choose gallery photo':'Flash settings'}
        onPress={()=>screen==='photo'?media('photo',true):setMessage('Flash control is provided by the device camera when available.')}
        style={{width:49,height:49,borderRadius:25,backgroundColor:'#FFFFFF',alignItems:'center',justifyContent:'center'}}>
        {screen==='photo'?<ImagePlus size={21} color={colors.ink}/>:<Flashlight size={21} color={colors.ink}/>}
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel="Open camera capture" onPress={()=>media(screen)}
        style={{backgroundColor:colors.accent,borderRadius:24,paddingHorizontal:20,minHeight:49,alignItems:'center',justifyContent:'center'}}>
        <Camera color="#FFFFFF" size={24}/>
       </Pressable>
      </View>
     </View>:screen==='suggestions'?<View style={{flex:1,justifyContent:'space-between'}}>
      <View style={{gap:13}}>
       <Text style={{fontSize:16,fontWeight:'500',color:colors.ink}}>Suggestions</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
        {suggestions.slice(0,6).map(food=><Pressable key={food.id} accessibilityRole="button" accessibilityLabel={'Suggest '+food.name}
         onPress={()=>select(food)} style={{width:'31%',backgroundColor:'#FFFFFF',borderRadius:23,minHeight:45,
          paddingHorizontal:7,alignItems:'center',justifyContent:'center'}}>
         <Text numberOfLines={1} style={{fontSize:12,color:colors.ink}}>{food.name}</Text>
        </Pressable>)}
       </View>
       <Pressable accessibilityRole="button" accessibilityLabel="Manual Log" onPress={()=>{hide();router.push({pathname:'/manual',params:{day,meal}});}}
        style={{flexDirection:'row',alignItems:'center',gap:10,minHeight:48}}>
        <Plus size={19} color={colors.accent}/><Text style={{fontSize:15,color:colors.ink}}>Manual Log</Text>
       </Pressable>
       <Pressable accessibilityRole="button" accessibilityLabel="Something Else" onPress={()=>setScreen('search')}
        style={{flexDirection:'row',alignItems:'center',gap:9,minHeight:46}}>
        <Sparkles size={18} color={colors.accent}/><Text style={{fontSize:15,color:colors.ink,flex:1}}>Something Else</Text>
        <ChevronRight size={19} color={colors.ink}/>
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
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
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
       flexDirection:'row',alignItems:'center',gap:7,paddingLeft:13,paddingRight:8}}>
       <Search size={19} color={colors.ink}/>
       <TextInput accessibilityLabel="Search or Ask food" placeholder="Search or Ask" placeholderTextColor="#777F79"
        value={query} onChangeText={text=>{setQuery(text);if(text)setScreen('search');}}
        style={{flex:1,minWidth:0,height:49,color:colors.ink,fontSize:14}}/>
       {!!query.trim()&&<Pressable accessibilityRole="button" accessibilityLabel="Ask to interpret food" onPress={interpret}
        style={{backgroundColor:'#E0F5E7',borderRadius:19,paddingHorizontal:11,height:36,justifyContent:'center'}}>
        <Text style={{fontWeight:'600',color:colors.accent,fontSize:12}}>Ask</Text>
       </Pressable>}
       <Pressable accessibilityRole="button" accessibilityLabel="Voice Log"
        onPress={()=>{setScreen('voice');startVoice();}} style={{width:39,height:43,alignItems:'center',justifyContent:'center'}}>
        <Mic size={21} color={colors.ink}/>
       </Pressable>
      </View>
      <GlassButton label="Scan food or barcode" onPress={()=>media('photo')}><ScanBarcode size={22} color={colors.ink}/></GlassButton>
     </View>}
    </View>
   </View>
  </Modal>
 </Context.Provider>;
}
