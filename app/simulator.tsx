import React,{forwardRef,useImperativeHandle,useMemo,useRef,useState} from 'react';
import {useRouter} from 'expo-router';
import {Alert,Platform,Text,View} from 'react-native';
import {ChevronDown,ChevronUp,FileDown,Info,Pencil,RotateCcw,TrendingUp} from 'lucide-react-native';
import {useAppearance} from '../src/ui/appearance';
import {useDemo} from '../src/data/demo';
import type {Activity as ActivityLevel} from '../src/domain/types';
import {dateKey,targetsForDay} from '../src/domain/logic';
import {projectScenario,scenarioFromProfile,sanitizeScenario,type ScenarioInputs} from '../src/domain/scenarioProjection';
import {Shell} from '../src/ui/Shell';
import {PageHeader} from '../src/ui/PageHeader';
import {ProjectionPathChart} from '../src/ui/ProjectionPathChart';
import {exportSimulatorPdf} from '../src/ui/simulatorPdfExport';
import {FixedModal,useFixedModalRetention} from '../src/ui/ModalPresentation';
import {ChoiceOptions,Field} from '../src/ui/kit';
import {MatteAction} from '../src/ui/MatteAction';
import {colors,flatCardSurface,spacing,radii,sectionStackGap} from '../src/ui/tokens';

