import React,{useRef} from 'react';
import {useAppearance} from '../../src/ui/appearance';
import {Shell,ScreenHeader} from '../../src/ui/Shell';
import {SimulatorPanel,type SimulatorPanelHandle} from '../../src/ui/SimulatorPanel';

export default function Outlook(){
 useAppearance();
 const simulator=useRef<SimulatorPanelHandle>(null);
 return <Shell active="/outlook" stickyHeader={progress=><ScreenHeader route="/outlook"
  title="Outlook" subtitle="Scenarios & Projections" progress={progress}
  actions={['configure']} contextAction={{label:'Configure Simulator',onPress:()=>simulator.current?.openEditor()}}/>}>
  <SimulatorPanel ref={simulator}/>
 </Shell>;
}
