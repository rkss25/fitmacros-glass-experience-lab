import React,{useMemo,useState} from 'react';
import {Pressable,ScrollView,Text,TextInput,View,useWindowDimensions} from 'react-native';
import {ArrowDown,ArrowUp,Plus,Search,Trash2,X} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey,sumNutrient,targetsForDay,widgetLabel} from '../src/domain/logic';
import {nutrientKeys,type WidgetMetric} from '../src/domain/types';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {Chip} from '../src/ui/kit';
import {colors,macroColors} from '../src/ui/tokens';
import {NutrientIcon,visibleNutrients} from '../src/ui/NutrientIcons';

const options:WidgetMetric[]=['streak','weight','entries',...nutrientKeys];
const goalKeys=new Set(['calories','protein','carbohydrates','total_fat']);
const mg=new Set(['cholesterol','caffeine','vitamin_c','vitamin_e','vitamin_b1','vitamin_b2',
 'vitamin_b3','vitamin_b6','calcium','iron','magnesium','potassium','sodium','zinc','phosphorus','copper']);
const ug=new Set(['vitamin_a','vitamin_d','vitamin_k','vitamin_b9','vitamin_b12','selenium']);
const unit=(m:WidgetMetric)=>m==='calories'?'kcal':m==='weight'?'kg':m==='entries'?'foods':
 m==='streak'?'days':mg.has(m)?'mg':ug.has(m)?'µg':'g';
const number=(n:number)=>n>=100?String(Math.round(n)):String(Number(n.toFixed(2)));

