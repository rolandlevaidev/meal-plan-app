// Shared test suite: runs in Node (`node test/tests.mjs`) and in the browser (test/test.html).
import {
  SLOTS, weeklyNeeds, packsFor, listRows, totalPrice, perServing,
  mealsForDay, weekdayIndex,
  aisleDiff, slugify, effectiveAisles, productAisleId,
} from '../js/calc.js';
import { buildPrompt } from '../js/prompt.js';
import { validate } from '../js/data.js';

const results = [];
function test(name, fn) {
  try { fn(); results.push({ name, ok: true }); }
  catch (e) { results.push({ name, ok: false, error: e.message || String(e) }); }
}
function eq(a, b, msg = '') {
  const ja = JSON.stringify(a), jb = JSON.stringify(b);
  if (ja !== jb) throw new Error(`${msg}\n  expected: ${jb}\n  actual:   ${ja}`);
}

// ---- fixtures ---------------------------------------------------------------
const aisles = [
  { id: 'groente', name: 'Groente & Fruit' },
  { id: 'zuivel', name: 'Zuivel' },
  { id: 'vlees', name: 'Vlees' },
];
const products = [
  { id: 'banaan', nl: 'Bananen', en: 'Bananas', pack: 5, unit: 'st', price: 1.99, aisle: 'groente', url: 'u1' },
  { id: 'kwark', nl: 'Magere kwark', en: 'Low-fat quark', pack: 500, unit: 'g', price: 1.29, aisle: 'zuivel', url: 'u2' },
  { id: 'kip', nl: 'Kipfilet', en: 'Chicken breast', pack: 500, unit: 'g', price: 6.49, aisle: 'vlees', url: 'u3' },
  { id: 'wees', nl: 'Weesproduct', en: 'Orphan', pack: 1, unit: 'st', price: 0.5, aisle: 'bestaatniet', url: 'u4' },
];
const meals = {
  ontbijt: { name: 'Kwark met banaan', ingredients: [{ product: 'kwark', amount: 250 }, { product: 'banaan', amount: 1 }], prep: 'Roer.' },
  lunch: { name: 'Kip', ingredients: [{ product: 'kip', amount: 150 }], prep: 'Bak.' },
  diner: { name: 'Kip 2', ingredients: [{ product: 'kip', amount: 200 }], prep: 'Bak weer.' },
  snack1: { name: 'Banaan', ingredients: [{ product: 'banaan', amount: 1 }], prep: '' },
  snack2: null,
};

// ---- calc: needs and packs --------------------------------------------------
test('meal slots follow the order of the day', () => eq(SLOTS, ['ontbijt', 'ochtend', 'lunch', 'snack1', 'diner', 'snack2']));

const rotatingMeals = {
  ...meals,
  ochtend: { name: 'Banaan', ingredients: [{ product: 'banaan', amount: 1 }], prep: '' },
  diner: {
    rotation: ['kip', 'tofu', 'tofu', 'kip', 'tofu', 'tofu', 'vis'],
    recipes: {
      kip: { name: 'Kip', ingredients: [{ product: 'kip', amount: 150 }], prep: '' },
      tofu: { name: 'Tofu', ingredients: [{ product: 'kwark', amount: 250 }], prep: '' },
      vis: { name: 'Vis', ingredients: [{ product: 'wees', amount: 1 }], prep: '' },
    },
  },
};

test('local Monday and Sunday select the correct dinner', () => {
  const monday = weekdayIndex(new Date(2026, 11, 7, 0, 5));
  const sunday = weekdayIndex(new Date(2026, 11, 6, 23, 55));
  eq([monday, sunday], [0, 6]);
  eq(mealsForDay(rotatingMeals, monday).diner.name, 'Kip');
  eq(mealsForDay(rotatingMeals, sunday).diner.name, 'Vis');
  eq(mealsForDay(meals, sunday).diner.name, 'Kip 2', 'fixed plans also resolve');
});

