import React,{useMemo,useState} from 'react';
import {Text,View} from 'react-native';
import {BookOpen,Carrot,ChevronLeft,ChevronRight,NotebookPen,Plus} from 'lucide-react-native';
import {useDemo} from '../src/data/demo';
import type {Food} from '../src/domain/types';
import type {LibraryCollection} from '../src/domain/personalLibrary';
import {useAppearance} from '../src/ui/appearance';
import {Shell,ScreenHeader} from '../src/ui/Shell';
import {PersonalLibraryEditor,type PersonalKind,type PersonalSelection} from '../src/ui/PersonalLibraryEditor';
import {useFixedModalRetention} from '../src/ui/ModalPresentation';
import {MatteAction} from '../src/ui/MatteAction';
import {flatCardSurface,colors,spacing,radii} from '../src/ui/tokens';

const sections:PersonalKind[]=['Foods','Recipes','Meals'];
const categoryIcon={Foods:Carrot,Recipes:BookOpen,Meals:NotebookPen};
// Stable empty references preserve memo dependencies before stored library migration.
const emptyUserFoods:readonly Food[]=[];
const emptyUserCollections:readonly LibraryCollection[]=[];
export default function Library(){
 useAppearance();
 const {state,saveUserFood,deleteUserFood,saveUserCollection,deleteUserCollection}=useDemo();
 const [category,setCategory]=useState<PersonalKind|null>(null);
 const [creating,setCreating]=useState(false);
 const [editing,setEditing]=useState<PersonalSelection|null>(null);
 const retained=useFixedModalRetention(editing);
 const foods=state.userFoods??emptyUserFoods,collections=state.userCollections??emptyUserCollections;
 const items=useMemo(()=>[
  ...foods.map(food=>({id:food.id,kind:'Foods' as PersonalKind,name:food.name,
   subtitle:food.subtitle,updatedAt:food.updatedAt??0})),
  ...collections.map(item=>({id:item.id,kind:(item.kind==='recipe'?'Recipes':'Meals') as PersonalKind,
   name:item.name,subtitle:item.ingredients.length+(item.kind==='meal'?' items':' ingredients'),updatedAt:item.updatedAt}))
 ],[foods,collections]);
 const visibleItems=category?items.filter(item=>item.kind===category):[...items].sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,5);
 const countFor=(kind:PersonalKind)=>items.filter(item=>item.kind===kind).length;
 const create=(kind:PersonalKind)=>{setCreating(false);setEditing({kind});};
 const add=()=>{if(category)create(category);else setCreating(v=>!v);};
 const recentLabel=(item:{kind:PersonalKind;name:string;subtitle:string})=>
  item.name+' · '+item.kind.slice(0,-1);
 return <Shell active="/library" stickyHeader={progress=><ScreenHeader route="/library" title="Library"
  subtitle="Foods · Recipes · Meals" progress={progress}
  actions={['share','notifications','settings']}
  contextAction={{label:'Create',onPress:add}}/>}>
  {!category?<View style={{gap:spacing.lg}}>
   <View style={{gap:6,marginBottom:spacing.xs}}>
    <Text style={{fontSize:17,fontWeight:'600',color:colors.ink}}>Your Library</Text>
    <Text style={{fontSize:13,color:colors.muted,lineHeight:19}}>Foods, recipes and meals you create and save. Reference ingredients remain available when building a recipe or logging food.</Text>
   </View>
   <View style={{...flatCardSurface,borderRadius:radii.panel,overflow:'hidden',paddingHorizontal:6,paddingVertical:5}}>
    {sections.map(kind=>{
     const Icon=categoryIcon[kind];
     return <MatteAction key={kind} kind="row" feedback="darken"
      label={'Open '+kind} testID={'personal-library-'+kind.toLowerCase()}
      onPress={()=>{setCategory(kind);setCreating(false);}}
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
  </View>:<View style={{gap:spacing.md}}>
   <MatteAction kind="row" immediate label="Back to Library" onPress={()=>setCategory(null)}
    style={{minHeight:44,flexDirection:'row',alignItems:'center',gap:6}}>
    <ChevronLeft size={20} color={colors.ink}/><Text style={{fontSize:15,color:colors.ink}}>Library</Text>
   </MatteAction>
   <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
    <Text style={{fontSize:22,fontWeight:'600',color:colors.ink}}>{category}</Text>
    <MatteAction immediate label={'Create '+category.slice(0,-1)} testID="library-create"
     onPress={()=>create(category)} style={{paddingHorizontal:15,minHeight:44,borderRadius:22,
     backgroundColor:colors.paper,flexDirection:'row',gap:6,alignItems:'center'}}>
     <Plus size={19} color={colors.accent}/><Text style={{fontSize:14,color:colors.accent,fontWeight:'600'}}>Create</Text>
    </MatteAction>
   </View>
   <View style={{...flatCardSurface,borderRadius:radii.card,paddingHorizontal:6,paddingVertical:6}}>
    {visibleItems.length?visibleItems.map(item=><MatteAction kind="row" feedback="darken"
     label={'Edit '+item.name} key={item.id} onPress={()=>setEditing({kind:item.kind,id:item.id})}
     style={{minHeight:67,borderRadius:radii.field,overflow:'hidden',paddingHorizontal:10,marginVertical:2,
      flexDirection:'row',alignItems:'center',gap:10}}>
     <View style={{flex:1}}><Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{item.name}</Text>
      <Text numberOfLines={1} style={{fontSize:12,color:colors.muted}}>{item.subtitle}</Text></View>
     <ChevronRight size={18} color={colors.quiet}/>
    </MatteAction>):<Text style={{paddingVertical:26,fontSize:14,color:colors.muted}}>
     No {category.toLowerCase()} yet. Create one to start your personal collection.
    </Text>}
   </View>
  </View>}
  {retained.value&&<PersonalLibraryEditor key={retained.value.kind+'-'+(retained.value.id??'new')}
   selection={retained.value} visible={retained.visible} onDismissComplete={retained.onDismissComplete}
   foods={foods} collections={collections}
   onClose={()=>setEditing(null)} onSaveFood={saveUserFood} onDeleteFood={deleteUserFood}
   onSaveCollection={saveUserCollection} onDeleteCollection={deleteUserCollection}/>}
 </Shell>;
}
