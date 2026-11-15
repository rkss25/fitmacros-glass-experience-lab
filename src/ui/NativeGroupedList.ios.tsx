import React from 'react';
import {View} from 'react-native';
import {Host,List,Section,Button,HStack,VStack,Image,Spacer,Text as SwiftText,RNHostView} from '@expo/ui/swift-ui';
import {accessibilityLabel,buttonStyle,contentShape,foregroundStyle,listStyle,shapes} from '@expo/ui/swift-ui/modifiers';
import {colors} from './tokens';
import {useAppearance} from './appearance';
import type {NativeGroupSection} from './NativeGroupedList.types';

/** Native SwiftUI List and Section use Apple's normal row paddings,
 * separators, colors, typography, highlighting and scrolling.
 * The only custom row content is fitmacros text and the existing brand icon.
 */
export function NativeGroupedList({sections}:{sections:readonly NativeGroupSection[]}){
 useAppearance();
 return <Host style={{flex:1}} testID="native-grouped-page-list">
  <List modifiers={[listStyle('insetGrouped')]}>
   {sections.map(section=><Section key={section.key}
    header={section.title?<SwiftText>{section.title}</SwiftText>:undefined}>
    {section.rows.map(row=>{
     const RowIcon=row.Icon;
     return <Button key={row.key} onPress={row.onPress}
      modifiers={[buttonStyle('plain'),accessibilityLabel(row.subtitle?row.title+', '+row.subtitle:row.title)]}>
      <HStack spacing={12} modifiers={[contentShape(shapes.rectangle())]}>
       {RowIcon?<RNHostView matchContents>
        <View pointerEvents="none" accessible={false}
         accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
         style={{width:23,height:23,alignItems:'center',justifyContent:'center'}}>
         <RowIcon size={23} color={row.iconColor??colors.accent}/>
        </View>
       </RNHostView>:null}
       <VStack alignment="leading" spacing={3}>
        <SwiftText>{row.title}</SwiftText>
        {row.subtitle?<SwiftText modifiers={[foregroundStyle(colors.muted)]}>{row.subtitle}</SwiftText>:null}
       </VStack>
       <Spacer/>
       <Image systemName="chevron.right" size={13} modifiers={[foregroundStyle(colors.quiet)]}/>
      </HStack>
     </Button>;
    })}
    {section.rows.length===0&&section.emptyMessage?
     <SwiftText>{section.emptyMessage}</SwiftText>:null}
   </Section>)}
  </List>
 </Host>;
}
