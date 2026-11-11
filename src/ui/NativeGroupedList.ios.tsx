import React from 'react';
import {Host,List,Section,Button,HStack,VStack,Image,Spacer,Text as SwiftText} from '@expo/ui/swift-ui';
import {buttonStyle,font,foregroundColor,listStyle} from '@expo/ui/swift-ui/modifiers';
import {colors} from './tokens';
import {useAppearance} from './appearance';
import type {NativeGroupSection} from './NativeGroupedList.types';

/** Native iOS system grouping, row feedback and scrolling have one owner.
 * Must be placed in a non-scrolling Shell content host.
 */
export function NativeGroupedList({sections}:{sections:readonly NativeGroupSection[]}){
 useAppearance();
 return <Host style={{flex:1}} testID="native-grouped-page-list">
  <List modifiers={[listStyle('insetGrouped')]}>
   {sections.map(section=><Section key={section.key} title={section.title??''}>
    {section.rows.map(row=><Button key={row.key} onPress={row.onPress}
     modifiers={[buttonStyle('plain')]}>
     <HStack spacing={12}>
      {row.systemImage?<Image systemName={row.systemImage} size={21} color={colors.ink}/>:null}
      <VStack alignment="leading" spacing={3}>
       <SwiftText modifiers={[font({textStyle:'body',weight:'regular'}),foregroundColor(colors.ink)]}>{row.title}</SwiftText>
       {row.subtitle?<SwiftText modifiers={[font({textStyle:'footnote'}),foregroundColor(colors.muted)]}>{row.subtitle}</SwiftText>:null}
      </VStack>
      <Spacer/>
      <Image systemName="chevron.right" size={13} color={colors.quiet}/>
     </HStack>
    </Button>)}
    {section.rows.length===0&&section.emptyMessage?
     <SwiftText modifiers={[font({textStyle:'footnote'}),foregroundColor(colors.muted)]}>
      {section.emptyMessage}
     </SwiftText>:null}
   </Section>)}
  </List>
 </Host>;
}
