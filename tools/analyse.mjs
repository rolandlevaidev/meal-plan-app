// Analysis only; shares shopping/measure calculations with the app.
// node tools/analyse.mjs [--days 1..31] [--start-day 1..7] [--json]
// Exit 1: macro or fresh-leftover check failed. Exit 2: invalid arguments.
import { readFileSync } from 'node:fs';
import { SLOTS, SLOT_LABELS, WEEKDAYS, mealsForDay, weeklyNeeds, packsFor, measurePer } from '../js/calc.js';

const args = process.argv.slice(2);
let days = 7, startDay = 0, json = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--json') json = true;
  else if (args[i] === '--days') {
    days = Number(args[++i]);
    if (!Number.isInteger(days) || days < 1 || days > 31) {
      console.error('--days must be an integer from 1 to 31.'); process.exit(2);
    }
  } else if (args[i] === '--start-day') {
    startDay = Number(args[++i]) - 1;
    if (!Number.isInteger(startDay) || startDay < 0 || startDay >= WEEKDAYS.length) {
      console.error('--start-day must be an integer from 1 (Monday) to 7 (Sunday).'); process.exit(2);
    }
  } else { console.error(`Unknown argument: ${args[i]}`); process.exit(2); }
}
const read = f => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8'));
const products = read('products.json'), meals = read('meals.json');
const byId = new Map(products.map(p => [p.id, p]));
const rotating = !!meals.diner?.rotation;
// These ranges are plan checks. Older fixed-plan files use their original targets.
const BANDS = rotating
  ? { kcal: [1950, 2070], protein: [135, 160], fat: [44, 65], fibre: [30, Infinity] }
  : { kcal: [2050, 2130], protein: [180, 200], fat: [55, 65], fibre: [30, Infinity] };
