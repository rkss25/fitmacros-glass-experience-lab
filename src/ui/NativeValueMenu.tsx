export type NativeValueOption<T extends string>={value:T;label:string};
type Props<T extends string>={
 valueLabel:string;fieldLabel?:string;fieldContentWidth?:number;selected:readonly T[];options:readonly NativeValueOption<T>[];
 groupedValue?:boolean;multiple?:boolean;onSelect:(value:T,nextSelected:boolean)=>void;accessibilityName:string;
};
/** Unsupported platforms use the canonical anchored FloatingModal fallback. */
export function NativeValueMenu<T extends string>(props:Props<T>){void props;return null;}