test('shopping includes each scheduled dinner and handles crossing Sunday', () => {
  const twoDays = weeklyNeeds(rotatingMeals, 2, products, 6);
  eq([twoDays.kip, twoDays.kwark, twoDays.wees, twoDays.banaan], [450, 500, 1, 6]);
  const week = weeklyNeeds(rotatingMeals, 7, products, 3);
  eq([week.kip, week.kwark, week.wees, week.banaan], [1350, 2750, 1, 21]);
  const eightDays = weeklyNeeds(rotatingMeals, 8, products, 6);
  eq([eightDays.kip, eightDays.kwark, eightDays.wees, eightDays.banaan], [1500, 3000, 2, 24]);
  const groups = listRows({ products, meals: rotatingMeals, days: 1, startDay: 6, aisles, productAisle: {}, ticks: {}, extras: [] });
  eq(groups.flatMap(g => g.rows).find(r => r.id === 'wees')?.need, 1);
});

test('validation checks the entire dinner rotation, including unused recipes', () => {
  const m = {
    ...rotatingMeals,
    diner: {
      ...rotatingMeals.diner,
      rotation: [...rotatingMeals.diner.rotation.slice(0, 6), 'missing-dinner'],
      recipes: { ...rotatingMeals.diner.recipes, extra: { name: 'Extra', prep: '', ingredients: [{ product: 'missing-product', amount: 1 }] } },
    },
  };
  const errors = validate({ aisles, products, meals: m });
  eq(errors.some(e => e.includes('missing-dinner')), true);
  eq(errors.some(e => e.includes('missing-product')), true);
});

test('weeklyNeeds sums across slots and multiplies by days', () => {
  eq(weeklyNeeds(meals, 7), { kwark: 1750, banaan: 14, kip: 2450 });
});
test('weeklyNeeds with 1 day is per-serving totals', () => {
  eq(weeklyNeeds(meals, 1), { kwark: 250, banaan: 2, kip: 350 });
});
test('weeklyNeeds skips null slots', () => {
  eq(weeklyNeeds({ ontbijt: null, lunch: null, diner: null, snack1: null, snack2: null }, 7), {});
});

test('packsFor rounds up', () => {
  eq(packsFor(1750, 500), 4);
  eq(packsFor(500, 500), 1);
  eq(packsFor(501, 500), 2);
  eq(packsFor(0, 500), 0);
});

// ---- calc: list rows --------------------------------------------------------
test('listRows groups by aisle in route order with computed packs and price', () => {
  const groups = listRows({ products, meals, days: 7, aisles, productAisle: {}, ticks: {}, extras: [] });
  eq(groups.map(g => g.id), ['groente', 'zuivel', 'vlees'], 'orphan product has zero need so no Overig');
  const kip = groups[2].rows[0];
  eq(kip.packs, 5); eq(kip.need, 2450); eq(kip.price, 32.45); eq(kip.ticked, false);
  eq(kip.label, '5 × 500 g');
  const banaan = groups[0].rows[0];
  eq(banaan.packs, 3); eq(banaan.need, 14); eq(banaan.label, '3 × 5 st');
});

test('listRows omits products not used by any meal', () => {
  const groups = listRows({ products, meals, days: 7, aisles, productAisle: {}, ticks: {}, extras: [] });
  const ids = groups.flatMap(g => g.rows.map(r => r.id));
  eq(ids.includes('wees'), false);
});

test('listRows omits empty aisles', () => {
  const m = { ...meals, lunch: null, diner: null };
  const groups = listRows({ products, meals: m, days: 7, aisles, productAisle: {}, ticks: {}, extras: [] });
  eq(groups.map(g => g.id), ['groente', 'zuivel']);
});

test('listRows honours productAisle overrides and local aisle order', () => {
  const local = [aisles[2], aisles[0], aisles[1]]; // vlees first
  const groups = listRows({ products, meals, days: 7, aisles: local, productAisle: { kwark: 'vlees' }, ticks: {}, extras: [] });
  eq(groups.map(g => g.id), ['vlees', 'groente']);
  eq(groups[0].rows.map(r => r.id), ['kwark', 'kip'], 'rows keep products.json order within an aisle');
});

test('listRows puts ticked rows at the bottom of their group', () => {
  const groups = listRows({ products, meals, days: 7, aisles, productAisle: { kwark: 'vlees' }, ticks: { kip: true }, extras: [] });
  eq(groups.find(g => g.id === 'vlees').rows.map(r => [r.id, r.ticked]), [['kwark', false], ['kip', true]]);
});

