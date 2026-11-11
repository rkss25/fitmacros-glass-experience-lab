import React,{useState} from 'react';
import {useLocalSearchParams,useRouter,Redirect} from 'expo-router';
import {Platform,View} from 'react-native';
import {Apple,CookingPot,UtensilsCrossed} from 'lucide-react-native';
import {Shell} from '../../src/ui/Shell';
import {PageHeader} from '../../src/ui/PageHeader';
import {useAppearance} from '../../src/ui/appearance';
import {usePersonalLibraryItems,personalLibraryKindFromSlug} from '../../src/ui/personalLibraryListing';
import {PersonalLibraryEditorHost} from '../../src/ui/PersonalLibraryEditorHost';
import type {PersonalSelection} from '../../src/ui/PersonalLibraryEditor';
import {ListEmptyState,ListGroup,ListRow} from '../../src/ui/SharedList';
import {NativeGroupedList} from '../../src/ui/NativeGroupedList';
import {spacing} from '../../src/ui/tokens';

export default function LibraryCategoryPage(){
 useAppearance();
 const router=useRouter();
 const {category:slug}=useLocalSearchParams<{category:string}>();
 const kind=personalLibraryKindFromSlug(slug);
 const items=usePersonalLibraryItems();
 const [editing,setEditing]=useState<PersonalSelection|null>(null);
 if(!kind)return <Redirect href="/library"/>;
 const categoryItems=items.filter(item=>item.kind===kind);
 const back=()=>{if(router.canGoBack())router.back();else router.replace('/library');};
 const create=()=>setEditing({kind});
 const native=Platform.OS==='ios';
 const emptyState=<ListEmptyState title={'No '+kind} Icon={kind==='Foods'?Apple:kind==='Recipes'?CookingPot:UtensilsCrossed}
  description={kind==='Foods'?'Foods saved to your library will appear here.':
   kind==='Recipes'?'Your saved recipes will appear here.':'Your saved meals will appear here.'}
  onCreate={create}/>;
 const nativeRows=categoryItems.map(item=>({
  key:item.id,title:item.name,subtitle:item.subtitle,
  onPress:()=>setEditing({kind,id:item.id})
 }));
 return <Shell active="/library" scrollContent={!native} stickyHeader={progress=><PageHeader
  title={kind} onBack={back} backPreviewLabel="Library" progress={progress}
  action={{label:'Create',onPress:create,testID:'library-create',icon:'plus'}}/>}>
  {native?(categoryItems.length?
   <NativeGroupedList sections={[{key:kind,rows:nativeRows}]}/>:
   <View testID={'personal-library-category-'+kind.toLowerCase()} style={{flex:1}}>{emptyState}</View>):
  <View testID={'personal-library-category-'+kind.toLowerCase()} style={{gap:spacing.md}}>
   {categoryItems.length?<ListGroup>
    {categoryItems.map((item,index)=><ListRow index={index} density="compact"
     key={item.id} label={item.name} subtitle={item.subtitle}
     onPress={()=>setEditing({kind,id:item.id})}/>)}
   </ListGroup>:
   emptyState}

  </View>}
  <PersonalLibraryEditorHost selection={editing} onClose={()=>setEditing(null)}/>
 </Shell>;
}