const activityOptions=[
 {value:'sedentary',label:'Sedentary'},{value:'light',label:'Light'},
 {value:'moderate',label:'Moderate'},{value:'very',label:'Very Active'}
] as const;
const labelStyle=()=>({fontSize:12,color:colors.muted});
function Surface({title,action,children}:{title:string;action?:React.ReactNode;children:React.ReactNode}){
 return <View style={{...flatCardSurface,borderRadius:radii.panel,padding:spacing.lg,gap:spacing.md}}>
  <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
   <Text accessibilityRole="header" style={{fontSize:18,fontWeight:'600',color:colors.ink,flexShrink:1}}>{title}</Text>
   {action}
  </View>{children}
 </View>;
}
function Readout({label,value}:{label:string;value:string}){
 return <View style={{minWidth:110,flex:1,gap:4}}>
  <Text style={{fontSize:18,fontWeight:'600',color:colors.ink}}>{value}</Text>
  <Text style={{fontSize:12,color:colors.muted}}>{label}</Text>
 </View>;
}
type Draft={[K in keyof ScenarioInputs]:string};
function ScenarioEditor({scenario,visible,onClose,onDismissComplete,onApply,onReset}:{
 scenario:ScenarioInputs;visible:boolean;onClose:()=>void;onDismissComplete:()=>void;
 onApply:(value:ScenarioInputs)=>void;onReset:()=>void;
}){
 const [advanced,setAdvanced]=useState(true);
 const [draft,setDraft]=useState<Draft>(()=>{
  const output={} as Draft;
  for(const key of Object.keys(scenario) as (keyof ScenarioInputs)[])
   output[key]=String(scenario[key]);
  output.execution=String(Math.round(scenario.execution*100));
  output.recoveryQuality=String(Math.round(scenario.recoveryQuality*100));
  return output;
 });
 const update=(key:keyof Draft,value:string)=>setDraft(old=>({...old,[key]:value}));
 const numeric=(key:Exclude<keyof ScenarioInputs,'activityLevel'>):number=>{
  const raw=draft[key].trim();
  return raw!==''&&Number.isFinite(Number(raw))?Number(raw):scenario[key];
 };
 const parsed=():ScenarioInputs=>sanitizeScenario({
  currentWeightKg:numeric('currentWeightKg'),targetWeightKg:numeric('targetWeightKg'),
  horizonWeeks:numeric('horizonWeeks'),calories:numeric('calories'),
  proteinG:numeric('proteinG'),carbsG:numeric('carbsG'),fatG:numeric('fatG'),
  activityLevel:draft.activityLevel as ActivityLevel,
  execution:numeric('execution')/100,calorieBias:numeric('calorieBias'),
  activityBias:numeric('activityBias'),proteinBias:numeric('proteinBias'),
  recoveryQuality:numeric('recoveryQuality')/100
 });
 const edited=JSON.stringify(parsed())!==JSON.stringify(scenario);
 const field=(key:Exclude<keyof ScenarioInputs,'activityLevel'>,label:string)=>
  <View key={key} style={{minWidth:142,flexGrow:1,flexBasis:'46%'}}>
   <Field label={label} value={draft[key]} onChangeText={value=>update(key,value)}
    keyboardType="decimal-pad"/>
  </View>;
 return <FixedModal visible={visible} onDismissComplete={onDismissComplete} title="Edit Scenario"
  onClose={onClose} onConfirm={()=>onApply(parsed())} dirty={edited}
  confirmLabel="Update Simulation" testID="simulator-scenario-editor">
  <View style={{gap:spacing.lg,paddingBottom:spacing.lg}}>
   <Text style={{fontSize:13,lineHeight:20,color:colors.muted}}>Changes affect this scenario only, never your saved profile or targets.</Text>
   <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Goal & Timeframe</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.md}}>
    {field('currentWeightKg','Current weight (kg)')}
    {field('targetWeightKg','Target weight (kg)')}
    {field('horizonWeeks','Horizon (weeks)')}
   </View>
   <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Nutrition & Activity</Text>
   <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.md}}>
    {field('calories','Daily calories (kcal)')}
    {field('proteinG','Protein (g)')}
    {field('carbsG','Carbohydrates (g)')}
    {field('fatG','Fat (g)')}
   </View>
   <Text style={{fontSize:13,fontWeight:'600',color:colors.ink}}>Activity level</Text>
   <ChoiceOptions options={activityOptions} selected={draft.activityLevel as ActivityLevel}
    onChange={value=>update('activityLevel',value)}/>
   <MatteAction label="Toggle advanced influences" immediate onPress={()=>setAdvanced(value=>!value)}
    style={{minHeight:46,borderRadius:14,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Advanced Influences</Text>
    {advanced?<ChevronUp size={19} color={colors.muted}/>:<ChevronDown size={19} color={colors.muted}/>}
   </MatteAction>
   {advanced&&<View style={{gap:spacing.sm}}>
    <Text style={{fontSize:12,lineHeight:18,color:colors.muted}}>Adjust planning assumptions. Protein bias changes assumed intake but is not treated as a separate weight-loss mechanism.</Text>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.md}}>
     {field('execution','Execution (%)')}
     {field('calorieBias','Calorie bias (kcal)')}
     {field('activityBias','Activity bias (%)')}
     {field('proteinBias','Protein bias (%)')}
     {field('recoveryQuality','Recovery quality (%)')}
    </View>
   </View>}
   <MatteAction kind="text" immediate label="Reset to Current" onPress={onReset}
    style={{borderRadius:18,minHeight:48,paddingHorizontal:12,
     flexDirection:'row',alignItems:'center',justifyContent:'center',gap:9}}>
    <RotateCcw color={colors.accent} size={18}/>
    <Text style={{fontSize:14,fontWeight:'600',color:colors.accent}}>Reset to Current</Text>
   </MatteAction>
  </View>
 </FixedModal>;
}
/** Shared simulator engine, presentation, scenario editor and PDF export. */
export type SimulatorPanelHandle={openEditor:()=>void};
export const SimulatorPanel=forwardRef<SimulatorPanelHandle>(function SimulatorPanel(_props,ref){
 useAppearance();
 const {state}=useDemo();
 const currentTargets=useMemo(()=>targetsForDay(state.targets,dateKey()),[state.targets]);
 const baseline=useMemo(()=>scenarioFromProfile(state.profile,currentTargets),[state.profile,currentTargets]);
 // Scenario edits belong to the baseline they were created from. A profile/target
 // update reveals a new baseline without a state-setting render effect.
 const [scenarioDraft,setScenarioDraft]=useState<{baseline:ScenarioInputs;value:ScenarioInputs}|null>(null);
 const scenario=scenarioDraft?.baseline===baseline?scenarioDraft.value:baseline;
 const setScenario=(value:ScenarioInputs)=>setScenarioDraft({baseline,value});
 const [editing,setEditing]=useState(false);
 useImperativeHandle(ref,()=>({openEditor:()=>setEditing(true)}),[]);
 const [guideOpen,setGuideOpen]=useState(true);
 const [exporting,setExporting]=useState(false);
 const exportInFlight=useRef(false);
 const results=useMemo(()=>projectScenario(state.profile,scenario,baseline.calories),
  [state.profile,scenario,baseline.calories]);
 const editor=useFixedModalRetention(editing?scenario:null);
 const weight=(value:number)=>value.toFixed(1)+' kg';
 const signed=(value:number)=>(value>0?'+':'')+value.toFixed(2)+' kg';
 const summary:[string,string][]=[
  ['Calories',scenario.calories+' kcal'],['Protein',scenario.proteinG+' g'],
  ['Carbs',scenario.carbsG+' g'],['Fat',scenario.fatG+' g'],
  ['Activity',activityOptions.find(option=>option.value===scenario.activityLevel)?.label??'Moderate'],
  ['Horizon',scenario.horizonWeeks+' weeks']
 ];
 const influences:[string,string][]=[
  ['Execution',Math.round(scenario.execution*100)+'%'],
  ['Calorie bias',(scenario.calorieBias>0?'+':'')+scenario.calorieBias+' kcal'],
  ['Activity bias',(scenario.activityBias>0?'+':'')+scenario.activityBias+'%'],
  ['Protein bias',(scenario.proteinBias>0?'+':'')+scenario.proteinBias+'%'],
  ['Recovery',Math.round(scenario.recoveryQuality*100)+'%']
 ];
 const guide=[
  'Projections are illustrative, not guaranteed outcomes.',
  'Use observed trends to reassess your assumptions.',
  'Scenario edits never modify saved goals or profile.',
  'Protein and recovery assumptions contextualize the scenario; they are not separate guarantees of change.'
 ];
 const exportReport=async()=>{
  if(exportInFlight.current)return;
  exportInFlight.current=true;
  setExporting(true);
  try{
   await exportSimulatorPdf({scenario,projection:results,summary,influences,guide});
  }catch(error){
   const message=error instanceof Error&&error.message?error.message:
    'Please try exporting the PDF again.';
   if(Platform.OS==='web'&&typeof window!=='undefined')window.alert(message);
   else Alert.alert('Unable to export PDF',message);
  }finally{
   exportInFlight.current=false;
   setExporting(false);
  }
 };
 return <>
  <View style={{gap:sectionStackGap}}>
   <View style={{...flatCardSurface,borderRadius:26,padding:spacing.lg,gap:spacing.lg}}>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Text style={{fontSize:12,fontWeight:'700',letterSpacing:1,color:colors.muted}}>SIMULATION OUTLOOK</Text>
     <MatteAction label="Export simulator PDF" testID="simulator-export-pdf"
      kind="text" disabled={exporting} immediate
      onPress={()=>{void exportReport();}}
      style={{minHeight:44,paddingHorizontal:10,borderRadius:15,flexDirection:'row',
       alignItems:'center',gap:6}}>
      <FileDown size={17} color={colors.accent}/>
      <Text style={{fontSize:13,fontWeight:'600',color:colors.accent}}>
       {exporting?'Preparing PDF…':'Export PDF'}
      </Text>
     </MatteAction>
    </View>
    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8}}>
     <View style={{flex:1,gap:5}}>
      <Text style={{fontSize:23,fontWeight:'700',letterSpacing:-.7,color:colors.ink}}>{weight(scenario.currentWeightKg)}</Text>
      <Text style={labelStyle()}>Current weight</Text>
     </View>
     <TrendingUp size={24} color={colors.accent}/>
     <View style={{flex:1,alignItems:'flex-end',gap:5}}>
      <Text style={{fontSize:23,fontWeight:'700',letterSpacing:-.7,color:colors.accent}}>{weight(results.projectedWeightKg)}</Text>
      <Text style={labelStyle()}>Projected weight</Text>
     </View>
    </View>
    <View style={{borderRadius:16,padding:spacing.md,backgroundColor:colors.canvas,gap:4}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{results.status}</Text>
     <Text style={{fontSize:12,lineHeight:18,color:colors.muted}}>Based on the current scenario and planning assumptions.</Text>
    </View>
    <View style={{height:1,backgroundColor:colors.line}}/>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.md}}>
     <Readout label="Avg. weekly change" value={signed(results.weeklyChangeKg)}/>
     <Readout label="Estimated time to goal" value={results.weeksToGoal===null?'Beyond horizon':results.weeksToGoal+' weeks'}/>
     <Readout label="Daily calories" value={results.adjustedDailyCalories+' kcal'}/>
    </View>
   </View>
   <Surface title="Projected Weight" action={
    <Text style={{fontSize:12,color:colors.muted}}>{scenario.horizonWeeks} weeks</Text>}>
    <ProjectionPathChart points={results.points}/>
    <Text style={{fontSize:12,lineHeight:18,color:colors.muted}}>Scenario, baseline and conservative paths use the same simplified planning model. They are not forecasts of actual outcomes.</Text>
   </Surface>
   <Surface title="Scenario Summary" action={
    <MatteAction label="Edit simulator scenario" testID="simulator-edit-scenario"
     kind="text" immediate onPress={()=>setEditing(true)}
     style={{minHeight:44,borderRadius:14,paddingHorizontal:10,gap:6,
      flexDirection:'row',alignItems:'center'}}>
     <Pencil size={17} color={colors.accent}/>
     <Text style={{fontSize:13,fontWeight:'600',color:colors.accent}}>Edit Scenario</Text>
    </MatteAction>}>
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.lg}}>
     {summary.map(([label,value])=><View key={label} style={{flexBasis:'44%',flexGrow:1,gap:5}}>
      <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{value}</Text>
      <Text style={{fontSize:12,color:colors.muted}}>{label}</Text>
     </View>)}
    </View>
   </Surface>
   <Surface title="Advanced Influences">
    <View style={{flexDirection:'row',flexWrap:'wrap',gap:spacing.lg}}>
     {influences.map(([label,value])=><View key={label}
      style={{minWidth:125,flexBasis:'42%',flexGrow:1,gap:5}}>
      <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{value}</Text>
      <Text style={{fontSize:12,color:colors.muted}}>{label}</Text>
     </View>)}
    </View>
   </Surface>
   <Surface title="Guide" action={
    <MatteAction immediate label={guideOpen?'Collapse simulator guide':'Expand simulator guide'}
     onPress={()=>setGuideOpen(old=>!old)}
     style={{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center'}}>
     {guideOpen?<ChevronUp size={20} color={colors.ink}/>:<ChevronDown size={20} color={colors.ink}/>}
    </MatteAction>}>
    {guideOpen&&<View style={{gap:spacing.md}}>
     <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>Use the projection as a planning guide</Text>
     {guide.map(item=><View key={item} style={{flexDirection:'row',gap:9}}>
      <Info size={16} color={colors.accent}/>
      <Text style={{fontSize:13,lineHeight:20,color:colors.muted,flex:1}}>{item}</Text>
     </View>)}
    </View>}
   </Surface>
   <Text style={{fontSize:12,lineHeight:19,color:colors.muted,paddingHorizontal:4}}>
    This is an illustrative scenario, not a clinical prediction. Adjustments do not change saved targets, logs or profile.
   </Text>
  </View>
  {editor.value&&<ScenarioEditor key={editor.value.currentWeightKg+'-'+editor.value.calories}
   scenario={editor.value} visible={editor.visible} onClose={()=>setEditing(false)}
   onDismissComplete={editor.onDismissComplete}
   onReset={()=>{setScenario(baseline);setEditing(false);}}
   onApply={next=>{setScenario(next);setEditing(false);}}/>}
 </>;
});

/** Keep existing direct /simulator page fully functional. */
export default function Simulator(){
 const router=useRouter();
 return <Shell active="/simulator" stickyHeader={progress=><PageHeader title="Simulator"
  progress={progress} onBack={()=>router.canGoBack()?router.back():router.replace('/settings-hub')}
  backPreviewLabel="Settings"/>}>
  <SimulatorPanel/>
 </Shell>;
}