test('listRows puts orphans and extras in a trailing Overig group', () => {
  const m = { ...meals, snack2: { name: 'X', ingredients: [{ product: 'wees', amount: 1 }], prep: '' } };
  const extras = [{ id: 'x1', name: 'Afwasmiddel', ticked: true }];
  const groups = listRows({ products, meals: m, days: 7, aisles, productAisle: {}, ticks: {}, extras });
  const overig = groups[groups.length - 1];
  eq(overig.id, 'overig'); eq(overig.name, 'Overig');
  eq(overig.rows.map(r => r.id), ['wees', 'x1']);
  eq(overig.rows[1], { id: 'x1', nl: 'Afwasmiddel', en: '', extra: true, ticked: true, label: '', price: 0 });
});

test('totalPrice sums all rows', () => {
  const groups = listRows({ products, meals, days: 7, aisles, productAisle: {}, ticks: {}, extras: [] });
  // banaan 3×1.99=5.97, kwark 4×1.29=5.16, kip 5×6.49=32.45
  eq(totalPrice(groups), 43.58);
});

// ---- calc: kitchen measures (product.measure = { label, per }) --------------
const measured = [
  ...products,
  { id: 'knoflook', nl: 'Knoflook', en: 'Garlic', pack: 80, unit: 'g', price: 1.39, aisle: 'groente', url: 'u5', measure: { label: 'teen', per: 5 } },
  { id: 'olie', nl: 'Olie', en: 'Oil', pack: 500, unit: 'ml', price: 4.79, aisle: 'zuivel', url: 'u6', measure: { label: 'el', per: 15 } },
];
const measuredMeals = { ...meals, snack2: { name: 'M', ingredients: [{ product: 'knoflook', amount: 1 }, { product: 'olie', amount: 2 }], prep: '' } };

test('weeklyNeeds converts measures into pack units when products are given', () => {
  const n = weeklyNeeds(measuredMeals, 7, measured);
  eq(n.knoflook, 35); eq(n.olie, 210); eq(n.kip, 2450, 'unmeasured products unchanged');
});
test('weeklyNeeds without products treats amounts as pack units (legacy)', () => {
  eq(weeklyNeeds(measuredMeals, 7).knoflook, 7);
});
test('listRows uses measures for packs and shows the pack unit', () => {
  const groups = listRows({ products: measured, meals: measuredMeals, days: 7, aisles, productAisle: {}, ticks: {}, extras: [] });
  const olie = groups.flatMap(g => g.rows).find(r => r.id === 'olie');
  eq(olie.packs, 1); eq(olie.need, 210); eq(olie.label, '1 × 500 ml');
});
test('perServing shows the measure label as unit', () => {
  eq(perServing(measuredMeals.snack2, measured), [
    { id: 'knoflook', nl: 'Knoflook', en: 'Garlic', amount: 1, unit: 'teen', url: 'u5' },
    { id: 'olie', nl: 'Olie', en: 'Oil', amount: 2, unit: 'el', url: 'u6' },
  ]);
});

// ---- calc: per serving ------------------------------------------------------
test('perServing lists one serving with names and units', () => {
  eq(perServing(meals.ontbijt, products), [
    { id: 'kwark', nl: 'Magere kwark', en: 'Low-fat quark', amount: 250, unit: 'g', url: 'u2' },
    { id: 'banaan', nl: 'Bananen', en: 'Bananas', amount: 1, unit: 'st', url: 'u1' },
  ]);
});

// ---- calc: aisle helpers ----------------------------------------------------
test('effectiveAisles prefers local list', () => {
  eq(effectiveAisles(aisles, null), aisles);
  eq(effectiveAisles(aisles, [aisles[1]]), [aisles[1]]);
});
test('productAisleId prefers override', () => {
  eq(productAisleId(products[0], {}), 'groente');
  eq(productAisleId(products[0], { banaan: 'vlees' }), 'vlees');
});
test('slugify makes safe ids', () => {
  eq(slugify('Zuivel & Eieren'), 'zuivel-eieren');
  eq(slugify('  Diepvries  '), 'diepvries');
  eq(slugify('Café Ünïcode'), 'cafe-unicode');
});

