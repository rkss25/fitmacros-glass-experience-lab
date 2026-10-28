/** Non-iOS Plus deliberately uses the canonical accent glass control.
 * Native iOS has its own LiquidPlusAction.ios.tsx for system Liquid Glass.
 * No custom hold/drag/deformation is needed on web, PWA or Android.
 */
export {LiquidAccentAction as LiquidPlusAction} from './LiquidAccentAction';
