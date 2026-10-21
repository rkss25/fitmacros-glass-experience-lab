import React,{useMemo,useState} from 'react';
import {Platform,Pressable,Text,View,useWindowDimensions} from 'react-native';
import {Plus} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {dateKey} from '../src/domain/logic';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {WidgetManager} from '../src/ui/WidgetManager';
import {MetricTile} from '../src/ui/MetricTile';
import {lastDays,metricDaily} from '../src/ui/metricMath';
import {colors} from '../src/ui/tokens';
import {isDesktopExperience} from '../src/ui/platformLayout';
export default function Insights(){
 const {state}=useDemo(),{width}=useWindowDimensions(),[editing,setEditing]=useState(false);
 const today=dateKey();
 const wide=isDesktopExperience(Platform.OS,width);
 const usableWidth=wide?Math.min(width-244,1160)-60:width>=850?Math.min(width,900)-60:width-34;
 const widgetWidth=(usableWidth-10)/2;
 const days=useMemo(()=>lastDays(today,7),[today]);
 return <Shell active="/insights">
  <ScreenHeader title="Insights" actions={['edit']} onEdit={()=>setEditing(true)}/>
  <Text style={{fontSize:13,color:colors.muted,marginBottom:15}}>Last seven days · through today</Text>
  <View style={{flexDirection:'row',flexWrap:'wrap',columnGap:10,rowGap:10}}>
   {state.widgets.map(widget=>{
    const points=days.map(day=>metricDaily(state.entries,widget.metric,day,state.profile.weightKg));
    const known=points.filter(p=>p.known);
    const average=known.length?known.reduce((sum,p)=>sum+p.value,0)/known.length:null;
    return <View key={widget.id} style={{width:widgetWidth}}>
     <MetricTile metric={widget.metric} mode="insights" value={average}
      history={widget.metric==='weight'?[]:points} partial={points.some(p=>p.partial)}/>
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
