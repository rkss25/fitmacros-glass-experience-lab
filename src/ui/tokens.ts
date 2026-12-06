import {type ViewStyle} from 'react-native';
/** Canonical functional control sizes; variants express roles, not screens. */
export const controlSizes={icon:44,taskAction:50,confirmation:48,field:54} as const;
/** One full-width accent-tinted secondary CTA shared by Nutrient Totals and
 * Manual Entry. The source MatteAction owns the material and press feedback;
 * consumers provide only icon/label and optional outer section spacing. */
export const fullWidthAccentTintActionStyle:ViewStyle={
 width:'100%',minHeight:50,borderRadius:25,flexDirection:'row',
 alignItems:'center',justifyContent:'center',gap:9
};
/** Existing restrained typography roles, shared without imposing numeric native SwiftUI fonts. */
export const textRoles={
 pageRowLabel:{fontSize:16,fontWeight:'400' as const},
 pageRowSubtitle:{fontSize:13,lineHeight:18},
 contextualLabel:{fontSize:14.5,fontWeight:'400' as const},
 fieldLabel:{fontSize:15,fontWeight:'500' as const},
 confirmationBody:{fontSize:16,lineHeight:23,fontWeight:'400' as const},
 confirmationAction:{fontSize:16,fontWeight:'500' as const},
 floatingDialogTitle:{fontSize:17,fontWeight:'600' as const},
 floatingDialogBody:{fontSize:15,lineHeight:20,fontWeight:'400' as const}
} as const;
// Shared four-point design rhythm. Keep platform-specific safe-area calculations in Shell.
export const spacing={hair:2,xs:4,sm:8,md:12,base:16,lg:20,xl:24,xxl:32,section:16,screen:17,widgetGap:10} as const;
/** Compact centered dialog composition, not a device-corner-radius contract. */
export const compactDialogLayout={maxWidth:340,sideInset:spacing.xxl,accessibleSideInset:spacing.screen,
 contentInset:spacing.base,textInset:spacing.md,headerGap:spacing.sm,bodyGap:spacing.md,
 actionGap:spacing.sm,backdrop:'rgba(0,0,0,.24)'} as const;
/** Match the EXISTING 14pt Logs meal-section stack on other list screens. */
/** Canonical grouped page-menu row geometry for RN and SwiftUI renderers.
 * Rich food/nutrient rows can grow to fit their approved contents; contextual
 * system pop-up menus are a separate Apple-owned interaction role.
 */
export const groupedMenuRow={minHeight:64,verticalInset:10,horizontalInset:16,
 iconSize:23,contentGap:13,labelGap:3} as const;
export const sectionStackGap=14;
/** Primary section heading geometry is shared by Logs and logging sheets. */
export const sectionHeading={minHeight:44,fontSize:18,fontWeight:'500' as const};
/** Canonical semantic radii: sibling roles match across all screens while
 * circles and pills derive their curve from physical dimensions.
 * A floating option follows its 23pt parent inset by 6pt.
 */
export const radii={
 button:22,card:22,sheet:30,
 fixedModalTop:34,floating:23,floatingInset:6,floatingOption:17,
 field:16,innerCard:20,row:13,listRow:17,panel:24
} as const;
export const widgetHeight={daily:92,insights:174,combined:180} as const;
/** Compact metric-card typography. Shared across native/web without changing reading-page text. */
export const widgetText={title:15,supporting:12,unit:12.5,micro:11.5} as const;
/** Plot labels have a different density role from card titles and body copy. */
export const chartText={yAxis:12,compactYAxis:11,xAxis:12} as const;
// Flat shared card surface for meal cards and clickable metric cards; no elevation or glass treatment.
// Calm solid content planes intentionally sit below luminous floating glass in the hierarchy.
export function cardFillForAppearance(dark:boolean):string{
 return dark?'#1C1C1D':'#FFFFFF';
}
export let cardFill=cardFillForAppearance(false);
// Flat navigation tracks and date-range controls are NOT ordinary content cards.
export let flatTrackFill=cardFill;
/** Shared light silver: translucent resting selector, opaque matte press plane,
 * and a delicate tint over truly refractive native iOS glass. */
const LIGHT_SILVER={fill:'rgba(173,183,196,.18)',solid:'#E7E7EB',glassTint:'rgba(173,183,196,.10)'};
const DARK_SILVER={fill:'rgba(205,212,222,.15)',solid:'#3A3C41',glassTint:'rgba(205,212,222,.10)'};
export let neutralSilverFill=LIGHT_SILVER.fill;
export let neutralSilverSurface=LIGHT_SILVER.solid;
export let neutralSilverGlassTint=LIGHT_SILVER.glassTint;
export let flatSelectionColor=neutralSilverFill;
export let flatSelectionSolid=neutralSilverSurface;
/** One neutral, flat selection material for bottom nav, period tabs and compact selectors. */
/** Glass-only pressed illumination: translucent light, not neutral matte shading. */
export let pressOverlayFill='rgba(255,255,255,.42)';
/** Theme-aware field fill; unlike blue accent actions, fields carry no semantic color. */
export let searchFieldFill='#E9E9ED';
// Only explicitly opted-in feedback paints the pale-silver material, never an idle card.

