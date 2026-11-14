import type {DateCalendarProps} from './DateCalendar.types';
export type {DateCalendarProps} from './DateCalendar.types';

/** TypeScript-only companion for the native DateCalendar.ios.tsx.
 * No custom calendar / month-year wheel is supported in the iOS-only Lab.
 */
export function DateCalendar(_props:DateCalendarProps):null {
 throw new Error('Native iOS calendar must resolve DateCalendar.ios.tsx.');
}
