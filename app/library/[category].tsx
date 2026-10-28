import React,{useState} from 'react';
import {useLocalSearchParams,useRouter,Redirect} from 'expo-router';
import {Text,View} from 'react-native';
import {ChevronRight} from 'lucide-react-native';
import {Shell} from '../../src/ui/Shell';
import {PageHeader} from '../../src/ui/PageHeader';
import {useAppearance} from '../../src/ui/appearance';
import {usePersonalLibraryItems,personalLibraryKindFromSlug} from '../../src/ui/personalLibraryListing';
import {PersonalLibraryEditorHost} from '../../src/ui/PersonalLibraryEditorHost';
import type {PersonalSelection} from '../../src/ui/PersonalLibraryEditor';
import {MatteAction} from '../../src/ui/MatteAction';
import {colors,flatCardSurface,spacing,radii} from '../../src/ui/tokens';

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
 return <Shell active="/library" stickyHeader={progress=><PageHeader
  title={kind} onBack={back} backPreviewLabel="Library" progress={progress}
  action={{label:'Create',onPress:create,testID:'library-create'}}/>}>
  <View testID={'personal-library-category-'+kind.toLowerCase()} style={{gap:spacing.md}}>
   <View style={{...flatCardSurface,borderRadius:radii.card,paddingHorizontal:6,paddingVertical:6}}>
    {categoryItems.length?categoryItems.map(item=><MatteAction key={item.id} kind="row" feedback="darken"
     label={'Edit '+item.name} onPress={()=>setEditing({kind,id:item.id})}
     style={{minHeight:67,borderRadius:radii.field,overflow:'hidden',paddingHorizontal:10,marginVertical:2,
      flexDirection:'row',gap:10,alignItems:'center'}}>
     <View style={{flex:1}}>
      <Text style={{fontSize:15,fontWeight:'600',color:colors.ink}}>{item.name}</Text>
      <Text numberOfLines={1} style={{fontSize:12,color:colors.muted}}>{item.subtitle}</Text>
     </View>
     <ChevronRight size={18} color={colors.quiet}/>
    </MatteAction>):<Text style={{paddingVertical:26,fontSize:14,color:colors.muted}}>
     No {kind.toLowerCase()} yet. Create one to start your personal collection.
    </Text>}
   </View>
  </View>
  <PersonalLibraryEditorHost selection={editing} onClose={()=>setEditing(null)}/>
 </Shell>;
}
