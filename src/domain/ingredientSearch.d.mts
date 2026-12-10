import type {Food} from './types';
export type IngredientSearchMetadata={kind:string;basis?:string;ingredientId:string;source?:string;url?:string;amount?:number;unit?:string;density?:number;coreKnown:boolean};
export function ingredientSearchMetadata(food:Food):IngredientSearchMetadata;
export function isIngredientMetadataEligible(meta:IngredientSearchMetadata|undefined):boolean;
export function eligibleIngredientFood(food:Food):boolean;
export function eligibleIngredientHit(hit:{food?:Food;ingredientMetadata?:IngredientSearchMetadata}):boolean;
