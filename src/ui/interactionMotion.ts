import {Platform,type ViewStyle} from 'react-native';
// A quiet, shared touch vocabulary that never delays the underlying action.
export type PressKind='icon'|'control'|'row'|'card'|'selection';
export const motion={floatingExit:170,nav:285,selection:190,content:220} as const;
const scale:Record<PressKind,number>={icon:.95,control:.975,row:.99,card:.982,selection:.97};
export function pressFeedback(pressed:boolean,kind:PressKind='control'):ViewStyle{
 return {transform:[{scale:pressed?scale[kind]:1}],opacity:pressed?.9:1,
  ...(Platform.OS==='web'?({transition:'transform 155ms cubic-bezier(.2,.8,.2,1), opacity 155ms ease-out'} as unknown as ViewStyle):{})};
}
