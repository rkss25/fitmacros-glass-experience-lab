import {useAppearance} from '../src/ui/appearance';
import React,{useMemo,useState} from 'react';
import {Platform,Pressable,Text,View,useWindowDimensions} from 'react-native';
import {Plus} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import {normalizeInsightMetrics} from '../src/ui/widgetPresets';
import {dateKey} from '../src/domain/logic';
import {Shell,ScreenHeader,useShellScrollProgress} from '../src/ui/Shell';
import {WidgetManager} from '../src/ui/WidgetManager';
import {MatteAction} from '../src/ui/MatteAction';
import {MetricTile} from '../src/ui/MetricTile';
import {metricDaily} from '../src/ui/metricMath';
import {weekDates} from '../src/ui/weekCalendar';
import {flatCardSurface,colors,spacing} from '../src/ui/tokens';
import {isDesktopExperience} from '../src/ui/platformLayout';
import {pressFeedback} from '../src/ui/interactionMotion';
function InsightsEdit({onPress}:{onPress:()=>void}){
 const scroll=useShellScrollProgress()*170;
 const hidden=Math.max(0,Math.min(1,(scroll-38)/56));
 return <Pressable testID="insights-section-edit" accessibilityRole="button"
  accessibilityLabel="Edit insights widgets" disabled={hidden>=.95} onPress={onPress}
  style={({pressed})=>[{minHeight:44,justifyContent:'center',paddingHorizontal:7},pressFeedback(pressed,'control'),{opacity:1-hidden}]}>
  <Text style={{fontSize:16,fontWeight:'400',color:colors.accent}}>Edit</Text>
 </Pressable>;
}
export default function Insights(){
 useAppearance();
 const {state}=useDemo(),{width}=useWindowDimensions(),[editing,setEditing]=useState(false);
 const today=dateKey();
 const wide=isDesktopExperience(Platform.OS,width);
 const usableWidth=wide?Math.min(width-244,1160)-60:width>=850?Math.min(width,900)-60:width-34;
 const widgetWidth=(usableWidth-spacing.widgetGap)/2;
 const days=useMemo(()=>weekDates(today),[today]);
 const weekEntries=useMemo(()=>state.entries.filter(e=>e.date>=days[0]!&&e.date<=today),[state.entries,days,today]);
 return <Shell active="/insights" stickyHeader={progress=><ScreenHeader route="/insights" title="Insights" progress={progress}
   actions={['share','notifications','settings']} contextAction={{label:'Edit widgets',onPress:()=>setEditing(true)}}
   shareText="My fitmacros nutrition insights"/>}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',minHeight:44,marginBottom:spacing.sm}}>
   <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>Widgets</Text>
   <InsightsEdit onPress={()=>setEditing(true)}/>
  </View>
  <View style={{flexDirection:'row',flexWrap:'wrap',columnGap:spacing.widgetGap,rowGap:spacing.widgetGap}}>
   {normalizeInsightMetrics(state.widgets.map(w=>w.metric)).map(metric=>{
    const points=days.map(day=>day>today?{value:0,known:false,partial:false}:metricDaily(state.entries,metric,day,state.profile.weightKg));
    const known=points.filter(p=>p.known);
    const average=metric==='streak'?metricDaily(state.entries,'streak',today,state.profile.weightKg).value:
     known.length?known.reduce((sum,p)=>sum+p.value,0)/known.length:null;
    const combo=metric==='combined_macros';
    return <View key={metric} style={{width:combo?usableWidth:widgetWidth}}>
     <MetricTile metric={metric} mode="insights" value={average}
      history={metric==='weight'?[]:points} macroEntries={combo?weekEntries:undefined} selectedDay={today}
      partial={points.some(p=>p.partial)}/>
    </View>;
   })}
  </View>
  {!state.widgets.length&&<MatteAction testID="insight-add" kind="card" immediate label="Add widget"
   onPress={()=>setEditing(true)} style={{...flatCardSurface,borderRadius:23,padding:22,alignItems:'center',gap:10}}>
   <Plus size={24} color={colors.accent}/>
   <Text style={{fontSize:15,color:colors.ink}}>Add your first Insight</Text>
  </MatteAction>}
  <WidgetManager kind="insights" visible={editing} onClose={()=>setEditing(false)}/>
 </Shell>;
}