// ---- calc: aisleDiff --------------------------------------------------------
test('aisleDiff reports nothing when local is null and no overrides', () => {
  eq(aisleDiff(aisles, products, null, {}), { changed: false, order: null, added: [], renamed: [], deleted: [], moved: [] });
});
test('aisleDiff reports nothing when local equals repo', () => {
  eq(aisleDiff(aisles, products, aisles.map(a => ({ ...a })), {}).changed, false);
});
test('aisleDiff detects reorder', () => {
  const d = aisleDiff(aisles, products, [aisles[2], aisles[0], aisles[1]], {});
  eq(d.changed, true);
  eq(d.order, ['vlees', 'groente', 'zuivel']);
  eq(d.added, []); eq(d.renamed, []); eq(d.deleted, []);
});
test('aisleDiff detects add, rename, delete', () => {
  const local = [
    { id: 'groente', name: 'Groente & Fruit' },
    { id: 'zuivel', name: 'Zuivel & Eieren' },
    { id: 'diepvries', name: 'Diepvries' },
  ];
  const d = aisleDiff(aisles, products, local, {});
  eq(d.added, [{ id: 'diepvries', name: 'Diepvries' }]);
  eq(d.renamed, [{ id: 'zuivel', from: 'Zuivel', to: 'Zuivel & Eieren' }]);
  eq(d.deleted, [{ id: 'vlees', name: 'Vlees' }]);
  eq(d.order, ['groente', 'zuivel', 'diepvries']);
});
test('aisleDiff detects product moves and ignores no-op overrides', () => {
  const d = aisleDiff(aisles, products, null, { kip: 'zuivel', banaan: 'groente' });
  eq(d.changed, true);
  eq(d.moved, [{ id: 'kip', nl: 'Kipfilet', from: 'vlees', to: 'zuivel' }]);
});

// ---- prompt -----------------------------------------------------------------
test('buildPrompt returns null when nothing changed', () => {
  eq(buildPrompt(aisleDiff(aisles, products, null, {}), aisles), null);
});
test('buildPrompt renders every section that has content', () => {
  const local = [
    { id: 'vlees', name: 'Vlees' },
    { id: 'groente', name: 'Groente & Fruit' },
    { id: 'zuivel', name: 'Zuivel & Eieren' },
    { id: 'diepvries', name: 'Diepvries' },
  ];
  const d = aisleDiff(aisles, products, local, { kip: 'diepvries' });
  const text = buildPrompt(d, local);
  const expected = [
    'Update the Meal Plan repo data (data/aisles.json, data/products.json) to match these in-app changes:',
    '',
    'Route order: 1. Vlees (vlees), 2. Groente & Fruit (groente), 3. Zuivel & Eieren (zuivel), 4. Diepvries (diepvries)',
    'Aisles added: Diepvries (id: diepvries)',
    'Aisles renamed: zuivel: "Zuivel" -> "Zuivel & Eieren"',
    'Products moved: kip (Kipfilet): vlees -> diepvries',
    '',
    'After updating, I will tap "Wis lokale route-wijzigingen" in the app.',
  ].join('\n');
  eq(text, expected);
});
test('buildPrompt omits the route order line when only products moved', () => {
  const d = aisleDiff(aisles, products, null, { kip: 'zuivel' });
  const text = buildPrompt(d, aisles);
  eq(text.includes('Route order'), false);
  eq(text.includes('Products moved: kip (Kipfilet): vlees -> zuivel'), true);
});
test('buildPrompt lists deleted aisles', () => {
  const d = aisleDiff(aisles, products, [aisles[0], aisles[1]], {});
  eq(buildPrompt(d, [aisles[0], aisles[1]]).includes('Aisles deleted: Vlees (vlees)'), true);
});

export default results;

// Node entry point
const isNodeMain = typeof process !== 'undefined' && process.argv?.[1]
  && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').replace(/^.*\//, ''));
if (isNodeMain) {
  let fail = 0;
  for (const r of results) {
    if (r.ok) console.log('ok   ', r.name);
    else { fail++; console.log('FAIL ', r.name, '\n      ', r.error); }
  }
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
}