export default function Insights(){
 const {state,addWidget,moveWidget,removeWidget,setWidgetMetric}=useDemo();
 const {width}=useWindowDimensions(),wide=width>=800;
 const [adding,setAdding]=useState(false),[editing,setEditing]=useState<string|null>(null);
 const [search,setSearch]=useState('');
 const today=dateKey(),entries=state.entries.filter(e=>e.date===today),targets=targetsForDay(state.targets,today);
 const selectable=useMemo(()=>options.filter(m=>widgetLabel(m).toLowerCase().includes(search.toLowerCase())),[search]);
 function value(metric:WidgetMetric,day:string){
  const dated=state.entries.filter(e=>e.date===day);
  if(metric==='weight')return state.profile.weightKg;
  if(metric==='entries'||metric==='streak')return dated.length;
  return sumNutrient(dated,metric).value;
 }
 function current(metric:WidgetMetric){
  if(metric==='weight')return {amount:state.profile.weightKg,display:number(state.profile.weightKg),note:'Current profile weight',goal:null as number|null};
  if(metric==='entries')return {amount:entries.length,display:String(entries.length),note:'Foods logged today',goal:null as number|null};
  if(metric==='streak'){
   const days=new Set(state.entries.map(e=>e.date));let n=0;
   for(let i=0;i<365;i++){const d=new Date();d.setDate(d.getDate()-i);if(!days.has(dateKey(d)))break;n++;}
   return {amount:n,display:String(n),note:'Consecutive days logged',goal:null as number|null};
  }
  const sum=sumNutrient(entries,metric);
  const goal=goalKeys.has(metric)?targets[metric as 'calories'|'protein'|'carbohydrates'|'total_fat']:null;
  const missing=entries.length>0&&sum.missing===entries.length;
  return {amount:sum.value,display:missing?'—':number(sum.value),goal,
   note:!entries.length?'Nothing logged yet':missing?'Not reported for today’s foods':
    sum.missing?sum.missing+' food(s) without data':goal!==null?'Daily goal: '+goal+' '+unit(metric):'From reported food data'};
 }
 return <Shell active="/insights">
  <ScreenHeader title="Insights" actions={['edit']} onEdit={()=>{
   const first=state.widgets[0]?.id; if(first)setEditing(v=>v===first?null:first);
  }}/>
  <Pressable accessibilityRole="button" accessibilityLabel="Add widget" testID="insight-add"
   onPress={()=>{setAdding(v=>!v);setSearch('');}} style={{alignSelf:'flex-end',minHeight:44,
    flexDirection:'row',alignItems:'center',gap:6,marginTop:-9,marginBottom:13,paddingHorizontal:8}}>
   <Plus size={19} strokeWidth={2.4} color={colors.accent}/>
   <Text style={{fontSize:13,fontWeight:'700',color:colors.accent}}>Add widget</Text>
  </Pressable>
  {adding&&<View style={{backgroundColor:'#FFFFFF',borderRadius:20,padding:17,marginBottom:16,gap:11}}>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
    <Text style={{fontSize:16,fontWeight:'700',color:colors.ink}}>Add an insight</Text>
    <Pressable accessibilityRole="button" accessibilityLabel="Close insight picker"
     onPress={()=>setAdding(false)} style={{width:41,height:41,alignItems:'center',justifyContent:'center'}}>
     <X size={19} color={colors.muted}/></Pressable>
   </View>
   <View style={{flexDirection:'row',alignItems:'center',gap:10,paddingHorizontal:12,
    minHeight:49,borderRadius:13,backgroundColor:'#EAF0EB'}}>
    <Search size={19} color="#839186"/>
    <TextInput accessibilityLabel="Search nutrients" value={search} onChangeText={setSearch}
     placeholder="Search any nutrient" placeholderTextColor="#839186"
     style={{minHeight:48,flex:1,fontSize:15,color:colors.ink}}/>
   </View>
   <ScrollView nestedScrollEnabled style={{maxHeight:230}} contentContainerStyle={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
    {selectable.map(m=><Chip key={m} label={widgetLabel(m)} selected={false}
     onPress={()=>{addWidget(m);setAdding(false);}}/>)}
   </ScrollView>
  </View>}
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:11}}>
   {state.widgets.map((widget,index)=>{
    const v=current(widget.metric),c=macroColors[widget.metric as keyof typeof macroColors]||colors.forest;
    const open=editing===widget.id,feature=index===0;
    const history=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return value(widget.metric,dateKey(d));});
    const ceiling=Math.max(...history,v.goal??0,1);
    return <View key={widget.id} style={{width:feature||open?'100%':wide?'48.8%':'47.9%',
     flexGrow:feature||open?0:1}}>
     <View style={{padding:17,borderRadius:20,backgroundColor:feature?'#E7F2E9':'#FFFFFF',gap:13}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
       {visibleNutrients.includes(widget.metric as typeof visibleNutrients[number])?
        <NutrientIcon metric={widget.metric as typeof visibleNutrients[number]} size={24}/>:
        <View style={{backgroundColor:c,width:8,height:8,borderRadius:5}}/>}
       <Text numberOfLines={1} style={{flex:1,fontSize:13,fontWeight:'700',color:colors.ink}}>{widgetLabel(widget.metric)}</Text>
       <Pressable accessibilityRole="button" accessibilityLabel={'Configure '+widgetLabel(widget.metric)}
        onPress={()=>setEditing(open?null:widget.id)} style={{minHeight:38,justifyContent:'center'}}>
        <Text style={{fontSize:12,fontWeight:'600',color:colors.forest}}>Edit</Text>
       </Pressable>
      </View>
      <View style={{flexDirection:'row',alignItems:'baseline',gap:6}}>
       <Text style={{fontSize:feature?37:28,letterSpacing:-1,fontWeight:'700',color:'#26372D'}}>{v.display}</Text>
       <Text style={{fontSize:12,color:'#839086'}}>{unit(widget.metric)}</Text>
      </View>
      {v.goal!==null&&<View style={{height:5,backgroundColor:'#E4EAE5',borderRadius:5,overflow:'hidden'}}>
       <View style={{height:5,backgroundColor:c,borderRadius:5,
        width:(String(Math.min(100,100*v.amount/Math.max(v.goal,1)))+'%') as '100%'}}/>
      </View>}
      <View style={{height:43,flexDirection:'row',alignItems:'flex-end',gap:5}}>
       {history.map((amount,i)=><View key={i} style={{flex:1,height:Math.max(4,Math.min(42,42*amount/ceiling)),
        borderTopLeftRadius:4,borderTopRightRadius:4,backgroundColor:c,opacity:i===6?1:.48}}/>)}
      </View>
      <Text numberOfLines={2} style={{fontSize:11.5,lineHeight:16,color:'#8C998E'}}>{v.note}</Text>
      {open&&<View style={{borderTopWidth:1,borderTopColor:'#E1EAE1',paddingTop:12,gap:11}}>
       <Text style={{fontSize:13,fontWeight:'700',color:colors.ink}}>Display metric</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',gap:7}}>
        {options.slice(0,8).map(m=><Chip key={m} label={widgetLabel(m)} selected={m===widget.metric}
         onPress={()=>setWidgetMetric(widget.id,m)}/>)}
       </View>
       <Text style={{fontSize:11,color:colors.muted}}>Use Add widget to find other nutrients.</Text>
       <View style={{flexDirection:'row',flexWrap:'wrap',gap:15}}>
        <Pressable accessibilityRole="button" accessibilityLabel="Move widget up" disabled={index===0}
         onPress={()=>moveWidget(widget.id,-1)} style={{minHeight:44,flexDirection:'row',gap:5,alignItems:'center',opacity:index===0?.3:1}}>
         <ArrowUp size={16} color={colors.ink}/><Text style={{fontSize:13,color:colors.ink}}>Up</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Move widget down"
         disabled={index===state.widgets.length-1} onPress={()=>moveWidget(widget.id,1)}
         style={{minHeight:44,flexDirection:'row',gap:5,alignItems:'center',opacity:index===state.widgets.length-1?.3:1}}>
         <ArrowDown size={16} color={colors.ink}/><Text style={{fontSize:13,color:colors.ink}}>Down</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Remove widget"
         onPress={()=>{removeWidget(widget.id);setEditing(null);}}
         style={{minHeight:44,flexDirection:'row',gap:5,alignItems:'center'}}>
         <Trash2 size={16} color={colors.danger}/><Text style={{fontSize:13,color:colors.danger}}>Remove</Text>
        </Pressable>
       </View>
      </View>}
     </View>
    </View>;
   })}
  </View>
  {!state.widgets.length&&<View style={{padding:24,borderRadius:20,backgroundColor:'#FFFFFF',gap:6}}>
   <Text style={{fontSize:16,color:colors.ink,fontWeight:'700'}}>Build your dashboard</Text>
   <Text style={{fontSize:13,color:colors.muted}}>Add a metric to get started.</Text>
  </View>}
 </Shell>;
}
