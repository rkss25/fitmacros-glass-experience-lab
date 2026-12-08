import React,{useMemo,useRef,useState} from 'react';
import {useLocalSearchParams,useRouter,Redirect} from 'expo-router';
import {Platform,View} from 'react-native';
import {Host,RNHostView,VStack} from '@expo/ui/swift-ui';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Apple,CookingPot,UtensilsCrossed} from 'lucide-react-native';
import {Shell} from '../../src/ui/Shell';
import {PageHeader} from '../../src/ui/PageHeader';
import {QuickSearch,type QuickSearchHandle} from '../../src/ui/QuickSearch';
import {useCatalog} from '../../src/data/catalogAccess';
import {useAppearance} from '../../src/ui/appearance';
import {usePersonalLibraryItems,personalLibraryKindFromSlug} from '../../src/ui/personalLibraryListing';
import {personalLibraryPresentation,selectPersonalLibraryCategory,type PersonalLibrarySort} from '../../src/ui/personalLibraryCategory';
import {PersonalLibraryEditorHost} from '../../src/ui/PersonalLibraryEditorHost';
import type {PersonalSelection} from '../../src/ui/PersonalLibraryEditor';
import {ListEmptyState,ListGroup,ListRow} from '../../src/ui/SharedList';
import {NativeGroupedList} from '../../src/ui/NativeGroupedList';
import {spacing} from '../../src/ui/tokens';
import {SECONDARY_SCREEN_HEADER_HEIGHT} from '../../src/ui/headerMaterialMath';

/** Category pages reuse the same native secondary header, local search field,
 * grouped glass actions and Apple page-list owner as the rest of the Library.
 * Sorting/filtering never mutates saved personal food or collection records.
 */
export default function LibraryCategoryPage(){
 useAppearance();
 const router=useRouter();
 const insets=useSafeAreaInsets();
 const {category:slug}=useLocalSearchParams<{category:string}>();
 const kind=personalLibraryKindFromSlug(slug);
 const items=usePersonalLibraryItems();
 const [query,setQuery]=useState('');
 const [searchActive,setSearchActive]=useState(false);
 const quickSearch=useRef<QuickSearchHandle>(null);
 const [order,setOrder]=useState<PersonalLibrarySort>('recent');
 const [editing,setEditing]=useState<PersonalSelection|null>(null);
 const catalog=useCatalog();
 const published=useMemo(()=>kind==='Recipes'?catalog.browseDishes?.(query)??[]:[],[catalog,kind,query]);
 if(!kind)return <Redirect href="/library"/>;
 const presentation=personalLibraryPresentation[kind];
 const normalized=query.trim().toLocaleLowerCase();
 const categoryItems=selectPersonalLibraryCategory(items,kind,query,order);
 const back=()=>{quickSearch.current?.cancelSpeech();if(router.canGoBack())router.back();else router.replace('/library');};
 const create=()=>{quickSearch.current?.cancelSpeech();setEditing({kind});};
 const createLabel='Create '+presentation.singular.toLowerCase();
 const native=Platform.OS==='ios';
 const sortOptions=[
  {label:'Recently Updated',onPress:()=>setOrder('recent')},
  {label:'Name A–Z',onPress:()=>setOrder('name-asc')},
  {label:'Name Z–A',onPress:()=>setOrder('name-desc')}
 ];
 const emptyState=<ListEmptyState
  title={normalized?'No Matching '+presentation.title:'No '+presentation.title}
  Icon={kind==='Foods'?Apple:kind==='Recipes'?CookingPot:UtensilsCrossed}
  description={normalized?'Try another search or clear the search field.':presentation.emptyDescription}
  onCreate={create} createLabel={createLabel}/>;
 const nativeRows=[...published.map(food=>({
  key:food.id,title:food.name,subtitle:food.resultQualifier??food.subtitle,
  onPress:()=>{quickSearch.current?.cancelSpeech();router.push({pathname:'/recipe/[id]',params:{id:food.id}});}
 })),...categoryItems.map(item=>({
  key:item.id,title:item.name,subtitle:item.subtitle,
  onPress:()=>{quickSearch.current?.cancelSpeech();setEditing({kind,id:item.id});}
 }))];
 // SwiftUI positions the flexible results and intrinsic-height search as
 // separate native stack siblings. RN never calculates keyboard travel.
 const content=<View testID="library-category-content" style={{flex:1,minHeight:0,
   justifyContent:nativeRows.length?'flex-start':'center'}}>
  {/* The entire empty composition is one child of the actual available
      viewport. No second flexible empty wrapper or independent button alignment. */}
  {nativeRows.length?(native?
   <NativeGroupedList sections={[{key:kind,rows:nativeRows}]}/>:
   <View testID={'personal-library-category-'+kind.toLowerCase()} style={{gap:spacing.md,flex:1}}>
    <ListGroup>
     {nativeRows.map((item,index)=><ListRow index={index}
      key={item.key} label={item.title} subtitle={item.subtitle}
      onPress={item.onPress}/>)}
    </ListGroup>
   </View>):
   <View testID={'personal-library-category-'+kind.toLowerCase()}
    style={{width:'100%',paddingHorizontal:native?spacing.screen:0}}>
    {emptyState}
   </View>}
  </View>;
 const search=<View testID="library-category-bottom-search" style={{paddingHorizontal:native?spacing.screen:0}}>
   <QuickSearch ref={quickSearch} mode="search" placement="inline" value={query} onChangeText={setQuery}
    active={searchActive} onActivate={()=>setSearchActive(true)} onClose={()=>setSearchActive(false)}
    placeholder={'Search '+presentation.title} label={'Search '+presentation.title} testID="library-category-search"
    rootBottomInset={insets.bottom} enabled={editing===null}/>
  </View>;
 // The shared search dock owns both resting and focused clearance.
 return <Shell active="/library" scrollContent={!native} headerRowHeight={SECONDARY_SCREEN_HEADER_HEIGHT} nativeDockOwnsBottomInset={native} stickyHeader={progress=><PageHeader
  title={presentation.title} onBack={back} backPreviewLabel="Library" progress={progress}
  actionGroup={{sortOptions,onCreate:create}}/>}>
  {native?<Host style={{flex:1}} ignoreSafeArea="container" testID="library-native-keyboard-viewport">
   <VStack spacing={spacing.sm}>
    <RNHostView>{content}</RNHostView>
    <RNHostView matchContents={{vertical:true}}>{search}</RNHostView>
   </VStack>
  </Host>:<View style={{flex:1,minHeight:0,gap:spacing.sm}}>
   {content}{search}
  </View>}
  <PersonalLibraryEditorHost selection={editing} onClose={()=>setEditing(null)}/>
 </Shell>;
}
