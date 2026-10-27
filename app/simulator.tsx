import {useAppearance} from '../src/ui/appearance';
import React from 'react';
import {Text,View} from 'react-native';
import {FileSliders} from 'lucide-react-native';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {flatCardSurface,colors,spacing} from '../src/ui/tokens';

export default function Simulator(){
 useAppearance();
 return <Shell active="/simulator" stickyHeader={progress=><ScreenHeader route="/simulator" title="Simulator" subtitle="Scenarios & Projections"
   progress={progress} actions={['settings']}/>}>
  <View style={{...flatCardSurface,borderRadius:26,padding:spacing.xl,alignItems:'center',gap:spacing.md,marginTop:spacing.md}}>
   <View style={{width:64,height:64,borderRadius:32,backgroundColor:'#FFE8DC',
    alignItems:'center',justifyContent:'center'}}><FileSliders size={31} strokeWidth={2.3} color={colors.accent}/></View>
   <Text style={{fontSize:19,fontWeight:'700',color:colors.ink,textAlign:'center'}}>Simulator is coming to the Lab</Text>
   <Text style={{fontSize:14,lineHeight:21,color:colors.muted,textAlign:'center',maxWidth:370}}>
    Scenario editing and projections are not connected in this demo. No projections or balances are being invented.
   </Text>
  </View>
 </Shell>;
}
