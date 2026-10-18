import type {FoodDefinition,FoodLog,Nutrition,Category} from '@fitmacros/domain/nutrition';
export type ThemeMode='system'|'light'|'dark';
export type AccentMode='forest'|'apricot'|'iris';
export type Persona='active'|'new'|'busy';
export type WeightRecord={id:string;date:string;weightKg:number};
export type Ledger={
 schemaVersion:number;anchor:string;persona:Persona;foods:FoodDefinition[];logs:FoodLog[];
 weightLogs:WeightRecord[];targets:Nutrition & {weightKg:number;goalWeightKg:number};
 preferences:{theme:ThemeMode;accent:string};nextId:number
};
export type LedgerAction=
 | {type:'RESTORE';ledger:Ledger}
 | {type:'RESET';anchor?:string;persona?:Persona}
 | {type:'SET_THEME';theme:ThemeMode}
 | {type:'SET_ACCENT';accent:AccentMode}
 | {type:'LOG_FOOD';foodId:string;date:string;time?:string;category:Category;servings:number}
 | {type:'DELETE_LOG';id:string}
 | {type:'ADD_WEIGHT';date:string;weightKg:number}
 | {type:'CREATE_FOOD';food:Omit<FoodDefinition,'id'>};
export declare const SCHEMA_VERSION:number;
export declare const DEMO_PERSONAS:readonly {id:Persona;label:string}[];
export declare const foodArt:Readonly<Record<string,{emoji:string;background:string}>>;
export declare function shiftDay(day:string,delta:number):string;
export declare function todayLocal(now?:Date):string;
export declare function seedLedger(anchor?:string,persona?:Persona):Ledger;
export declare function isLedgerShape(data:unknown):data is Ledger;
export declare function transitionLedger(state:Ledger,action:LedgerAction):Ledger;
export declare function selectToday(state:Ledger,day:string):{
 date:string;logs:FoodLog[];totals:Nutrition;mealGroups:Record<Category,FoodLog[]>;weights:WeightRecord[]
};
export declare function selectInsights(state:Ledger,anchor:string,days?:number):{
 trend:(Nutrition&{date:string})[];weightLogs:WeightRecord[];targets:Ledger['targets']
};
