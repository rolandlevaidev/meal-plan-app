// Loads and validates the three repo JSON files.
import { SLOTS } from './calc.js';

const NUTRITION_KEYS = ['kcal', 'protein', 'carbs', 'sugars', 'fat', 'satFat', 'fibre', 'salt'];
const UNITS = ['g', 'ml', 'st'];

async function getJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Kan ${path} niet laden (${res.status})`);
  try { return await res.json(); }
  catch (e) { throw new Error(`${path} is geen geldige JSON: ${e.message}`); }
}

export function validate({ aisles, products, meals }) {
  const errors = [];
  const aisleIds = new Set();
  for (const a of aisles) {
    if (!a.id || !a.name) errors.push(`aisles.json: gangpad zonder id of naam: ${JSON.stringify(a)}`);
    if (aisleIds.has(a.id)) errors.push(`aisles.json: dubbel id "${a.id}"`);
    aisleIds.add(a.id);
  }
  const productIds = new Set();
  for (const p of products) {
    const tag = `products.json "${p.id || '?'}"`;
    if (!p.id) errors.push(`products.json: product zonder id: ${p.nl || p.en || '?'}`);
    if (productIds.has(p.id)) errors.push(`${tag}: dubbel id`);
    productIds.add(p.id);
    if (!p.nl || !p.en) errors.push(`${tag}: nl en en zijn verplicht`);
    if (!(p.pack > 0)) errors.push(`${tag}: pack moet > 0 zijn`);
    if (!UNITS.includes(p.unit)) errors.push(`${tag}: unit moet g, ml of st zijn`);
    if (typeof p.price !== 'number') errors.push(`${tag}: price ontbreekt`);
    if (!aisleIds.has(p.aisle)) errors.push(`${tag}: onbekend gangpad "${p.aisle}"`);
    if (!p.url) errors.push(`${tag}: url ontbreekt`);
    if (!p.nutrition || typeof p.nutrition !== 'object') errors.push(`${tag}: nutrition ontbreekt`);
    else for (const k of NUTRITION_KEYS) {
      if (typeof p.nutrition[k] !== 'number') errors.push(`${tag}: nutrition.${k} ontbreekt of is geen getal`);
    }
    if (p.micros != null && typeof p.micros !== 'object') errors.push(`${tag}: micros moet een object zijn`);
    if (p.measure != null && (!p.measure.label || !(p.measure.per > 0))) errors.push(`${tag}: measure heeft label en per > 0 nodig`);
  }
  for (const slot of SLOTS) {
    if (!(slot in meals)) { errors.push(`meals.json: slot "${slot}" ontbreekt (gebruik null als leeg)`); continue; }
    const m = meals[slot];
    if (m === null) continue;
    if (!m.name) errors.push(`meals.json ${slot}: name ontbreekt`);
    if (!Array.isArray(m.ingredients)) { errors.push(`meals.json ${slot}: ingredients ontbreekt`); continue; }
    for (const ing of m.ingredients) {
      if (!productIds.has(ing.product)) errors.push(`meals.json ${slot}: onbekend product "${ing.product}"`);
      if (!(ing.amount > 0)) errors.push(`meals.json ${slot}: amount voor "${ing.product}" moet > 0 zijn`);
    }
    const prepOk = typeof m.prep === 'string' || (Array.isArray(m.prep) && m.prep.every(s => typeof s === 'string'));
    if (!prepOk) errors.push(`meals.json ${slot}: prep moet een string of een lijst van stappen zijn (mag leeg)`);
  }
  return errors;
}

export async function loadData() {
  const [aisles, products, meals] = await Promise.all([
    getJson('./data/aisles.json'),
    getJson('./data/products.json'),
    getJson('./data/meals.json'),
  ]);
  const data = { aisles, products, meals, loadedAt: new Date() };
  const errors = validate(data);
  if (errors.length) throw new Error('Datafouten:\n' + errors.join('\n'));
  return data;
}
