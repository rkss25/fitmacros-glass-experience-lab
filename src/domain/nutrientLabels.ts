/** Canonical human-readable nutrient labels. Category titles such as Fats
 * are not synonymous with the Total Fat nutrient. */
export type NutrientLabelContext='compact'|'full';
const labels:Record<string,readonly [string,string]>={
 calories:['Calories','Calories'],protein:['Protein','Protein'],
 carbohydrates:['Carbs','Carbohydrates'],total_fat:['Fat','Total Fat'],
 net_carbs:['Net Carbs','Net Carbohydrates'],
 combined_macros:['Macro Split','Macro Split'],
 total_sugars:['Total Sugars','Total Sugars'],added_sugars:['Added Sugars','Added Sugars'],
 sugar_alcohols:['Sugar Alcohols','Sugar Alcohols'],
 vitamin_b1:['Vitamin B1','Vitamin B1 (Thiamin)'],
 vitamin_b2:['Vitamin B2','Vitamin B2 (Riboflavin)'],
 vitamin_b3:['Vitamin B3','Vitamin B3 (Niacin)'],
 vitamin_b6:['Vitamin B6','Vitamin B6'],
 vitamin_b9:['Folate','Vitamin B9 (Folate)'],
 vitamin_b12:['Vitamin B12','Vitamin B12'],
 entries:['Foods logged','Foods logged'],streak:['Streak','Streak'],
 weight:['Weight','Weight'],water:['Water','Water']
};
export function nutrientDisplayLabel(key:string,context:NutrientLabelContext='full'):string{
 const pair=labels[key];
 if(pair)return pair[context==='compact'?0:1];
 return key.replaceAll('_',' ').replace(/\b\w/g,char=>char.toUpperCase());
}
