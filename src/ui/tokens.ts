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
const LIGHT={cardPressed:'#E0E2E5',canvas:'#EEF0F1',paper:'#FFFFFF',ink:'#000000',muted:'#616873',quiet:'#9299A2',line:'#E8EAED',forest:'#159A46',forestDeep:'#0B7934',forestLight:'#E7F8EC',danger:'#C12B38',accent:'#16A34A',glass:'rgba(255,255,255,0.77)'};
const DARK={cardPressed:'#394653',canvas:'#121920',paper:'#293540',ink:'#F4F7FB',muted:'#B7C3CF',quiet:'#8F9DAA',line:'#3C4A57',forest:'#39D286',forestDeep:'#97EFBD',forestLight:'#163F30',danger:'#FF8992',accent:'#36C976',glass:'rgba(37,49,61,0.83)'};
const lightTracks={...nutrientTracks};
export function applyAppearancePalette(dark:boolean){
 isDarkPalette=dark;Object.assign(colors,dark?DARK:LIGHT);
 cardFill=dark?'#222C36':'#FBFCFD';flatTrackFill=cardFill;flatSelectionColor=dark?'rgba(163,179,198,.21)':'rgba(157,162,171,.19)';
 flatCardSurface.backgroundColor=cardFill;flatTrackSurface.backgroundColor=cardFill;
 Object.assign(nutrientTracks,dark?{calories:'#523037',protein:'#523F2D',carbohydrates:'#254D3B',total_fat:'#51482B',water:'#284551'}:lightTracks);
}
