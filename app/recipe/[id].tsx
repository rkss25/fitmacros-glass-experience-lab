import React from 'react';
import {useLocalSearchParams,useRouter} from 'expo-router';
import {Text,View} from 'react-native';
import {useCatalog} from '../../src/data/catalogAccess';
import {PageHeader} from '../../src/ui/PageHeader';
import {Shell} from '../../src/ui/Shell';
import {ListGroup,ListContentRow,ListValueRow,ManagerSectionHeading} from '../../src/ui/SharedList';
import {useAppearance} from '../../src/ui/appearance';
import {colors,sectionStackGap,spacing,textRoles} from '../../src/ui/tokens';
import {displayNumber} from '../../src/ui/metricMath';

export default function RecipePage(){
 useAppearance();
 const router=useRouter(),catalog=useCatalog();
 const {id}=useLocalSearchParams<{id?:string}>();
 const recipe=typeof id==='string'?catalog.detail(id)?.recipe:undefined;
 return <Shell active="/library" stickyHeader={progress=><PageHeader title="Recipe" backPreviewLabel="Dishes" progress={progress}
  onBack={()=>{if(router.canGoBack())router.back();else router.replace('/library');}}/>}>
  {recipe?<View testID="verified-dish-recipe-page" style={{gap:sectionStackGap}}>
   <View>
    <ManagerSectionHeading label={recipe.name}/>
    <ListGroup>
     <ListValueRow label="Default logging serving" value="100 g"/>
     <ListValueRow label={recipe.yieldEvidence?.type==='fitmacros-estimate'?'Estimated finished yield':'Finished yield'}
      value={displayNumber(recipe.finishedBatchGrams)+' g'} index={1}/>
     {recipe.yieldEvidence?.type==='fitmacros-estimate'&&
      <ListValueRow label="Recipe nutrition" value="fitmacros estimate" index={2}/>}
    </ListGroup>
   </View>
   <View>
    {recipe.yieldEvidence?.type==='fitmacros-estimate'&&<Text style={{...textRoles.pageRowSubtitle,color:colors.muted,paddingTop:spacing.xs}}>{recipe.yieldEvidence.note}</Text>}
    <ManagerSectionHeading label="Ingredients"/>
    <ListGroup>{recipe.preparationInputs?recipe.preparationInputs.map((line,index)=><ListValueRow
      key={line.name+'-'+index} index={index} label={line.name}
      value={line.name.toLowerCase().includes('lihiya')?'Follow product directions':displayNumber(line.grams)+' g'+(line.processOnly?' · for cooking':'')}/>):
     recipe.ingredients.map((line,index)=><ListValueRow key={line.key} index={index}
      label={line.name} value={line.ingredientId==='ph-input-lye-water-food-grade'?'Follow product directions':displayNumber(line.grams)+' g · '+line.basis}/>)}</ListGroup>
   </View>
   <View>
    <ManagerSectionHeading label={recipe.id.startsWith('ph-chain-')?'Reference formulation':'Directions'}/>
    <ListGroup>{recipe.instructions.map((step,index)=><ListContentRow key={index} index={index} label={step}>
     <View style={{flexDirection:'row',gap:spacing.sm,alignItems:'flex-start'}}>
      <Text accessible={false} style={{fontSize:15,color:colors.accent}}>•</Text>
      <Text style={{...textRoles.pageRowLabel,color:colors.ink,flex:1}}>{step}</Text>
     </View>
    </ListContentRow>)}</ListGroup>
   </View>
  </View>:<Text style={{color:colors.muted}}>There’s no verified recipe for this dish yet.</Text>}
 </Shell>;
}
