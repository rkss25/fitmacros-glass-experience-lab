import React from 'react';
import {View} from 'react-native';
import {Host,List,Section,Button,HStack,VStack,Image,Spacer,Text as SwiftText,RNHostView} from '@expo/ui/swift-ui';
import {font,foregroundColor,listStyle,listSectionMargins,listRowInsets,frame,scrollContentBackground,listSectionSpacing,scrollEdgeEffectStyle,useScrollGeometryChange,alignmentGuide,accessibilityLabel} from '@expo/ui/swift-ui/modifiers';
import {colors,groupedMenuRow,sectionStackGap} from './tokens';
import {useAppearance} from './appearance';
import {groupedRowLabel} from './groupedRowLabel';
import {useShellNativeScroll,useShellContentInset} from './Shell';
import type {NativeGroupSection} from './NativeGroupedList.types';

/** Apple List owns native scrolling, row interaction and grouped presentation.
 * RNHostView preserves the EXACT same approved Lucide icons as fallback.
 * The native row separator uses the group's full leading width, not a label inset.
 */
export function NativeGroupedList({sections}:{sections:readonly NativeGroupSection[]}){
 useAppearance();
 const onShellScroll=useShellNativeScroll();
 const topContentInset=useShellContentInset();
 // SDK 58 SwiftUI List owns its scrolling; forward only its geometry to the
 // already-existing Shell header. Do not create a second native edge gradient.
 const geometryModifier=useScrollGeometryChange(geometry=>{
  onShellScroll?.(geometry.contentOffsetY);
 });
 return <Host style={{flex:1}} ignoreSafeArea={topContentInset>0?'all':undefined}
  testID="native-grouped-page-list">
  <List modifiers={[listStyle('insetGrouped'),scrollContentBackground('hidden'),
   listSectionSpacing(sectionStackGap),scrollEdgeEffectStyle('soft','top'),...(geometryModifier?[geometryModifier]:[])]}>
   {sections.map((section,index)=><Section key={section.key}
    // A native Section otherwise adds its own heading top margin ON TOP of
    // listSectionSpacing. Zero subsequent top margins; the first has only the
    // scrollable header inset owned by Shell.
    modifiers={[listSectionMargins({edges:'top',length:index===0?topContentInset:0})]}
    header={section.title?<SwiftText modifiers={[
     font({textStyle:section.headerStyle==='content'?'headline':'footnote',
      weight:section.headerStyle==='content'?'medium':'regular'}),
     foregroundColor(section.headerStyle==='content'?colors.ink:colors.muted)
    ]}>{section.title}</SwiftText>:undefined}>
    {section.rows.map(row=>{
     const RowIcon=row.Icon;
     return <Button key={row.key} onPress={row.onPress}
      modifiers={[
       listRowInsets({top:groupedMenuRow.verticalInset,bottom:groupedMenuRow.verticalInset,
        leading:groupedMenuRow.horizontalInset,trailing:groupedMenuRow.horizontalInset}),
       alignmentGuide('listRowSeparatorLeading',0),
       accessibilityLabel(groupedRowLabel(row.title,row.subtitle))
      ]}>
      <HStack spacing={groupedMenuRow.contentGap}
       modifiers={[frame({minHeight:groupedMenuRow.minHeight-2*groupedMenuRow.verticalInset})]}>
       {RowIcon?<RNHostView matchContents>
        <View pointerEvents="none" accessible={false}
         accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
         style={{width:groupedMenuRow.iconSize,height:groupedMenuRow.iconSize,alignItems:'center',justifyContent:'center'}}>
         <RowIcon size={groupedMenuRow.iconSize} color={row.iconColor??colors.accent}/>
        </View>
       </RNHostView>:null}
       <VStack alignment="leading" spacing={groupedMenuRow.labelGap}>
        <SwiftText modifiers={[font({textStyle:'body',weight:'regular'}),foregroundColor(colors.ink)]}>{row.title}</SwiftText>
        {row.subtitle?<SwiftText modifiers={[font({textStyle:'footnote',weight:'regular'}),foregroundColor(colors.muted)]}>{row.subtitle}</SwiftText>:null}
       </VStack>
       <Spacer/>
       <Image systemName="chevron.right" size={13} color={colors.ink}/>
      </HStack>
     </Button>;
    })}
    {section.rows.length===0&&section.emptyMessage?
     <SwiftText modifiers={[font({textStyle:'footnote'}),foregroundColor(colors.muted)]}>
      {section.emptyMessage}
     </SwiftText>:null}
   </Section>)}
  </List>
 </Host>;
}
