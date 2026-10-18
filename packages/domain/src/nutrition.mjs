/**
 * FitMacros experience contract. Pure, deterministic functions; no UI, date clock,
 * network, provider, billing, or production-state dependencies.
 *
 * A food definition owns nutrition for precisely one user-defined base serving.
 * Consumption is represented only by separate log entries.
 */
export const MEAL_CATEGORIES = Object.freeze(['Breakfast','Lunch','Dinner','Snack']);
export const MACRO_KEYS = Object.freeze(['calories','proteinG','carbsG','fatG']);

function finiteNonnegative(value, field) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0)
    throw new TypeError(field + ' must be a finite, nonnegative number');
  return value;
}
function requiredText(value, field) {
  if (typeof value !== 'string' || !value.trim())
    throw new TypeError(field + ' is required');
  return value.trim();
}
function validDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date))
    throw new TypeError('date must be YYYY-MM-DD');
  const ms = Date.parse(date + 'T12:00:00Z');
  if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0,10) !== date)
    throw new TypeError('date must be a real calendar date');
  return date;
}
function validTime(time) {
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
    throw new TypeError('time must be 24-hour HH:MM');
  return time;
}

export function createFoodDefinition(input) {
  const food = {
    id: requiredText(input?.id, 'id'),
    name: requiredText(input?.name, 'name'),
    description: typeof input.description === 'string' ? input.description.trim() : '',
    details: typeof input.details === 'string' ? input.details.trim() : '',
    servingLabel: requiredText(input.servingLabel, 'servingLabel'),
    photoUri: input.photoUri || null,
    calories: finiteNonnegative(input.calories, 'calories'),
    proteinG: finiteNonnegative(input.proteinG, 'proteinG'),
    carbsG: finiteNonnegative(input.carbsG, 'carbsG'),
    fatG: finiteNonnegative(input.fatG, 'fatG'),
  };
  if (Object.hasOwn(input, 'category') || Object.hasOwn(input, 'servings'))
    throw new TypeError('meal category and consumed servings belong to a log, not a food definition');
  return Object.freeze(food);
}

/** One serving-scaled value model for previews and persisted immutable events. */
export function scaleNutrition(food, servings) {
 if (!food || typeof servings !== 'number' || !Number.isFinite(servings) || servings <= 0 || servings > 100)
   throw new TypeError('Invalid serving quantity');
 return Object.fromEntries(MACRO_KEYS.map(key => [key, Math.round(finiteNonnegative(food[key],key) * servings * 10) / 10]));
}

export function createFoodLog({ id, food, date, time, category, servings, photoUri }) {
  requiredText(id, 'log id');
  if (!MEAL_CATEGORIES.includes(category)) throw new TypeError('invalid meal category');
  validDate(date);
  validTime(time);
  if (typeof servings !== 'number' || !Number.isFinite(servings) || servings <= 0 || servings > 100)
    throw new TypeError('servings must be a finite positive number between 0 and 100 (exclusive lower bound)');
  if (!food?.id) throw new TypeError('valid food definition required');
  const nutrition = scaleNutrition(food, servings);
  return Object.freeze({
    id, foodId: food.id, name: food.name, description: food.description,
    servingLabel: food.servingLabel, date, time, category, servings,
    photoUri: photoUri ?? food.photoUri ?? null,
    ...nutrition,
  });
}

export function sumNutrition(logs) {
  const totals = { calories:0, proteinG:0, carbsG:0, fatG:0 };
  for (const log of logs) {
    for (const key of MACRO_KEYS) totals[key] += finiteNonnegative(log[key],key);
  }
  for (const key of MACRO_KEYS) totals[key] = Math.round(totals[key] * 10) / 10;
  return totals;
}

export function logsForDate(logs, date) {
  validDate(date);
  return logs.filter(log => log.date === date).slice().sort((a,b) => a.time.localeCompare(b.time) || a.id.localeCompare(b.id));
}

export function dailyTotals(logs, date) { return sumNutrition(logsForDate(logs,date)); }

export function nutritionTrend(logs, dates) {
  if (!Array.isArray(dates) || !dates.length) throw new TypeError('nonempty date sequence required');
  return dates.map(date => ({date, ...dailyTotals(logs,date)}));
}

/**
 * Schedules are separate from food definitions and log events.
 * Every occurrence independently owns its category, time and servings.
 */
export function createAutoLogSchedule({ id, foodId, enabled=true, days=[], startDate, endDate=null, occurrences=[] }) {
  requiredText(id,'schedule id');
  requiredText(foodId,'foodId');
  validDate(startDate);
  if (endDate !== null) {
    validDate(endDate);
    if (endDate < startDate) throw new TypeError('endDate precedes startDate');
  }
  if (!Array.isArray(days) || days.some(n => !Number.isInteger(n) || n < 0 || n > 6))
    throw new TypeError('days must be ISO weekdays 0–6');
  if (!Array.isArray(occurrences) || !occurrences.length)
    throw new TypeError('at least one auto-log occurrence required');
  const normalized = occurrences.map((o,i) => {
    if (!MEAL_CATEGORIES.includes(o.category)) throw new TypeError('invalid occurrence category');
    validTime(o.time);
    if (typeof o.servings !== 'number' || !Number.isFinite(o.servings) || o.servings <= 0)
      throw new TypeError('invalid occurrence servings');
    return Object.freeze({id:requiredText(o.id || String(i),'occurrence id'),time:o.time,category:o.category,servings:o.servings});
  });
  return Object.freeze({ id,foodId,enabled:Boolean(enabled),days:Object.freeze([...new Set(days)].sort()),startDate,endDate,occurrences:Object.freeze(normalized)});
}
