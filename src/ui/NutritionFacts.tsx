import React,{useEffect,useMemo,useState} from 'react';
import {Animated,Modal,PanResponder,Platform,Pressable,ScrollView,Text,View,useWindowDimensions} from 'react-native';
import {Check,X} from 'lucide-react-native';
import {isDesktopExperience} from './platformLayout';
import {ModalHeaderBlur} from './HeaderChrome';
import {GlassControl,GlassSurface} from './GlassSurface';
import {nutrientKeys,type NutrientKey,type Nutrients} from '../domain/types';
import {displayNumber,metricUnit} from './metricMath';
import {colors,spacing,radii} from './tokens';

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
export function OverlaySheet({visible,onClose,title,children,onConfirm,presentation='sheet'}:{
 visible:boolean;onClose:()=>void;title:string;children:React.ReactNode;
 onConfirm?:()=>void;presentation?:'sheet'|'floating'|'compact'|'confirmation';
}){
 const {width,height}=useWindowDimensions();
 const [offset]=useState(()=>new Animated.Value(300));
 const [backdrop]=useState(()=>new Animated.Value(0));
 const [drag]=useState(()=>new Animated.Value(0));
 const [scrollAtTop,setScrollAtTop]=useState(true);
 useEffect(()=>{
  if(visible){
   offset.setValue(300);backdrop.setValue(0);drag.setValue(0);
   Animated.parallel([
    Animated.spring(offset,{toValue:0,useNativeDriver:true,friction:10,tension:95}),
    Animated.timing(backdrop,{toValue:1,duration:220,useNativeDriver:true})
   ]).start();
  }
 },[visible,offset,backdrop,drag]);
 const responder=useMemo(()=>PanResponder.create({
  onMoveShouldSetPanResponder:(_,g)=>g.dy>15&&Math.abs(g.dy)>Math.abs(g.dx)*1.3&&scrollAtTop,
  onPanResponderMove:(_,g)=>drag.setValue(Math.max(0,g.dy)),
  onPanResponderRelease:(_,g)=>{
   if(g.dy>115||g.vy>1.1){onClose();return;}
   Animated.spring(drag,{toValue:0,useNativeDriver:true,friction:9,tension:110}).start();
  },
  onPanResponderTerminate:()=>Animated.spring(drag,{toValue:0,useNativeDriver:true}).start()
 }),[drag,onClose,scrollAtTop]);
 const desktop=isDesktopExperience(Platform.OS,width);
 const compact=presentation==='compact';
 const floating=compact||presentation==='floating';
 const confirmation=presentation==='confirmation';

 return <Modal visible={visible} animationType="none" transparent onRequestClose={onClose}>
  <View style={{flex:1,justifyContent:floating||confirmation||desktop?'center':'flex-end',alignItems:'center',
   paddingHorizontal:floating||confirmation?spacing.screen:0,paddingBottom:floating?0:spacing.sm}}>
   <Animated.View pointerEvents="none" style={{position:'absolute',top:0,bottom:0,left:0,right:0,
    backgroundColor:'rgba(22,29,26,.34)',opacity:backdrop}}/>
   <Pressable accessibilityRole="button" accessibilityLabel="Dismiss modal" onPress={onClose}
    style={{position:'absolute',top:0,bottom:0,left:0,right:0}}/>
   <Animated.View {...responder.panHandlers} style={{
    backgroundColor:confirmation?'transparent':colors.canvas,borderRadius:confirmation?23:radii.sheet,overflow:'hidden',
    width:'100%',maxWidth:confirmation?390:compact?530:floating?600:desktop?760:640,
    height:floating&&!compact?Math.min(height*.89,760):undefined,
    maxHeight:compact?Math.max(320,height-24):floating?'92%':confirmation?'70%':'90%',
    minHeight:floating||confirmation?undefined:250,
    paddingBottom:confirmation?0:compact?6:spacing.base,
    transform:[{translateY:Animated.add(offset,drag)}]}}>
    {confirmation&&<GlassSurface variant="popup" radius={23} pointerEvents="none"
     testID="confirmation-frosted-surface"
     style={{position:'absolute',top:0,right:0,bottom:0,left:0,borderRadius:23}}/>}
    <View style={{position:'absolute',top:0,left:0,right:0,zIndex:3,
     minHeight:confirmation?56:compact?60:70,flexDirection:'row',alignItems:'center',justifyContent:'space-between',
     paddingHorizontal:spacing.screen,paddingTop:spacing.sm,paddingBottom:spacing.xs}}>
     {!confirmation&&<ModalHeaderBlur height={compact?66:82}/>}
     {onConfirm?<GlassControl label="Cancel changes" onPress={onClose}
      style={{width:44,height:44}}>
      <X size={21} color={colors.ink}/>
     </GlassControl>:<View style={{width:44,height:44}}/>}
     <Text numberOfLines={1} style={{fontSize:confirmation?18:compact?18:19,fontWeight:'600',color:colors.ink,
      textAlign:'center',flex:1}}>{title}</Text>
     <GlassControl label={onConfirm?'Save changes':'Close modal'}
      onPress={onConfirm??onClose} variant={onConfirm?'accent':'floating'}
      style={{height:44,width:44}}>
      {onConfirm?<Check color={colors.accent} size={23}/>:<X color={colors.ink} size={21}/>}
     </GlassControl>
    </View>
    {compact||confirmation?<View testID={compact?'compact-detail-content':'compact-confirmation-content'}
     style={{paddingHorizontal:spacing.screen,paddingTop:compact?62:59,paddingBottom:compact?8:12}}>
     {children}
    </View>:<ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
     style={{flexShrink:1}}
     onScroll={e=>{const atTop=e.nativeEvent.contentOffset.y<=1;setScrollAtTop(prev=>prev===atTop?prev:atTop)}} scrollEventThrottle={16}
     contentContainerStyle={{paddingHorizontal:spacing.screen,paddingTop:confirmation?68:74,paddingBottom:confirmation?spacing.base:spacing.lg}}>
     {children}
    </ScrollView>}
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
