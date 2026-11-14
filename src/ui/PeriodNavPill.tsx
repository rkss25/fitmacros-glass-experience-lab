/** Compile-time contract only: iOS renders PeriodNavPill.ios.tsx.
 * The retired custom React Native arrow control must not silently reappear.
 */
export type PeriodNavPillProps={
 label:string;onPrevious:()=>void;onNext:()=>void;nextDisabled?:boolean;
 testID?:string;previousLabel?:string;nextLabel?:string;
};
export function PeriodNavPill(_props:PeriodNavPillProps):null {
 throw new Error('Native iOS period navigation must resolve PeriodNavPill.ios.tsx.');
}
