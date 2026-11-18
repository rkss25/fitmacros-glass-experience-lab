import {spacing} from './tokens';

/** One optically narrower dock role for the native Log Food composer.
 * The content gutter and other screens remain completely unchanged.
 * The same width applies with and without a software keyboard.
 */
export const taskDockExtraSideInset=spacing.md;
export const taskDockKeyboardGap=14;

/** The full-screen composer already owns spacing.screen inside its body.
 * The Shell adds only the remaining home-indicator clearance. In total,
 * bottom clearance is max(safe-area bottom, shared horizontal gutter).
 * Do NOT add the entire safe-area inset a second time.
 */
export function taskDockSafeAreaCompensation(bottomInset:number):number{
 if(!Number.isFinite(bottomInset))return 0;
 return Math.max(0,bottomInset-spacing.screen);
}
