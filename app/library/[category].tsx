import React,{useState} from 'react';
import {useLocalSearchParams,useRouter,Redirect} from 'expo-router';
import {Platform,View} from 'react-native';
import {Host,RNHostView,VStack} from '@expo/ui/swift-ui';
import {padding} from '@expo/ui/swift-ui/modifiers';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Apple,CookingPot,UtensilsCrossed} from 'lucide-react-native';
import {Shell} from '../../src/ui/Shell';
import {PageHeader} from '../../src/ui/PageHeader';
import {SearchField} from '../../src/ui/SearchField';
import {useAppearance} from '../../src/ui/appearance';
import {usePersonalLibraryItems,personalLibraryKindFromSlug} from '../../src/ui/personalLibraryListing';
import {personalLibraryPresentation,selectPersonalLibraryCategory,type PersonalLibrarySort} from '../../src/ui/personalLibraryCategory';
import {PersonalLibraryEditorHost} from '../../src/ui/PersonalLibraryEditorHost';
import type {PersonalSelection} from '../../src/ui/PersonalLibraryEditor';
import {ListEmptyState,ListGroup,ListRow} from '../../src/ui/SharedList';
import {NativeGroupedList} from '../../src/ui/NativeGroupedList';
import {spacing} from '../../src/ui/tokens';
import {taskDockSafeAreaCompensation,taskDockKeyboardGap} from '../../src/ui/taskDockGeometry';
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
 const [order,setOrder]=useState<PersonalLibrarySort>('recent');
 const [editing,setEditing]=useState<PersonalSelection|null>(null);
 if(!kind)return <Redirect href="/library"/>;
 const presentation=personalLibraryPresentation[kind];
 const normalized=query.trim().toLocaleLowerCase();
 const categoryItems=selectPersonalLibraryCategory(items,kind,query,order);
 const back=()=>{if(router.canGoBack())router.back();else router.replace('/library');};
 const create=()=>setEditing({kind});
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
 const nativeRows=categoryItems.map(item=>({
  key:item.id,title:item.name,subtitle:item.subtitle,
  onPress:()=>setEditing({kind,id:item.id})
 }));
 // SwiftUI positions the flexible results and intrinsic-height search as
 // separate native stack siblings. RN never calculates keyboard travel.
 const content=<View testID="library-category-content" style={{flex:1,minHeight:0,
   justifyContent:categoryItems.length?'flex-start':'center'}}>
  {/* The entire empty composition is one child of the actual available
      viewport. No second flexible empty wrapper or independent button alignment. */}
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
    style={{width:'100%',paddingHorizontal:native?spacing.screen:0}}>
    {emptyState}
   </View>}
  </View>;
 const search=<View testID="library-category-bottom-search" style={{paddingHorizontal:native?spacing.screen:0}}>
   <SearchField presentation="glass" value={query} onChangeText={setQuery}
    placeholder={'Search '+presentation.title} label={'Search '+presentation.title} testID="library-category-search"/>
  </View>;
 // Match Quick Search's resting clearance once. A single constant inset
 // avoids a focus-driven vertical jump while the system keyboard animates.
 const dockClearance=Math.max(spacing.sm,taskDockSafeAreaCompensation(insets.bottom));
 return <Shell active="/library" scrollContent={!native} headerRowHeight={SECONDARY_SCREEN_HEADER_HEIGHT} nativeDockOwnsBottomInset={native} stickyHeader={progress=><PageHeader
  title={presentation.title} onBack={back} backPreviewLabel="Library" progress={progress}
  actionGroup={{sortOptions,onCreate:create}}/>}>
  {native?<Host style={{flex:1}} ignoreSafeArea="container" testID="library-native-keyboard-viewport">
   <VStack spacing={spacing.sm} modifiers={[padding({bottom:dockClearance})]}>
    <RNHostView>{content}</RNHostView>
    <RNHostView matchContents={{vertical:true}}>{search}</RNHostView>
   </VStack>
  </Host>:<View style={{flex:1,minHeight:0,gap:spacing.sm,paddingBottom:taskDockKeyboardGap}}>
   {content}{search}
  </View>}
  <PersonalLibraryEditorHost selection={editing} onClose={()=>setEditing(null)}/>
 </Shell>;
}
