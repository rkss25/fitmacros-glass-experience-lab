import {useAppearance} from '../../../src/ui/appearance';
import React,{useMemo,useRef,useState} from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Platform,View,useWindowDimensions} from 'react-native';
import {useDemo} from '../../../src/data/demo';
import {normalizeInsightMetrics} from '../../../src/ui/widgetPresets';
import {dateKey} from '../../../src/domain/logic';
import {Shell,ScreenHeader} from '../../../src/ui/Shell';
import {WidgetManager} from '../../../src/ui/WidgetManager';
import {MetricTile} from '../../../src/ui/MetricTile';
import {metricDaily} from '../../../src/ui/metricMath';
import {weekDates} from '../../../src/ui/weekCalendar';
import {spacing} from '../../../src/ui/tokens';
import {SegmentedTabs} from '../../../src/ui/SegmentedTabs';
import {SimulatorPanel,type SimulatorPanelHandle} from '../../simulator';
import {isDesktopExperience} from '../../../src/ui/platformLayout';

type InsightsSection='insights'|'simulator';

export default function Insights(){
 useAppearance();
 const {state}=useDemo(),{width}=useWindowDimensions(),[editing,setEditing]=useState(false);
 const router=useRouter(),{view}=useLocalSearchParams<{view?:string}>();
 const active:InsightsSection=view==='simulator'?'simulator':'insights';
 const simulator=useRef<SimulatorPanelHandle>(null);
 const changeSection=(next:InsightsSection)=>{
  if(active===next)return;
  if(editing)setEditing(false);
  router.setParams({view:next});
 };
 const today=dateKey();
 const wide=isDesktopExperience(Platform.OS,width);
 const usableWidth=wide?Math.min(width-244,1160)-60:width>=850?Math.min(width,900)-60:width-34;
 const widgetWidth=(usableWidth-spacing.widgetGap)/2;
 const days=useMemo(()=>weekDates(today),[today]);
 const weekEntries=useMemo(()=>state.entries.filter(e=>e.date>=days[0]!&&e.date<=today),[state.entries,days,today]);
 return <Shell active="/insights" stickyHeader={progress=><ScreenHeader route="/insights"
   title="Insights" subtitle={active==='insights'?'Analytics':'Scenarios & Projections'} progress={progress}
   actions={[active==='insights'?'edit':'configure']}
   contextAction={active==='insights'?
    {label:'Edit widgets',onPress:()=>setEditing(true)}:
    {label:'Configure Simulator',onPress:()=>simulator.current?.openEditor()}}/>}>
  <SegmentedTabs testID="insights-section-tabs" items={['Insights','Simulator']}
   selectedIndex={active==='insights'?0:1}
   onSelect={index=>changeSection(index===1?'simulator':'insights')}/>
  <View style={{display:active==='insights'?'flex':'none'}}>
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
  <WidgetManager kind="insights" visible={editing} onClose={()=>setEditing(false)}/>
  </View>
  <View style={{display:active==='simulator'?'flex':'none'}}>
   <SimulatorPanel ref={simulator}/>
  </View>
 </Shell>;
}
