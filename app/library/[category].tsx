import React,{useState} from 'react';
import {useLocalSearchParams,useRouter,Redirect} from 'expo-router';
import {Platform,View} from 'react-native';
import {Apple,CookingPot,UtensilsCrossed} from 'lucide-react-native';
import {Shell} from '../../src/ui/Shell';
import {PageHeader} from '../../src/ui/PageHeader';
import {SearchField} from '../../src/ui/SearchField';
import {useAppearance} from '../../src/ui/appearance';
import {usePersonalLibraryItems,personalLibraryKindFromSlug} from '../../src/ui/personalLibraryListing';
import {selectPersonalLibraryCategory,type PersonalLibrarySort} from '../../src/ui/personalLibraryCategory';
import {PersonalLibraryEditorHost} from '../../src/ui/PersonalLibraryEditorHost';
import type {PersonalSelection} from '../../src/ui/PersonalLibraryEditor';
import {ListEmptyState,ListGroup,ListRow} from '../../src/ui/SharedList';
import {NativeGroupedList} from '../../src/ui/NativeGroupedList';
import {spacing} from '../../src/ui/tokens';

/** Category pages reuse the same native secondary header, local search field,
 * grouped glass actions and Apple page-list owner as the rest of the Library.
 * Sorting/filtering never mutates saved personal food or collection records.
 */
export default function LibraryCategoryPage(){
 useAppearance();
 const router=useRouter();
 const {category:slug}=useLocalSearchParams<{category:string}>();
 const kind=personalLibraryKindFromSlug(slug);
 const items=usePersonalLibraryItems();
 const [query,setQuery]=useState('');
 const [order,setOrder]=useState<PersonalLibrarySort>('recent');
 const [editing,setEditing]=useState<PersonalSelection|null>(null);
 if(!kind)return <Redirect href="/library"/>;
 const normalized=query.trim().toLocaleLowerCase();
 const categoryItems=selectPersonalLibraryCategory(items,kind,query,order);
 const back=()=>{if(router.canGoBack())router.back();else router.replace('/library');};
 const create=()=>setEditing({kind});
 const createLabel=kind==='Foods'?'Create food':kind==='Recipes'?'Create recipe':'Create meal';
 const native=Platform.OS==='ios';
 const sortOptions=[
  {label:'Recently Updated',onPress:()=>setOrder('recent')},
  {label:'Name A–Z',onPress:()=>setOrder('name-asc')},
  {label:'Name Z–A',onPress:()=>setOrder('name-desc')}
 ];
 const emptyState=<ListEmptyState
  title={normalized?'No Matching '+kind:'No '+kind}
  Icon={kind==='Foods'?Apple:kind==='Recipes'?CookingPot:UtensilsCrossed}
  description={normalized?'Try another search or clear the search field.':
   kind==='Foods'?'Foods saved to your library will appear here.':
   kind==='Recipes'?'Your saved recipes will appear here.':'Your saved meals will appear here.'}
  onCreate={create} createLabel={createLabel}/>;
 const nativeRows=categoryItems.map(item=>({
  key:item.id,title:item.name,subtitle:item.subtitle,
  onPress:()=>setEditing({kind,id:item.id})
 }));
 return <Shell active="/library" scrollContent={!native} stickyHeader={progress=><PageHeader
  title={kind} onBack={back} backPreviewLabel="Library" progress={progress}
  actionGroup={{sortOptions,onCreate:create}}/>}>
  <View style={{paddingHorizontal:native?spacing.screen:0,marginBottom:spacing.sm}}>
   <SearchField presentation="glass" value={query} onChangeText={setQuery}
    placeholder={'Search '+kind} label={'Search '+kind} testID="library-category-search"/>
  </View>
  {categoryItems.length?(native?
   <NativeGroupedList sections={[{key:kind,rows:nativeRows}]}/>:
   <View testID={'personal-library-category-'+kind.toLowerCase()} style={{gap:spacing.md,flex:1}}>
    <ListGroup>
     {categoryItems.map((item,index)=><ListRow index={index}
      key={item.id} label={item.name} subtitle={item.subtitle}
      onPress={()=>setEditing({kind,id:item.id})}/>)}
    </ListGroup>
   </View>):
   <View testID={'personal-library-category-'+kind.toLowerCase()}
    style={{flex:1,justifyContent:'center',paddingHorizontal:native?spacing.screen:0}}>
    {emptyState}
   </View>}
  <PersonalLibraryEditorHost selection={editing} onClose={()=>setEditing(null)}/>
 </Shell>;
}
