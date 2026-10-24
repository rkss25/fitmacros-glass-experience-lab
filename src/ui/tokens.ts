import type {ViewStyle} from 'react-native';
// Shared four-point design rhythm. Keep platform-specific safe-area calculations in Shell.
export const spacing={hair:2,xs:4,sm:8,md:12,base:16,lg:20,xl:24,xxl:32,section:16,screen:17,widgetGap:10} as const;
export const radii={button:22,card:22,sheet:30} as const;
export const widgetHeight={daily:112,insights:174,combined:180} as const;
// Flat shared card surface for meal cards and clickable metric cards; no elevation or glass treatment.
// Calm solid content planes intentionally sit below luminous floating glass in the hierarchy.
export let cardFill='#FBFCFD';
// Flat navigation tracks and date-range controls are NOT ordinary content cards.
export let flatTrackFill=cardFill;
export let flatSelectionColor='rgba(157,162,171,.19)';
// Only intentional press feedback darkens matte content, never an idle card.

export const flatTrackSurface:ViewStyle={backgroundColor:flatTrackFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
export const flatCardSurface:ViewStyle={backgroundColor:cardFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
/** Reusable FixedModal material roles, never substitutions for ordinary page cards. */
export let fixedModalFill='#EEF0F1';
export let fixedModalCardFill=cardFill;
export const fixedModalCardSurface:ViewStyle={backgroundColor:fixedModalCardFill,borderRadius:radii.card,borderWidth:0,elevation:0,shadowOpacity:0};
export const colors={
 cardPressed:'#E0E2E5',
 canvas:'#EEF0F1',paper:'#FFFFFF',ink:'#000000',muted:'#616873',quiet:'#9299A2',
 line:'#E8EAED',forest:'#159A46',forestDeep:'#0B7934',forestLight:'#E7F8EC',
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

/** Shared appearance palette. Components rerender through AppearanceContext. */
export let isDarkPalette=false;
const LIGHT={cardPressed:'#E0E2E5',canvas:'#EEF0F1',paper:'#FFFFFF',ink:'#000000',muted:'#616873',quiet:'#9299A2',line:'#E8EAED',forest:'#159A46',forestDeep:'#0B7934',forestLight:'#E7F8EC',danger:'#C12B38',accent:'#16A34A',glass:'rgba(255,255,255,0.77)',orange:'#FF8725',rose:'#FB3C43',olive:'#1BC65D',violet:'#12BFF0'};
const DARK={cardPressed:'#353538',canvas:'#101012',paper:'#242427',ink:'#F6F6F7',muted:'#ADAEB5',quiet:'#888990',line:'#353539',forest:'#23B85B',forestDeep:'#73E09B',forestLight:'#153A25',danger:'#FF727B',accent:'#16A34A',glass:'rgba(35,35,38,0.91)'};
const lightTracks={...nutrientTracks};
const lightNutrientColors={...nutrientColors};
const lightMacroColors={...macroColors};
/** Dark surfaces stay neutral. Data colors increase in chroma and perceived brightness. */
/** Shared elevation roles: charcoal sheet, higher-contrast content card, restrained glass edge. */
export const fixedModalElevation={
 darkTopRim:'rgba(255,255,255,0.075)',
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
 cardFill=dark?'#202023':'#FBFCFD';flatTrackFill=cardFill;flatSelectionColor=dark?'rgba(175,175,184,.18)':'rgba(157,162,171,.19)';
 fixedModalFill=dark?'#1C1C1E':colors.canvas;
 fixedModalCardFill=dark?'#2C2C2F':cardFill;
 flatCardSurface.backgroundColor=cardFill;flatTrackSurface.backgroundColor=cardFill;
 fixedModalCardSurface.backgroundColor=fixedModalCardFill;
 Object.assign(nutrientTracks,dark?{calories:'#492528',protein:'#482F20',carbohydrates:'#1D3D2C',total_fat:'#3F371D',water:'#1A333C'}:lightTracks);
}
