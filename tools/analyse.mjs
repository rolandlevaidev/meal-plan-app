// Nutrition + zero-waste analysis of data/*.json. Not part of the app.
//   node tools/analyse.mjs           -> report; exit code 1 on any FAIL
//   node tools/analyse.mjs --days 7  -> shopping horizon (default 7)
// Uses the same calc.js as the app for weekly needs and pack counts.
import { readFileSync } from 'node:fs';
import { SLOTS, SLOT_LABELS, weeklyNeeds, packsFor, measurePer, servingUnit } from '../js/calc.js';

const days = Number(process.argv[process.argv.indexOf('--days') + 1]) || 7;
const read = f => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), 'utf8'));
const products = read('products.json'), meals = read('meals.json');
const byId = new Map(products.map(p => [p.id, p]));

// ---- targets ------------------------------------------------------------------------
const BANDS = { kcal: [2120, 2240], protein: [180, 200], fat: [55, 65], fibre: [30, Infinity] };
const KCAL_TARGET = 2180;
// Gezondheidsraad 2018 / Voedingscentrum, men 25-50 (B1 and B3 scale with energy: 0.1 and 1.6 mg per MJ).
const MJ = KCAL_TARGET * 4.184 / 1000;
const RDA = {
  vitA_ug: 800, vitB1_mg: 0.1 * MJ, vitB2_mg: 1.6, vitB3_mg: 1.6 * MJ, vitB6_mg: 1.5, folate_ug: 300, vitB12_ug: 2.8,
  vitC_mg: 75, vitD_ug: 10, vitE_mg: 13, vitK_ug: 70,
  calcium_mg: 950, iron_mg: 11, iodine_ug: 150, potassium_mg: 3500, copper_mg: 0.9, magnesium_mg: 350,
  selenium_ug: 70, zinc_mg: 9, phosphorus_mg: 550,
  ala_g: 2.4,      // ~1% of energy (Gezondheidsraad)
  epa_dha_g: 0.2,  // Gezondheidsraad 2015 advice: 200 mg/day EPA+DHA (via fish)
};
const UL = { sodium_mg: 2400, vitA_ug: 3000, vitD_ug: 100, zinc_mg: 25, selenium_ug: 300, iodine_ug: 600, calcium_mg: 2500 };

// ---- helpers ------------------------------------------------------------------------
/** grams (or ml) of product in one serving of `amount` in the product's unit */
function servingGrams(p, amount) {
  const units = amount * measurePer(p); // kitchen measure -> pack units
  if (p.unit === 'st') return units * (p.gramsPerUnit ?? (() => { throw new Error(`${p.id}: gramsPerUnit missing`); })());
  return units; // g or ml; labels are per 100 g / 100 ml
}
function add(acc, key, v) { acc[key] = (acc[key] || 0) + v; }
function mealTotals(meal) {
  const t = {};
  for (const ing of meal.ingredients) {
    const p = byId.get(ing.product);
    const f = servingGrams(p, ing.amount) / 100;
    for (const [k, v] of Object.entries(p.nutrition)) add(t, k, v * f);
    for (const [k, v] of Object.entries(p.micros || {})) add(t, k, v * f);
  }
  return t;
}
const r1 = n => Math.round(n * 10) / 10;
const pad = (s, n) => String(s).padStart(n);
let fails = 0;
const fail = msg => { fails++; console.log('FAIL  ' + msg); };