export const flatTrackSurface:ViewStyle={backgroundColor:flatTrackFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
export const flatCardSurface:ViewStyle={backgroundColor:cardFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
/** Reusable FixedModal material roles, never substitutions for ordinary page cards. */
export let fixedModalFill='#F2F2F6';
export function fixedModalCardFillForAppearance(dark:boolean):string{
 return dark?'#2C2C2D':cardFillForAppearance(false);
}
export let fixedModalCardFill=fixedModalCardFillForAppearance(false);
export const fixedModalCardSurface:ViewStyle={backgroundColor:fixedModalCardFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
/** One canonical blue accent for native iOS and React Native consumers.
 * Theme variants live here only. Buttons, calendar, tabs and text read this. */
export const accentPalette={
 light:{accent:'#007AFF',pressed:'#0066D6',tint:'rgba(0,122,255,.13)',tintPressed:'rgba(0,122,255,.23)'},
 dark:{accent:'#0A84FF',pressed:'#006BDB',tint:'rgba(10,132,255,.16)',tintPressed:'rgba(10,132,255,.28)'}
} as const;
export function accentColorForAppearance(dark:boolean):string{
 return dark?accentPalette.dark.accent:accentPalette.light.accent;
}
export const colors={
 cardPressed:neutralSilverSurface,selectionPressed:neutralSilverSurface,sheetPressed:neutralSilverSurface,floatingPressed:neutralSilverSurface,
 accentPressed:accentPalette.light.pressed,accentTint:accentPalette.light.tint,accentTintPressed:accentPalette.light.tintPressed,dangerPressed:'#EDD1D4',modalCardPressed:neutralSilverSurface,confirmationLightPressed:'rgba(232,236,239,.88)',
 canvas:'#F2F2F6',paper:'#FFFFFF',ink:'#000000',muted:'#727278',quiet:'#8A8A8D',
 line:'#E5E5E9',
 orange:'#FF8725',rose:'#FB3C43',olive:'#1BC65D',violet:'#12BFF0',danger:'#C12B38',
 accent:accentPalette.light.accent,glass:'rgba(255,255,255,0.77)',micro:'#5686D6',
};
export const nutrientColors={
 calories:'#FB3C43',protein:'#FF8725',carbohydrates:'#1BC65D',total_fat:'#E8B917',water:'#12BFF0',
};
export const nutrientTracks={
 calories:'#FDE4E5',protein:'#FFE9D5',carbohydrates:'#DCF8E8',total_fat:'#FAF0C6',water:'#DDF7FE',
};
export const macroColors={...nutrientColors};
export const mealColors={
 Breakfast:'#A855F7',Lunch:'#3B82F6',Dinner:'#FF5F8F',Snack:'#14C8B0',
} as const;
export function metricColor(metric:string):string{
 return macroColors[metric as keyof typeof macroColors]??(metric==='streak'?'#C69B32':metric==='serving'?'#727278':colors.micro);
}

export type MatteSurface='content'|'modal-card'|'modal-sheet'|'floating';
export type MatteKind='selection'|'confirmation'|'neutral'|'row'|'card'|'chip'|'accent'|'accentTint'|'danger'|'text';
export type MatteFeedback='none'|'darken'|'lighten';
/** Resting materials and temporary press feedback are independent.
 * No control gets a pressed fill without an explicit, approved opt-in. */
export function mattePaint(kind:MatteKind,surface:MatteSurface='content',
 selected=false,selectionTone:'neutral'|'accent'='neutral',feedback:MatteFeedback='none'):{
 rest:string;pressed:string;
}{
 const base=surface==='modal-card'?fixedModalCardFill:
  surface==='modal-sheet'?fixedModalFill:cardFill;
 const down=surface==='modal-card'?colors.modalCardPressed:
  surface==='modal-sheet'?colors.sheetPressed:
  surface==='floating'?colors.floatingPressed:colors.cardPressed;
 const rest=kind==='text'?'transparent':kind==='selection'?(selected?(selectionTone==='accent'?colors.accent:flatSelectionColor):'transparent'):
  kind==='confirmation'||kind==='neutral'?flatSelectionColor:
  kind==='chip'?(selected?flatSelectionColor:colors.paper):
  kind==='card'?base:kind==='accent'?colors.accent:kind==='accentTint'?colors.accentTint:
  kind==='danger'?'#F9ECEB':'transparent';
 // A text-only action never paints a row-shaped background on press.
 if(kind==='text'||feedback==='none')return {rest,pressed:rest};
 if(feedback==='lighten')return {rest,pressed:kind==='confirmation'?colors.confirmationLightPressed:rest};
 // Interactive dropdown options paint ONLY their transient press plane.
 // Persistent selection is shown by the option's check/typography, not a
 // competing selected-row background that changes during touch release.
 if(kind==='selection')return {rest:'transparent',pressed:down};
 if(kind==='confirmation'||kind==='neutral')return {rest,pressed:colors.selectionPressed};
 if(kind==='chip')return {rest,pressed:selected?colors.selectionPressed:colors.cardPressed};
 if(kind==='accent')return {rest,pressed:colors.accentPressed};
 if(kind==='accentTint')return {rest,pressed:colors.accentTintPressed};
 if(kind==='danger')return {rest,pressed:colors.dangerPressed};
 return {rest,pressed:down};
}

/** Shared appearance palette. Components rerender through AppearanceContext. */
export let isDarkPalette=false;
const LIGHT={cardPressed:LIGHT_SILVER.solid,selectionPressed:LIGHT_SILVER.solid,sheetPressed:LIGHT_SILVER.solid,floatingPressed:LIGHT_SILVER.solid,accentPressed:accentPalette.light.pressed,accentTint:accentPalette.light.tint,accentTintPressed:accentPalette.light.tintPressed,dangerPressed:'#EDD1D4',modalCardPressed:LIGHT_SILVER.solid,confirmationLightPressed:'rgba(232,236,239,.88)',canvas:'#F2F2F6',paper:'#FFFFFF',ink:'#000000',muted:'#727278',quiet:'#8A8A8D',line:'#E5E5E9',danger:'#C12B38',accent:accentPalette.light.accent,glass:'rgba(255,255,255,0.77)',orange:'#FF8725',rose:'#FB3C43',olive:'#1BC65D',violet:'#12BFF0'};
const DARK={cardPressed:DARK_SILVER.solid,selectionPressed:DARK_SILVER.solid,sheetPressed:DARK_SILVER.solid,floatingPressed:DARK_SILVER.solid,accentPressed:accentPalette.dark.pressed,accentTint:accentPalette.dark.tint,accentTintPressed:accentPalette.dark.tintPressed,dangerPressed:'#EDD1D4',modalCardPressed:DARK_SILVER.solid,confirmationLightPressed:'rgba(104,107,116,.45)',canvas:'#000000',paper:'#1C1C1D',ink:'#FFFFFF',muted:'#B3B3B8',quiet:'#98989E',line:'#3A3A3C',danger:'#FF727B',accent:accentPalette.dark.accent,glass:'rgba(44,44,45,0.91)'};
/** Exact scene color for native navigation and screen content on the same render. */
export function navigationCanvasColor(dark:boolean){return dark?DARK.canvas:LIGHT.canvas;}
const lightTracks={...nutrientTracks};
const lightNutrientColors={...nutrientColors};
const lightMacroColors={...macroColors};
/** Shared elevation roles: charcoal sheet, higher-contrast content card, restrained glass edge. */
export const fixedModalElevation={
 darkBackdrop:'rgba(0,0,0,0.57)',
 lightBackdrop:'rgba(18,25,21,.28)',
 darkShadowOpacity:0.35,
 darkShadowRadius:18,
} as const;
export function applyAppearancePalette(dark:boolean){
 isDarkPalette=dark;Object.assign(colors,dark?DARK:LIGHT);
 Object.assign(colors,{orange:'#FF8725',rose:'#FB3C43',olive:'#1BC65D',violet:'#12BFF0'});
 Object.assign(nutrientColors,lightNutrientColors);
 Object.assign(macroColors,lightMacroColors);
 cardFill=cardFillForAppearance(dark);flatTrackFill=cardFill;
 const silver=dark?DARK_SILVER:LIGHT_SILVER;
 neutralSilverFill=silver.fill;neutralSilverSurface=silver.solid;
 neutralSilverGlassTint=silver.glassTint;
 flatSelectionColor=neutralSilverFill;
 flatSelectionSolid=neutralSilverSurface;
 pressOverlayFill=dark?'rgba(255,255,255,.18)':'rgba(255,255,255,.42)';
 searchFieldFill=dark?'#2C2C2D':'#E9E9ED';
 fixedModalFill=dark?'#1C1C1D':colors.canvas;
 fixedModalCardFill=fixedModalCardFillForAppearance(dark);
 flatCardSurface.backgroundColor=cardFill;flatTrackSurface.backgroundColor=cardFill;
 fixedModalCardSurface.backgroundColor=fixedModalCardFill;
 Object.assign(nutrientTracks,dark?{calories:'#492528',protein:'#482F20',carbohydrates:'#1D3D2C',total_fat:'#3F371D',water:'#1A333C'}:lightTracks);
}