const KCAL_TARGET = rotating ? 2016 : 2090;
const MJ = KCAL_TARGET * 4.184 / 1000;
// Dutch adult male references: vitamins/minerals 2018; fatty acids revised July 2026.
// References mix recommended intakes and AIs; percentages are not diagnoses.
const REFERENCES = {
  vitA_ug: 800, vitB1_mg: 0.1 * MJ, vitB2_mg: 1.6, vitB3_mg: 1.6 * MJ, vitB6_mg: 1.5, folate_ug: 300, vitB12_ug: 2.8,
  vitC_mg: 75, vitD_ug: 10, vitE_mg: 13, vitK_ug: 70,
  calcium_mg: 950, iron_mg: 11, iodine_ug: 150, potassium_mg: 3500, copper_mg: 0.9, magnesium_mg: 350,
  selenium_ug: 70, zinc_mg: 9, phosphorus_mg: 550,
  ala_g: KCAL_TARGET * 0.005 / 9, epa_dha_mg: 200,
};
// The vitamin A UL applies to preformed retinol, which is not separately tracked.
// Sodium's 2400mg limit is a salt guideline, not a nutrient UL.
const UL = { vitD_ug: 100, zinc_mg: 25, selenium_ug: 255, iodine_ug: 600, calcium_mg: 2500 };
const MICRO_KEYS = [...Object.keys(REFERENCES).filter(k => k !== 'epa_dha_mg'), 'epa_g', 'dha_g'];
const MACRO_KEYS = ['kcal', 'protein', 'fat', 'carbs', 'sugars', 'satFat', 'fibre', 'salt'];
const warnings = [
  'Micronutrients are approximate ingredient-composition sums from labels and generic proxies; raw/unprepared entries are not adjusted for cooking retention or yield.',
  'Missing values are unknown, not zero. An incomplete sum can under- or overestimate actual intake; it is not a proven lower bound.',
  'Recorded coverage measures data availability, not product verification. Even fully recorded values remain estimates.',
  'Reference percentages do not establish deficiency or adequacy. Vitamin D food intake excludes synthesis from sunlight; B3 records niacin rather than full niacin equivalents.',
  'Sodium is derived from label salt (salt g × 400 = sodium mg), and excludes additional cooking/table salt.',
  'Checks cover macro bands and fresh-pack remainder policy only; they do not certify nutritional completeness or food safety.',
];
const add = (totals, key, value) => { totals[key] = (totals[key] ?? 0) + value; };
function entriesFor(meal) {
  return meal.ingredients.filter(i => i.amount > 0).map(i => {
    const p = byId.get(i.product);
    if (!p) throw new Error(`Unknown product: ${i.product}`);
    const units = i.amount * measurePer(p);
    if (p.unit === 'st' && !Number.isFinite(p.gramsPerUnit)) throw new Error(`${p.id}: gramsPerUnit missing`);
    return { p, amount: units * (p.unit === 'st' ? p.gramsPerUnit : 1) };
  });
}
function totalsFor(entries) {
  const total = Object.fromEntries(MACRO_KEYS.map(k => [k, 0]));
  for (const key of MICRO_KEYS) total[key] = null;
  for (const { p, amount } of entries) {
    const f = amount / 100;
    for (const key of MACRO_KEYS) if (Number.isFinite(p.nutrition[key])) add(total, key, p.nutrition[key] * f);
    for (const key of MICRO_KEYS) if (Number.isFinite(p.micros?.[key])) add(total, key, p.micros[key] * f);
  }
  total.sodium_mg = total.salt * 400;
  total.epa_dha_mg = total.epa_g === null && total.dha_g === null ? null : ((total.epa_g ?? 0) + (total.dha_g ?? 0)) * 1000;
  return total;
}
const schedule = [], ingredientTotals = new Map();
for (let offset = 0; offset < days; offset++) {
  const weekday = (startDay + offset) % WEEKDAYS.length;
  const dailyMeals = mealsForDay(meals, weekday);
  const mealReports = {}, dailyEntries = [];
  for (const slot of SLOTS) {
    if (!dailyMeals[slot]) continue;
    const items = entriesFor(dailyMeals[slot]);
    dailyEntries.push(...items);
    mealReports[slot] = totalsFor(items);
  }
  schedule.push({ weekday, label: WEEKDAYS[weekday], dinner: dailyMeals.diner?.name ?? null, meals: mealReports, totals: totalsFor(dailyEntries) });
  for (const { p, amount } of dailyEntries) {
    ingredientTotals.set(p, (ingredientTotals.get(p) ?? 0) + amount);
  }
}
const entries = Array.from(ingredientTotals, ([p, amount]) => ({ p, amount: amount / days }));
const day = totalsFor(entries);
const used = [...new Map(entries.map(({ p }) => [p.id, p])).values()];
const microCoverage = {};
for (const key of Object.keys(REFERENCES)) {
  const keys = key === 'epa_dha_mg' ? ['epa_g', 'dha_g'] : [key];
  const missingProducts = used.filter(p => keys.some(k => !Number.isFinite(p.micros?.[k]))).map(p => p.id);
  microCoverage[key] = {
    status: day[key] === null ? 'unknown' : missingProducts.length ? 'incomplete' : 'recorded',
    recordedProducts: used.length - missingProducts.length, totalProducts: used.length, missingProducts,
  };
}
const needs = weeklyNeeds(meals, days, products, startDay), shopping = [], freshLeftovers = [], failures = [];
const averageEntries = [...entries];
let cost = 0;
for (const p of products) {
  const need = needs[p.id];
  if (!need) continue;
  const packs = packsFor(need, p.pack), left = Math.round((packs * p.pack - need) * 100) / 100;
  const tolerance = p.unit === 'st' ? 0 : 30;
  const consumed = !!p.fresh && left > 0 && left <= tolerance;
  const status = p.fresh ? (left > tolerance ? 'FRESH LEFTOVER' : consumed ? 'fresh: remainder eaten in final portion' : 'fresh: no remainder') : 'rolls over';
  shopping.push({ product: p.id, name: p.nl, need, pack: p.pack, unit: p.unit, packs, left, cost: packs * p.price, fresh: !!p.fresh, status });
  cost += packs * p.price;
  if (p.fresh && left > tolerance) failures.push(`${p.id}: ${left} ${p.unit} of a fresh product left over`);
  if (consumed) {
    freshLeftovers.push({ product: p.id, amount: left, unit: p.unit });
    // Leftover is already in pack units, not kitchen measures. Pantry packs are never consumed here.
    averageEntries.push({ p, amount: left / days });
  }
}
const average = totalsFor(averageEntries);
for (const [basis, totals] of Object.entries({ nominal: day, average })) {
  for (const [key, [lo, hi]] of Object.entries(BANDS)) {
    if (!Number.isFinite(totals[key]) || totals[key] < lo || totals[key] > hi) failures.push(`${basis} ${key} ${totals[key].toFixed(1)} outside [${lo}, ${hi}]`);
  }
}
const upperFlags = [];
for (const [basis, totals] of Object.entries({ nominal: day, average })) {
  for (const [nutrient, limit] of Object.entries(UL)) {
    if (totals[nutrient] !== null && totals[nutrient] > limit) upperFlags.push({ basis, nutrient, value: totals[nutrient], limit });
  }
  if (totals.sodium_mg > 2400) upperFlags.push({ basis, nutrient: 'sodium_mg', value: totals.sodium_mg, limit: 2400, type: 'salt guideline' });
}
const report = { days, startDay: startDay + 1, kcalTarget: KCAL_TARGET, bands: BANDS, day, meals: schedule[0].meals, schedule, average, freshLeftovers, microCoverage, references: REFERENCES, upperFlags, shopping, cost, failures, warnings };
if (json) console.log(JSON.stringify(report, null, 2));
else {
  const r1 = n => Math.round(n * 10) / 10;
  const pad = (s, n) => String(s).padStart(n);
  const macroRow = (label, t) => pad(label, 21) + ['kcal', 'protein', 'fat', 'carbs', 'fibre', 'salt'].map(k => pad(k === 'kcal' ? Math.round(t[k]) : r1(t[k]), 7)).join('');
  console.log(`\n=== Macros (${days} days from ${WEEKDAYS[startDay]}) ===`);
  console.log(pad('meal/day', 21) + ['kcal', 'P', 'F', 'C', 'fibre', 'salt'].map(k => pad(k, 7)).join(''));
  for (const [slot, t] of Object.entries(schedule[0].meals)) {
    if (!rotating || slot !== 'diner') console.log(macroRow(SLOT_LABELS[slot], t));
  }
  if (rotating) {
    console.log('\nScheduled day totals (standard portions):');
    for (const s of schedule.slice(0, WEEKDAYS.length)) console.log(macroRow(s.label, s.totals) + `   ${s.dinner ?? ''}`);
  }
  console.log(macroRow('BASE AVG', day) + '   before fresh-pack remainders');
  console.log(macroRow('AVERAGE', average) + '   includes tolerated fresh remainders eaten in the final portion');
  const macroKcal = day.protein * 4 + day.fat * 9 + day.carbs * 4 + day.fibre * 2;
  console.log(`energy from macros (P4/F9/C4/fibre2): ${Math.round(macroKcal)} kcal vs label sum ${Math.round(day.kcal)} kcal (${r1((macroKcal / day.kcal - 1) * 100)}% diff)`);
  console.log(`split by kcal: P ${Math.round(day.protein * 4 / day.kcal * 100)}% · F ${Math.round(day.fat * 9 / day.kcal * 100)}% · C ${Math.round(day.carbs * 4 / day.kcal * 100)}%`);
  console.log('\n=== Approximate recorded micronutrients: base daily average / reference (men 25-50) ===');
  for (const warning of warnings) console.log(warning);
  for (const [key, reference] of Object.entries(REFERENCES)) {
    const value = day[key], coverage = microCoverage[key];
    console.log(pad(key, 14) + pad(value === null ? 'unknown' : r1(value), 9) + ' / ' + pad(r1(reference), 7) + pad(value === null ? 'n/a' : `${Math.round(value / reference * 100)}%`, 7) + `   ${coverage.status} (${coverage.recordedProducts}/${coverage.totalProducts} products)`);
  }
  console.log(`sodium ${Math.round(day.sodium_mg)} mg (salt guideline: at most 2400); excludes added seasoning salt`);
  for (const f of upperFlags) console.log(`REVIEW ${f.basis} recorded ${f.nutrient} ${r1(f.value)} above ${f.limit} (${f.type ?? 'upper level'})`);
  console.log(`\n=== Shopping for ${days} days ===`);
  console.log(pad('product', 28) + pad('need', 9) + pad('pack', 9) + pad('packs', 6) + pad('left', 8) + pad('cost', 8));
  for (const p of shopping) console.log(pad(p.name.slice(0, 27), 28) + pad(r1(p.need) + p.unit, 9) + pad(p.pack + p.unit, 9) + pad(p.packs, 6) + pad(p.left + p.unit, 8) + pad('€' + p.cost.toFixed(2), 8) + '  ' + p.status);
  console.log(`total €${cost.toFixed(2)} = €${(cost / days).toFixed(2)}/day; frozen/pantry leftovers roll over, so repeat shopping can cost less`);
  for (const failure of failures) console.log('FAIL  ' + failure);
  console.log(failures.length ? `\n${failures.length} macro/shopping check(s) failed` : '\nMacro bands and fresh-leftover checks passed. Micronutrient estimates still require the qualifications above.');
}
process.exitCode = failures.length ? 1 : 0;
