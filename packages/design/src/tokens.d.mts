export type Role='bg'|'surface'|'raised'|'text'|'muted'|'outline'|'accent'|'onAccent'|'calories'|'protein'|'carbs'|'fats'|'glass';
export declare const colors:Readonly<Record<'light'|'dark',Readonly<Record<Role,string>>>>;
export declare const radius:Readonly<{card:number;control:number}>;
export declare const motion:Readonly<{fast:number;standard:number}>;
