import type {DishRecipe,EditableDish} from './dishRecipe';

export const nutrientKeys = [
  'calories','protein','carbohydrates','total_fat','fiber','total_sugars','added_sugars',
  'sugar_alcohols','net_carbs','saturated_fat','trans_fat','monounsaturated_fat',
  'polyunsaturated_fat','cholesterol','water','caffeine','alcohol','vitamin_a','vitamin_c',
  'vitamin_d','vitamin_e','vitamin_k','vitamin_b1','vitamin_b2','vitamin_b3',
  'vitamin_b6','vitamin_b9','vitamin_b12','calcium','iron','magnesium','potassium',
  'sodium','zinc','phosphorus','selenium','copper'
] as const;
export type NutrientKey = typeof nutrientKeys[number];
export type Nutrients = Record<NutrientKey, number | null>;
/** Reference-portion composition; child masses are already scaled to their parent component. */
export type FoodCompositionItem={id:string;name:string;grams:number;items?:FoodCompositionItem[]};
export type Food = {
  id: string; name: string; subtitle: string; source: string; sourceUrl: string;
  barcode: string | null; per100: Partial<Record<NutrientKey, number | null>>;
  /** fitmacros-owned logging defaults; never derived from the reference per-100 nutrient amount. */
  defaultLogAmount?: number; measureUnit?: 'g'|'mL'; gramsPerMl?: number;
  /** Optional shortcut for countable curated foods; mass remains the nutrition authority. */
  quantityGrams?: number; curated?: boolean; preparation?: 'raw'|'cooked';
  /** Legacy saved-user-food field, no longer source-derived or used for new curated definitions. */
  servingGrams?: number;
  /** Personal library update time; reference USDA data does not use this. */
  updatedAt?: number;
  /** Original creation instant, absent for legacy personal foods. */
  createdAt?: number;
  composition?: FoodCompositionItem[];
  /** Verified reference dish contribution at the default logging amount. */
  dish?: EditableDish; recipe?: DishRecipe;
};
export type Meal = 'Breakfast'|'Lunch'|'Dinner'|'Snack';
export type LogEntry = { id: string; foodId: string; foodName: string; date: string; meal: Meal; grams: number; nutrients: Nutrients; createdAt: number;
  /** Snapshot the fitmacros measuring presentation and optional count conversion. */
  measureUnit?: 'g'|'mL'; gramsPerMl?: number; quantityGrams?: number;
  /** Older saved entry compatibility only. */
  servingGrams?: number;
  /** Optional immutable reference-portion snapshot for newly logged items. */
  referenceAmount?: number; composition?: FoodCompositionItem[];
  /** Ingredient snapshot at the actual logged cooked weight, never a lookup. */
  dish?: EditableDish;
  /** Chosen serving count and per-serving amount in measureUnit, not the USDA reference. */
  portion?: {serving:number;weight:number}; };
export type Goal = 'lose'|'maintain'|'gain';
export type Activity = 'sedentary'|'light'|'moderate'|'very';
export type Profile = {
  name?: string;
  email: string; verifiedInDemo: true; birthday: string; bmrCalculationSex: 'male'|'female';
  heightCm: number; weightKg: number; activity: Activity; goal: Goal; targetWeightKg: number;
  weeklyPaceFraction: number; // selected percentage of weight per week; 0 for maintenance
};
export type Targets = { effectiveDate: string; calories: number; protein: number; carbohydrates: number; total_fat: number; };
export type WidgetMetric = NutrientKey|'weight'|'entries'|'streak'|'combined_macros';
export type InsightWidget = { id: string; metric: WidgetMetric };
export type DemoState = { goalsWidgets?: WidgetMetric[]; userFoods?: Food[];
  /** Explicit user-owned favorite references; no inferred or fabricated favorites. */
  favoriteFoodIds?: string[];
  userCollections?: import('./personalLibrary').LibraryCollection[]; deletedDemoEntryIds?:string[]; mode: 'welcome'|'active'|'onboarding'; profile: Profile; targets: Targets[];
  entries: LogEntry[]; widgets: InsightWidget[]; };
