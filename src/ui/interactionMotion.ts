import {Platform,type ViewStyle} from 'react-native';
// Preserve immediate response, but never globally shrink a row, card or control.
export type PressKind='icon'|'control'|'row'|'card'|'selection';
export const motion={floatingExit:170,nav:285,selection:190,content:220} as const;
export function pressFeedback(pressed:boolean,kind:PressKind='control'):ViewStyle{
 const pressedOpacity=(kind==='row'||kind==='card') ? .96 : .91;
 return {opacity:pressed?pressedOpacity:1,
  ...(Platform.OS==='web'?({transition:'opacity 140ms ease-out'} as unknown as ViewStyle):{})};
}
