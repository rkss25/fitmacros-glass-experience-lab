import React,{useEffect,useState} from 'react';
import {Animated,Modal,Platform,Pressable,ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {X} from 'lucide-react-native';
import {isDesktopExperience} from './platformLayout';
import {nutrientKeys,type NutrientKey,type Nutrients} from '../domain/types';
import {displayNumber,metricUnit} from './metricMath';
import {colors} from './tokens';

const groups:[string,number,number][]=[
 ['Core nutrition',0,4],['Carbohydrate details',4,9],['Fat details',9,14],
 ['Other',14,17],['Vitamins',17,28],['Minerals',28,37]
];
const names:Partial<Record<NutrientKey,string>>={
 calories:'Calories',total_fat:'Total fat',total_sugars:'Total sugars',added_sugars:'Added sugars',
 net_carbs:'Net carbs',sugar_alcohols:'Sugar alcohols',
 vitamin_b1:'Vitamin B1 (Thiamin)',vitamin_b2:'Vitamin B2 (Riboflavin)',
 vitamin_b3:'Vitamin B3 (Niacin)',vitamin_b6:'Vitamin B6',
 vitamin_b9:'Vitamin B9 (Folate)',vitamin_b12:'Vitamin B12'
};
export function nutrientLabel(key:NutrientKey){
 return names[key]??key.replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());
}
export const dailyValues:Partial<Record<NutrientKey,number>>={
 calories:2000,protein:50,carbohydrates:275,total_fat:78,fiber:28,added_sugars:50,
 saturated_fat:20,cholesterol:300,sodium:2300,potassium:4700,calcium:1300,iron:18,
 vitamin_a:900,vitamin_c:90,vitamin_d:20,vitamin_e:15,vitamin_k:120,
 vitamin_b1:1.2,vitamin_b2:1.3,vitamin_b3:16,vitamin_b6:1.7,vitamin_b9:400,
 vitamin_b12:2.4,magnesium:420,zinc:11,phosphorus:1250,selenium:55,copper:.9,
};
function calorieContribution(key:NutrientKey,quantity:number):number|null{
 if(key==='calories')return quantity;
 if(key==='protein')return quantity*4;
 if(key==='carbohydrates')return quantity*4;
 if(key==='total_fat')return quantity*9;
 if(key==='alcohol')return quantity*7;
 return null;
}
export type PercentMode='dv'|'consumed'|'goal';
export function NutritionFacts({nutrients,source,percentMode,calorieGoal}:{
 nutrients:Nutrients;source:string;percentMode?:PercentMode;calorieGoal?:number|null;
}){
 const calories=nutrients.calories;
 const explanation=percentMode==='dv'?'Daily Values use standard adult reference amounts, not your personal goals.':
  percentMode==='consumed'?'Only nutrients with a meaningful calorie conversion show an energy percentage.':
  percentMode==='goal'?'Energy percentage uses your selected day’s calorie goal.':
  '';
 function percent(key:NutrientKey,value:number|null){
  if(!percentMode||value==null)return null;
  if(percentMode==='dv'){
   const ref=dailyValues[key];return ref?100*value/ref:null;
  }
  const contribution=calorieContribution(key,value);
  const denominator=percentMode==='consumed'?calories:calorieGoal;
  return contribution!==null&&denominator!=null&&denominator>0?contribution/denominator*100:null;
 }
 return <View style={{gap:15,marginTop:4}}>
  <Text style={{fontSize:12,lineHeight:19,color:colors.muted}}>
   All 37 nutrients · — means unavailable or inapplicable, never an assumed zero. Source: {source}
  </Text>
  {explanation?<Text style={{fontSize:12,lineHeight:19,color:colors.muted}}>{explanation}</Text>:null}
  {groups.map(([title,first,last])=><View key={title} style={{gap:3}}>
   <Text style={{fontSize:15,fontWeight:'800',color:colors.ink,marginBottom:5}}>{title}</Text>
   {nutrientKeys.slice(first,last).map(key=><View key={key} style={{
    minHeight:38,paddingVertical:7,flexDirection:'row',alignItems:'center',
    justifyContent:'space-between',gap:12,borderBottomWidth:1,borderBottomColor:colors.line}}>
    <Text style={{fontSize:13,color:colors.muted,flex:1}}>{nutrientLabel(key)}</Text>
    <Text style={{fontSize:13,fontWeight:'700',color:colors.ink,fontVariant:['tabular-nums']}}>
     {nutrients[key]===null?'—':displayNumber(nutrients[key])+' '+metricUnit(key)}
    </Text>
    {percentMode&&<Text style={{fontSize:12,fontWeight:'700',textAlign:'right',width:56,color:colors.accent}}>
     {percent(key,nutrients[key])===null?'—':displayNumber(percent(key,nutrients[key]))+'%'}
    </Text>}
   </View>)}
  </View>)}
 </View>;
}
export function OverlaySheet({visible,onClose,title,children}:{visible:boolean;onClose:()=>void;title:string;children:React.ReactNode}){
 const {width}=useWindowDimensions();
 const [offset]=useState(()=>new Animated.Value(250));
 useEffect(()=>{if(visible)Animated.spring(offset,{toValue:0,useNativeDriver:true,friction:10,tension:95}).start();
  else offset.setValue(250);},[visible,offset]);
 return <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
  <View style={{flex:1,backgroundColor:'rgba(22,29,26,.34)',justifyContent:isDesktopExperience(Platform.OS,width)?'center':'flex-end',
   alignItems:'center'}}>
   <Pressable accessibilityRole="button" accessibilityLabel="Dismiss modal" onPress={onClose}
    style={{position:'absolute',top:0,bottom:0,left:0,right:0}}/>
   <Animated.View style={{backgroundColor:colors.canvas,
    borderRadius:isDesktopExperience(Platform.OS,width)?28:0,borderTopLeftRadius:30,borderTopRightRadius:30,
    width:'100%',maxWidth:isDesktopExperience(Platform.OS,width)?760:640,maxHeight:'91%',minHeight:250,
    paddingTop:12,paddingHorizontal:18,paddingBottom:16,transform:[{translateY:offset}]}}>
    <View style={{width:38,height:4,borderRadius:2,backgroundColor:'#CBD5CE',alignSelf:'center',marginBottom:12}}/>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:8}}>
     <Text style={{flex:1,fontSize:20,fontWeight:'600',color:colors.ink}}>{title}</Text>
     <Pressable accessibilityRole="button" accessibilityLabel="Close modal" onPress={onClose}
      style={{height:44,width:44,backgroundColor:'#FFFFFF',borderRadius:22,alignItems:'center',justifyContent:'center'}}>
      <X color={colors.ink} size={21}/>
     </Pressable>
    </View>
    <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{children}</ScrollView>
   </Animated.View>
  </View>
 </Modal>;
}

