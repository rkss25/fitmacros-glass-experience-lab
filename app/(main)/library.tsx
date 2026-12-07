import React,{useState} from 'react';
import {useRouter} from 'expo-router';
import {Text,View} from 'react-native';
import {Apple,CookingPot,UtensilsCrossed} from 'lucide-react-native';
import {useAppearance} from '../../src/ui/appearance';
import {Shell,ScreenHeader} from '../../src/ui/Shell';
import type {PersonalKind,PersonalSelection} from '../../src/ui/PersonalLibraryEditor';
import {PersonalLibraryEditorHost} from '../../src/ui/PersonalLibraryEditorHost';
import {personalLibraryKinds,usePersonalLibraryItems,recentlyAddedItems} from '../../src/ui/personalLibraryListing';
import {personalLibraryPresentation} from '../../src/ui/personalLibraryCategory';
import {ListEmptyRow,ListGroup,ListRow} from '../../src/ui/SharedList';
import {colors,spacing,sectionHeading,sectionStackGap} from '../../src/ui/tokens';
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
 const openCategory=(kind:PersonalKind)=>router.push({pathname:'/library/[category]',params:{category:personalLibraryPresentation[kind].slug}});
 // The native List had its OWN clipped viewport and persisted scroll
 // offset, unlike Logs. Reuse the already-approved grouped menu rows inside
 // Shell's ONE full-height scrolling viewport: content now passes behind
 // the native-glass header with no solid clipping strip.
 return <Shell active="/library"
  stickyHeader={progress=><ScreenHeader route="/library" title="Library"
  subtitle="Ingredients · Dishes · Meals" progress={progress}
  actions={['create']}
  menuActions={[
   {label:'New Ingredient',Icon:categoryIcon.Foods,nativeAssetName:nativeMenuGlyphAssets.apple,onPress:()=>create('Foods')},
   {label:'New Dish',Icon:categoryIcon.Recipes,nativeAssetName:nativeMenuGlyphAssets.cookingPot,onPress:()=>create('Recipes')},
   {label:'New Meal',Icon:categoryIcon.Meals,nativeAssetName:nativeMenuGlyphAssets.utensilsCrossed,onPress:()=>create('Meals')}
  ]}/>}>
  <View style={{gap:sectionStackGap}}>
   <ListGroup>
    {sections.map((kind,index)=>{
     const Icon=categoryIcon[kind];
     return <ListRow key={kind} index={index} label={personalLibraryPresentation[kind].title} subtitle={countFor(kind)+' saved'} Icon={Icon}
      testID={'personal-library-'+kind.toLowerCase()}
      onPress={()=>openCategory(kind)}/>;
    })}
   </ListGroup>
   <View style={{gap:spacing.xs}}>
    <View style={{minHeight:sectionHeading.minHeight,justifyContent:'center'}}>
     <Text style={{fontSize:sectionHeading.fontSize,fontWeight:sectionHeading.fontWeight,color:colors.ink}}>Recently Added</Text>
    </View>
    <ListGroup>
     {visibleItems.length?visibleItems.map((item,index)=><ListRow index={index}
      key={item.id} label={item.name}
      subtitle={personalLibraryPresentation[item.kind].title+' · '+item.subtitle}
      Icon={categoryIcon[item.kind]} onPress={()=>setEditing({kind:item.kind,id:item.id})}/>):
      <ListEmptyRow message="Your creations will appear here after you add them."/>}
    </ListGroup>
   </View>
  </View>
  <PersonalLibraryEditorHost selection={editing} onClose={()=>setEditing(null)}/>
 </Shell>;
}
