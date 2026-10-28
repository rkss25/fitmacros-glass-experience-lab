import type {ViewStyle} from 'react-native';
// Shared four-point design rhythm. Keep platform-specific safe-area calculations in Shell.
export const spacing={hair:2,xs:4,sm:8,md:12,base:16,lg:20,xl:24,xxl:32,section:16,screen:17,widgetGap:10,
 rowInset:12,cardInset:16,sectionGap:20,pageGap:24} as const;
/** Semantic text roles. Readable body content is 17pt; compact labels are
 * reserved for space-constrained data, graphs and bottom navigation.
 * React Native Text/TextInput retain system font scaling by default.
 */
export const typography={
 nav:11.5,micro:12,data:13,caption:14,secondary:15,body:17,emphasis:18,
 section:20,sectionLarge:23,page:25,metric:27,hero:28,display:34,
 captionLine:20,secondaryLine:22,bodyLine:25
} as const;
/** Density measured by purpose instead of arbitrary per-screen padding. */
export const density={listRow:60,controlRow:48,cardInset:spacing.cardInset,
 sectionGap:spacing.sectionGap,pageGap:spacing.pageGap} as const;
/** Canonical semantic radii: sibling roles match across all screens while
 * circles and pills derive their curve from physical dimensions.
 * A floating option follows its 23pt parent inset by 6pt.
 */
export const radii={
 button:22,card:22,sheet:30,
 fixedModalTop:28,floating:23,floatingInset:6,floatingOption:17,
 field:16,innerCard:20,row:13,listRow:17,panel:24
} as const;
export const widgetHeight={daily:112,insights:174,combined:180} as const;
// Flat shared card surface for meal cards and clickable metric cards; no elevation or glass treatment.
// Calm solid content planes intentionally sit below luminous floating glass in the hierarchy.
export let cardFill='#FBFCFD';
// Flat navigation tracks and date-range controls are NOT ordinary content cards.
export let flatTrackFill=cardFill;
export let flatSelectionColor='rgba(100,108,117,.24)';
export let flatSelectionSolid='#CACDD1';
/** One neutral, flat selection material for bottom nav, period tabs and compact selectors. */
/** Glass-only pressed illumination: translucent light, not neutral matte shading. */
export let pressOverlayFill='rgba(255,255,255,.42)';
/** Theme-aware field fill; unlike action green, fields carry no semantic color. */
export let searchFieldFill='#E9ECEA';
// Only intentional press feedback darkens matte content, never an idle card.

export const flatTrackSurface:ViewStyle={backgroundColor:flatTrackFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
export const flatCardSurface:ViewStyle={backgroundColor:cardFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
/** Reusable FixedModal material roles, never substitutions for ordinary page cards. */
export let fixedModalFill='#EEF0F1';
export let fixedModalCardFill=cardFill;
export const fixedModalCardSurface:ViewStyle={backgroundColor:fixedModalCardFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
export const colors={
 cardPressed:'#E0E2E5',selectionPressed:'rgba(100,108,117,.36)',sheetPressed:'#E0E2E5',floatingPressed:'#E0E2E5',
 accentPressed:'#13883E',dangerPressed:'#EDD1D4',modalCardPressed:'#E0E2E5',confirmationLightPressed:'rgba(232,236,239,.88)',
 canvas:'#EEF0F1',paper:'#FFFFFF',ink:'#000000',muted:'#616873',quiet:'#9299A2',
 line:'#E8EAED',
 orange:'#FF8725',rose:'#FB3C43',olive:'#1BC65D',violet:'#12BFF0',danger:'#C12B38',
 accent:'#16A34A',glass:'rgba(255,255,255,0.77)',micro:'#5686D6',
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
 return macroColors[metric as keyof typeof macroColors]??(metric==='streak'?'#C69B32':colors.micro);
}

export type MatteSurface='content'|'modal-card'|'modal-sheet'|'floating';
export type MatteKind='selection'|'confirmation'|'neutral'|'row'|'card'|'chip'|'accent'|'danger';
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
 const rest=kind==='selection'?(selected?(selectionTone==='accent'?colors.accent:flatSelectionColor):'transparent'):
  kind==='confirmation'||kind==='neutral'?flatSelectionColor:
  kind==='chip'?(selected?flatSelectionColor:colors.paper):
  kind==='card'?base:kind==='accent'?colors.accent:
  kind==='danger'?'#F9ECEB':'transparent';
 if(feedback==='none')return {rest,pressed:rest};
 if(feedback==='lighten')return {rest,pressed:kind==='confirmation'?colors.confirmationLightPressed:rest};
 // Interactive dropdown options paint ONLY their transient press plane.
 // Persistent selection is shown by the option's check/typography, not a
 // competing selected-row background that changes during touch release.
 if(kind==='selection')return {rest:'transparent',pressed:down};
 if(kind==='confirmation'||kind==='neutral')return {rest,pressed:colors.selectionPressed};
 if(kind==='chip')return {rest,pressed:selected?colors.selectionPressed:colors.cardPressed};
 if(kind==='accent')return {rest,pressed:colors.accentPressed};
 if(kind==='danger')return {rest,pressed:colors.dangerPressed};
 return {rest,pressed:down};
}

/** Shared appearance palette. Components rerender through AppearanceContext. */
export let isDarkPalette=false;
const LIGHT={cardPressed:'#E0E2E5',selectionPressed:'rgba(100,108,117,.36)',sheetPressed:'#E0E2E5',floatingPressed:'#E0E2E5',accentPressed:'#13883E',dangerPressed:'#EDD1D4',modalCardPressed:'#E0E2E5',confirmationLightPressed:'rgba(232,236,239,.88)',canvas:'#EEF0F1',paper:'#FFFFFF',ink:'#000000',muted:'#616873',quiet:'#9299A2',line:'#E8EAED',danger:'#C12B38',accent:'#16A34A',glass:'rgba(255,255,255,0.77)',orange:'#FF8725',rose:'#FB3C43',olive:'#1BC65D',violet:'#12BFF0'};
const DARK={cardPressed:'#17171A',selectionPressed:'rgba(5,5,7,.62)',sheetPressed:'#151518',floatingPressed:'#17171A',accentPressed:'#13883E',dangerPressed:'#EDD1D4',modalCardPressed:'#242427',confirmationLightPressed:'rgba(104,107,116,.45)',canvas:'#101012',paper:'#242427',ink:'#F6F6F7',muted:'#ADAEB5',quiet:'#888990',line:'#353539',danger:'#FF727B',accent:'#16A34A',glass:'rgba(35,35,38,0.91)'};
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
 cardFill=dark?'#202023':'#FBFCFD';flatTrackFill=cardFill;
 flatSelectionColor=dark?'rgba(5,5,7,.42)':'rgba(100,108,117,.24)';
 flatSelectionSolid=dark?'#151518':'#CACDD1';
 pressOverlayFill=dark?'rgba(255,255,255,.18)':'rgba(255,255,255,.42)';
 searchFieldFill=dark?'#242427':'#E9ECEA';
 fixedModalFill=dark?'#1C1C1E':colors.canvas;
 fixedModalCardFill=dark?'#2C2C2F':cardFill;
 flatCardSurface.backgroundColor=cardFill;flatTrackSurface.backgroundColor=cardFill;
 fixedModalCardSurface.backgroundColor=fixedModalCardFill;
 Object.assign(nutrientTracks,dark?{calories:'#492528',protein:'#482F20',carbohydrates:'#1D3D2C',total_fat:'#3F371D',water:'#1A333C'}:lightTracks);
}
