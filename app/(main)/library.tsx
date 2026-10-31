import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Text,View} from 'react-native';
import {Apple,ChevronRight,CookingPot,Plus,UtensilsCrossed} from 'lucide-react-native';
import {useAppearance} from '../../src/ui/appearance';
import {Shell,ScreenHeader} from '../../src/ui/Shell';
import type {PersonalKind,PersonalSelection} from '../../src/ui/PersonalLibraryEditor';
import {PersonalLibraryEditorHost} from '../../src/ui/PersonalLibraryEditorHost';
import {personalLibraryKinds,usePersonalLibraryItems} from '../../src/ui/personalLibraryListing';
import {MatteAction} from '../../src/ui/MatteAction';
import {flatCardSurface,colors,spacing,radii} from '../../src/ui/tokens';

const sections=personalLibraryKinds;
const categoryIcon={Foods:Apple,Recipes:CookingPot,Meals:UtensilsCrossed};
export default function Library(){
 useAppearance();
 const router=useRouter();
 const items=usePersonalLibraryItems();
 const [creating,setCreating]=useState(false);
 const [editing,setEditing]=useState<PersonalSelection|null>(null);
 const visibleItems=[...items].sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,5);
 const countFor=(kind:PersonalKind)=>items.filter(item=>item.kind===kind).length;
 const create=(kind:PersonalKind)=>{setCreating(false);setEditing({kind});};
 const add=()=>setCreating(v=>!v);
 const recentLabel=(item:{kind:PersonalKind;name:string;subtitle:string})=>
  item.name+' · '+item.kind.slice(0,-1);
 return <Shell active="/library" stickyHeader={progress=><ScreenHeader route="/library" title="Library"
  subtitle="Foods · Recipes · Meals" progress={progress}
  actions={['share','notifications','settings']}
  contextAction={{label:'Create',onPress:add}}/>}>
  <View style={{gap:spacing.lg}}>
   <View style={{gap:6,marginBottom:spacing.xs}}>
    <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Your Library</Text>
    <Text style={{fontSize:13,color:colors.muted,lineHeight:19}}>Foods, recipes and meals you create and save. Reference ingredients remain available when building a recipe or logging food.</Text>
   </View>
   <View style={{...flatCardSurface,borderRadius:radii.panel,overflow:'hidden',paddingHorizontal:6,paddingVertical:5}}>
    {sections.map(kind=>{
     const Icon=categoryIcon[kind];
     return <MatteAction key={kind} kind="row" feedback="darken"
      label={'Open '+kind} testID={'personal-library-'+kind.toLowerCase()}
      onPress={()=>{setCreating(false);router.push({pathname:'/library/[category]',params:{category:kind.toLowerCase()}});}}
      style={{height:74,borderRadius:radii.listRow,overflow:'hidden',paddingHorizontal:12,marginVertical:2,
       flexDirection:'row',alignItems:'center',gap:13}}>
      <Icon size={23} color={colors.accent}/>
      <View style={{flex:1}}><Text style={{fontSize:16,fontWeight:'600',color:colors.ink}}>{kind}</Text>
       <Text style={{fontSize:12,color:colors.muted}}>{countFor(kind)} saved</Text></View>
      <ChevronRight size={20} color={colors.quiet}/>
     </MatteAction>;
    })}
   </View>
   {creating&&<View testID="library-create-choices" style={{...flatCardSurface,borderRadius:radii.card,padding:spacing.md,gap:4}}>
    <Text style={{fontSize:16,fontWeight:'600',color:colors.ink,marginBottom:5}}>Create in Library</Text>
    {sections.map(kind=><MatteAction kind="row" feedback="darken" key={kind}
     label={'Create '+kind.slice(0,-1)} onPress={()=>create(kind)}
     style={{minHeight:46,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
     <Text style={{fontSize:14.5,color:colors.ink}}>{'New '+kind.slice(0,-1)}</Text>
     <Plus size={20} color={colors.accent}/>
    </MatteAction>)}
   </View>}
   <View style={{gap:spacing.sm}}>
    <Text style={{fontSize:18,fontWeight:'600',color:colors.ink}}>Recently Modified</Text>
    <View style={{...flatCardSurface,borderRadius:radii.card,paddingHorizontal:6,paddingVertical:6}}>
     {visibleItems.length?visibleItems.map(item=><MatteAction kind="row" feedback="darken"
      key={item.id} label={'Edit '+recentLabel(item)} onPress={()=>setEditing({kind:item.kind,id:item.id})}
      style={{minHeight:67,borderRadius:radii.field,overflow:'hidden',paddingHorizontal:10,marginVertical:2,flexDirection:'row',gap:10,alignItems:'center'}}>
      <View style={{flex:1}}><Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{item.name}</Text>
       <Text style={{fontSize:12,color:colors.muted}}>{item.kind} · {item.subtitle}</Text></View>
      <ChevronRight size={18} color={colors.quiet}/>
     </MatteAction>):
      <Text style={{paddingVertical:20,fontSize:13.5,lineHeight:20,color:colors.muted}}>Your saved creations will appear here. Start with a food, recipe, or meal.</Text>}
    </View>
   </View>
  </View>
  <PersonalLibraryEditorHost selection={editing} onClose={()=>setEditing(null)}/>
 </Shell>;
}