// ---- macros -------------------------------------------------------------------------
console.log(`\n=== Macros per meal (${days}-day plan, values per day) ===`);
console.log(pad('meal', 10) + pad('kcal', 7) + pad('P', 7) + pad('F', 7) + pad('C', 7) + pad('fibre', 7) + pad('salt', 7) + '   ingredients');
const day = {};
for (const slot of SLOTS) {
  const m = meals[slot];
  if (!m) continue;
  const t = mealTotals(m);
  for (const [k, v] of Object.entries(t)) add(day, k, v);
  const ings = m.ingredients.map(i => `${byId.get(i.product).nl.split(' ')[0]} ${i.amount} ${servingUnit(byId.get(i.product))}`).join(', ');
  console.log(pad(SLOT_LABELS[slot], 10) + pad(Math.round(t.kcal), 7) + pad(r1(t.protein), 7) + pad(r1(t.fat), 7) + pad(r1(t.carbs), 7) + pad(r1(t.fibre), 7) + pad(r1(t.salt), 7) + '   ' + ings);
}
console.log(pad('TOTAL', 10) + pad(Math.round(day.kcal), 7) + pad(r1(day.protein), 7) + pad(r1(day.fat), 7) + pad(r1(day.carbs), 7) + pad(r1(day.fibre), 7) + pad(r1(day.salt), 7));
const macroKcal = day.protein * 4 + day.fat * 9 + day.carbs * 4 + day.fibre * 2;
console.log(`energy from macros (P4/F9/C4/fibre2): ${Math.round(macroKcal)} kcal vs label sum ${Math.round(day.kcal)} kcal (${r1((macroKcal / day.kcal - 1) * 100)}% diff)`);
console.log(`split by kcal: P ${Math.round(day.protein * 4 / day.kcal * 100)}% · F ${Math.round(day.fat * 9 / day.kcal * 100)}% · C ${Math.round(day.carbs * 4 / day.kcal * 100)}%`);
for (const [k, [lo, hi]] of Object.entries(BANDS)) {
  const v = day[k];
  if (v < lo || v > hi) fail(`${k} ${r1(v)} outside [${lo}, ${hi}]`);
  else console.log(`ok    ${k} ${r1(v)} in [${lo}, ${hi === Infinity ? '∞' : hi}]`);
}

// ---- micros -------------------------------------------------------------------------
console.log('\n=== Micronutrients per day vs reference (men 25-50) ===');
day.epa_dha_g = (day.epa_g || 0) + (day.dha_g || 0);
const low = [], high = [];
for (const [k, ref] of Object.entries(RDA)) {
  const v = day[k] || 0, pct = Math.round(v / ref * 100);
  const flag = pct < 70 ? '  LOW' : pct < 100 ? '  under' : '';
  console.log(pad(k, 14) + pad(r1(v), 9) + ' / ' + pad(r1(ref), 7) + pad(pct + '%', 7) + flag);
  if (pct < 70) low.push(`${k} ${pct}%`);
}
for (const [k, ul] of Object.entries(UL)) {
  const v = day[k] || 0;
  if (v > ul) { high.push(`${k} ${r1(v)} > UL ${ul}`); console.log(`HIGH  ${k} ${r1(v)} exceeds upper level ${ul}`); }
}
console.log(`sodium ${Math.round(day.sodium_mg || 0)} mg (max 2400) — excludes table salt added while cooking`);
if (low.length) console.log('suggestions needed for: ' + low.join(', '));

// ---- packs, cost, waste -------------------------------------------------------------
console.log(`\n=== Shopping for ${days} days: packs, cost, leftover ===`);
const needs = weeklyNeeds(meals, days, products);
let cost = 0;
console.log(pad('product', 28) + pad('need', 9) + pad('pack', 9) + pad('packs', 6) + pad('left', 8) + pad('cost', 8) + '  fresh');
for (const p of products) {
  const need = needs[p.id];
  if (!need) continue;
  const packs = packsFor(need, p.pack);
  const left = Math.round((packs * p.pack - need) * 100) / 100;
  const c = packs * p.price; cost += c;
  // Portions are round numbers; a pack divided by 7 is not. Up to 30 g/ml per week (a spoonful)
  // goes into the last portion of the week and is not waste.
  const tol = p.unit === 'st' ? 0 : 30;
  const status = p.fresh ? (left > tol ? 'FRESH LEFTOVER' : (left ? 'fresh ok (rest in last portion)' : 'fresh ok')) : 'rolls over';
  console.log(pad(p.nl.slice(0, 27), 28) + pad(r1(need) + p.unit, 9) + pad(p.pack + p.unit, 9) + pad(packs, 6) + pad(left + p.unit, 8) + pad('€' + c.toFixed(2), 8) + '  ' + status);
  if (p.fresh && left > tol) fail(`${p.id}: ${left} ${p.unit} of a fresh product left over`);
}
console.log(`total €${cost.toFixed(2)} for ${days} days = €${(cost / days).toFixed(2)}/day (frozen and pantry packs partly roll over, so the steady-state weekly cost is lower)`);

console.log(fails ? `\n${fails} FAIL(s)` : '\nALL CHECKS PASSED');
process.exit(fails ? 1 : 0);
