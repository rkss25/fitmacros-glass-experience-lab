export const foods = Object.freeze({
  banana: Object.freeze({name:'Banana',energy:89,protein:1.1,carbs:23,fat:0.3}),
  yogurt: Object.freeze({name:'Plain Greek yogurt',energy:97,protein:9,carbs:4,fat:5}),
  oats: Object.freeze({name:'Rolled oats',energy:379,protein:13,carbs:68,fat:6.5}),
  almonds: Object.freeze({name:'Almonds',energy:579,protein:21,carbs:22,fat:50})
});

export function addFood(entries, id, grams) {
  if (!Object.hasOwn(foods, id)) throw new Error('Choose a food from the demo list.');
  if (!Number.isInteger(grams) || grams < 1 || grams > 1000) {
    throw new Error('Enter a whole-gram portion between 1 and 1,000 g.');
  }
  const food = foods[id];
  return [...entries, {name:food.name,grams,energy:food.energy*grams/100,
    protein:food.protein*grams/100,carbs:food.carbs*grams/100,fat:food.fat*grams/100}];
}

export function summarize(entries) {
  const totals = {energy:0,protein:0,carbs:0,fat:0};
  for (const entry of entries) for (const key of Object.keys(totals)) totals[key] += entry[key];
  return {...totals,energy:Math.round(totals.energy)};
}

// Illustration values only. These are not a replacement for the native catalog.
export const initialEntries = Object.freeze(
  addFood(addFood([], 'yogurt', 125), 'oats', 80).map(Object.freeze)
);
