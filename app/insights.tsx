import React,{useMemo,useState} from 'react';
import {Platform,Pressable,Text,View,useWindowDimensions} from 'react-native';
import {Plus} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey} from '../src/domain/logic';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {WidgetManager} from '../src/ui/WidgetManager';
import {MetricTile} from '../src/ui/MetricTile';
import {metricDaily} from '../src/ui/metricMath';
import {weekDates} from '../src/ui/weekCalendar';
import {colors,spacing} from '../src/ui/tokens';
import {isDesktopExperience} from '../src/ui/platformLayout';
export default function Insights(){
 const {state}=useDemo(),{width}=useWindowDimensions(),[editing,setEditing]=useState(false);
 const today=dateKey();
 const wide=isDesktopExperience(Platform.OS,width);
 const usableWidth=wide?Math.min(width-244,1160)-60:width>=850?Math.min(width,900)-60:width-34;
 const widgetWidth=(usableWidth-10)/2;
 const days=useMemo(()=>weekDates(today),[today]);
 const weekEntries=useMemo(()=>state.entries.filter(e=>e.date>=days[0]!&&e.date<=today),[state.entries,days,today]);
 return <Shell active="/insights">
  <ScreenHeader title="Insights" actions={['share','edit','settings']} onEdit={()=>setEditing(true)} shareText="My fitmacros nutrition insights"/>
  <View style={{height:spacing.base}}/>
  <View style={{flexDirection:'row',flexWrap:'wrap',columnGap:spacing.widgetGap,rowGap:spacing.widgetGap}}>
   {state.widgets.map(widget=>{
    const points=days.map(day=>day>today?{value:0,known:false,partial:false}:metricDaily(state.entries,widget.metric,day,state.profile.weightKg));
    const known=points.filter(p=>p.known);
    const average=widget.metric==='streak'?metricDaily(state.entries,'streak',today,state.profile.weightKg).value:
     known.length?known.reduce((sum,p)=>sum+p.value,0)/known.length:null;
    const combo=widget.metric==='combined_macros';
    return <View key={widget.id} style={{width:combo?usableWidth:widgetWidth}}>
     <MetricTile metric={widget.metric} mode="insights" value={average}
      history={widget.metric==='weight'?[]:points} macroEntries={combo?weekEntries:undefined}
      partial={points.some(p=>p.partial)}/>
    </View>;
   })}
  </View>
  {!state.widgets.length&&<Pressable testID="insight-add" accessibilityRole="button" accessibilityLabel="Add widget"
   onPress={()=>setEditing(true)} style={{backgroundColor:'#FFFFFF',borderRadius:23,padding:22,alignItems:'center',gap:10}}>
   <Plus size={24} color={colors.accent}/>
   <Text style={{fontSize:15,color:colors.ink}}>Add your first Insight</Text>
  </Pressable>}
  <WidgetManager kind="insights" visible={editing} onClose={()=>setEditing(false)}/>
 </Shell>;
}
