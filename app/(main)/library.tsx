import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Platform,Text,View} from 'react-native';
import {Apple,CookingPot,UtensilsCrossed} from 'lucide-react-native';
import {useAppearance} from '../../src/ui/appearance';
import {Shell,ScreenHeader} from '../../src/ui/Shell';
import type {PersonalKind,PersonalSelection} from '../../src/ui/PersonalLibraryEditor';
import {PersonalLibraryEditorHost} from '../../src/ui/PersonalLibraryEditorHost';
import {personalLibraryKinds,usePersonalLibraryItems,recentlyAddedItems} from '../../src/ui/personalLibraryListing';
import {ListGroup,ListRow} from '../../src/ui/SharedList';
import {NativeGroupedList} from '../../src/ui/NativeGroupedList';
import {colors,spacing,sectionStackGap} from '../../src/ui/tokens';
import {nativeMenuGlyphAssets} from '../../src/ui/nativeMenuGlyphAssets';

const sections=personalLibraryKinds;
const categoryIcon={Foods:Apple,Recipes:CookingPot,Meals:UtensilsCrossed};
export default function Library(){
 useAppearance();
 const router=useRouter();
 const items=usePersonalLibraryItems();
 const [editing,setEditing]=useState<PersonalSelection|null>(null);
 const visibleItems=recentlyAddedItems(items);
 const countFor=(kind:PersonalKind)=>items.filter(item=>item.kind===kind).length;
 const create=(kind:PersonalKind)=>setEditing({kind});
 const openCategory=(kind:PersonalKind)=>router.push({pathname:'/library/[category]',params:{category:kind.toLowerCase()}});
 const native=Platform.OS==='ios';
 const nativeSections=[
  {key:'categories',rows:sections.map(kind=>({
   key:kind,title:kind,subtitle:countFor(kind)+' saved',
   Icon:categoryIcon[kind],onPress:()=>openCategory(kind)
  }))},
  {key:'recent',title:'Recently Added',headerStyle:'content' as const,rows:visibleItems.map(item=>({
   key:item.id,title:item.name,subtitle:item.kind+' · '+item.subtitle,
   Icon:categoryIcon[item.kind],
   onPress:()=>setEditing({kind:item.kind,id:item.id})
  })),emptyMessage:'Your creations will appear here after you add them.'}
 ];
 // SwiftUI List's Section top margin did not place the first card below
 // the Library header on real devices. Use Shell's established header
 // clearance, while the List handles only its own soft scroll edge.
 return <Shell active="/library" scrollContent={!native}
  stickyHeader={progress=><ScreenHeader route="/library" title="Library"
  subtitle="Foods · Recipes · Meals" progress={progress}
  actions={['create']}
  menuActions={[
   {label:'New Food',Icon:categoryIcon.Foods,nativeAssetName:nativeMenuGlyphAssets.apple,onPress:()=>create('Foods')},
   {label:'New Recipe',Icon:categoryIcon.Recipes,nativeAssetName:nativeMenuGlyphAssets.cookingPot,onPress:()=>create('Recipes')},
   {label:'New Meal',Icon:categoryIcon.Meals,nativeAssetName:nativeMenuGlyphAssets.utensilsCrossed,onPress:()=>create('Meals')}
  ]}/>}>
  {native?<NativeGroupedList sections={nativeSections}/>:<View style={{gap:sectionStackGap}}>
   <ListGroup>
    {sections.map((kind,index)=>{
     const Icon=categoryIcon[kind];
     return <ListRow key={kind} index={index} label={kind} subtitle={countFor(kind)+' saved'} Icon={Icon}
      testID={'personal-library-'+kind.toLowerCase()}
      onPress={()=>openCategory(kind)}/>;
    })}
   </ListGroup>
   <View style={{gap:spacing.xs}}>
    <Text style={{fontSize:18,fontWeight:'500',color:colors.ink}}>Recently Added</Text>
    <ListGroup>
     {visibleItems.length?visibleItems.map((item,index)=><ListRow index={index}
      key={item.id} density="compact" label={item.name}
      subtitle={item.kind+' · '+item.subtitle}
      Icon={categoryIcon[item.kind]} onPress={()=>setEditing({kind:item.kind,id:item.id})}/>):
      <Text style={{paddingHorizontal:16,paddingVertical:20,fontSize:14,lineHeight:21,color:colors.muted}}>
       Your creations will appear here after you add them.
      </Text>}
    </ListGroup>
   </View>
  </View>}
  <PersonalLibraryEditorHost selection={editing} onClose={()=>setEditing(null)}/>
 </Shell>;
}
