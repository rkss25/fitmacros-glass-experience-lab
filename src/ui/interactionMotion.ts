import {Platform,type ViewStyle} from 'react-native';
// Preserve immediate response, but never globally shrink a row, card or control.
export type PressKind='icon'|'control'|'row'|'card'|'selection';
/** Canonical route and modal transition ownership.
 * Different presentation roles keep distinct motion, but every consumer of
 * a role uses these same presets. Native platform navigation retains push/pop.
 */
export const transitions={
 // NativeTabs are Apple-owned (including the Search-role Plus). Never
 // animate the root tab navigator as though it were a pushed detail page.
 tabRoot:{animation:'none' as const},
 // Every secondary page inherits this one native Stack push/pop preset.
 detailPage:Platform.OS==='ios'?
  {animation:'simple_push' as const,animationDuration:290}:
  {animation:'slide_from_right' as const},
 floating:{
  ios:{enterY:6,enterScale:1,enterMs:145,exitY:6,exitScale:1,exitMs:105},
  // Contextual menus stay anchored; no rubbery scale or positional jump.
  anchored:{enterY:0,enterScale:1,enterMs:145,exitY:0,exitScale:1,exitMs:170},
  // A short ordinary confirmation entrance, not glass spring physics.
  centered:{enterY:12,enterScale:.97,enterMs:145,exitY:14,exitScale:.98,exitMs:170}
 },
 fixed:{enterMs:280,exitMs:230},
 // Delay the dock's opacity-only reveal until after the native search
 // layout settles; no separate system tabbar hide animation is introduced.
 taskDock:{revealMs:145}
} as const;
/** Legacy motion naming remains for current consumers without parallel values. */
export const motion={floatingExit:transitions.floating.anchored.exitMs,nav:285,selection:190,content:220,reorder:270,pressRelease:150} as const;
export function pressFeedback(pressed:boolean,kind:PressKind='control'):ViewStyle{
 const pressedOpacity=(kind==='row'||kind==='card') ? .96 : .91;
 return {opacity:pressed?pressedOpacity:1,
  ...(Platform.OS==='web'?({transition:'opacity 140ms ease-out'} as unknown as ViewStyle):{})};
}