export function NutrientTotalsSheet({visible,onClose,nutrients,day,calorieGoal,incomplete}:{visible:boolean;onClose:()=>void;nutrients:Nutrients;day:string;calorieGoal:number;incomplete:boolean}){
 const [mode,setMode]=useState<PercentMode>('dv');
 return <OverlaySheet visible={visible} onClose={onClose} title="Nutrient Totals">
  <Text style={{fontSize:13,color:colors.muted,marginBottom:12}}>{day}{incomplete?' · Some logged foods have unreported nutrients':''}</Text>
  <View style={{flexDirection:'row',gap:5,marginBottom:15}}>
   {([['dv','% Daily Value'],['consumed','% Calories Consumed'],['goal','% Calorie Goal']] as const).map(([key,label])=>
    <Pressable key={key} accessibilityRole="button" accessibilityState={{selected:mode===key}}
     onPress={()=>setMode(key)}
     style={{flex:1,paddingHorizontal:5,alignItems:'center',justifyContent:'center',
      minHeight:46,borderRadius:16,backgroundColor:mode===key?'#E3F5E9':'#FFFFFF'}}>
     <Text style={{fontSize:11,fontWeight:'600',textAlign:'center',color:mode===key?colors.accent:colors.muted}}>{label}</Text>
    </Pressable>)}
  </View>
  <NutritionFacts nutrients={nutrients} source="Selected day's logged food snapshots" percentMode={mode} calorieGoal={calorieGoal}/>
 </OverlaySheet>;
}
