// Pure calculations. No DOM, no storage. Everything here is covered by test/tests.mjs.

export const SLOTS = ['ontbijt', 'ochtend', 'lunch', 'snack1', 'diner', 'snack2'];
export const SLOT_LABELS = {
  ontbijt: 'Ontbijt', ochtend: 'Tussendoor · ochtend', lunch: 'Lunch',
  snack1: 'Tussendoor · middag', diner: 'Diner', snack2: 'Toetje',
};
export const WEEKDAYS = ['Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag', 'Zondag'];
export const OVERIG = { id: 'overig', name: 'Overig' };

const round2 = n => Math.round(n * 100) / 100;

/**
 * Ingredient amounts are in the product's kitchen measure when `product.measure = { label, per }`
 * is set (e.g. 1 "teen" = 5 g, 1 "el" = 15 ml); otherwise in the pack unit.
 */
export function measurePer(product) {
  return product?.measure?.per ?? 1;
}
export function servingUnit(product) {
  return product?.measure?.label ?? product.unit;
}

/** Local day of the week, with Monday at index 0. */
export function weekdayIndex(date = new Date()) {
  return (date.getDay() + 6) % WEEKDAYS.length;
}

/** Resolve the scheduled dinner. Older meal files can still supply a single dinner. */
export function mealsForDay(meals, day) {
  const dinner = meals.diner;
  if (!dinner?.rotation) return meals;
  return { ...meals, diner: dinner.recipes[dinner.rotation[day]] };
}

/** Total pack units for consecutive calendar days, beginning on `startDay`. */
export function weeklyNeeds(meals, days, products = [], startDay = 0) {
  const byId = new Map(products.map(p => [p.id, p]));
  const needs = {};
  for (let offset = 0; offset < days; offset++) {
    const daily = mealsForDay(meals, (startDay + offset) % WEEKDAYS.length);
    for (const slot of SLOTS) {
      for (const ing of daily[slot]?.ingredients ?? []) {
        const per = measurePer(byId.get(ing.product));
        needs[ing.product] = (needs[ing.product] || 0) + ing.amount * per;
      }
    }
  }
  return needs;
}

export function packsFor(total, pack) {
  if (!total || total <= 0) return 0;
  return Math.ceil(total / pack - 1e-9);
}

export function effectiveAisles(repoAisles, localAisles) {
  return localAisles || repoAisles;
}

export function productAisleId(product, productAisle) {
  return productAisle[product.id] || product.aisle;
}

export function slugify(name) {
  return name
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function qtyLabel(packs, pack, unit) {
  return `${packs} × ${pack} ${unit}`;
}

/**
 * Build the shopping list: groups in route order, each with rows.
 * Ticked rows sink to the bottom of their group. Products whose aisle no longer
 * exists, plus free-text extras, land in a trailing "Overig" group.
 */
export function listRows({ products, meals, days, startDay = 0, aisles, productAisle, ticks, extras }) {
  const needs = weeklyNeeds(meals, days, products, startDay);
  const byAisle = new Map(aisles.map(a => [a.id, []]));
  const overig = [];

  for (const p of products) {
    const need = needs[p.id];
    if (!need) continue;
    const packs = packsFor(need, p.pack);
    const row = {
      id: p.id, nl: p.nl, en: p.en, url: p.url,
      packs, pack: p.pack, unit: p.unit, need,
      label: p.packLabel ? `${packs} × ${p.packLabel}` : qtyLabel(packs, p.pack, p.unit),
      price: round2(packs * p.price),
      ticked: !!ticks[p.id],
    };
    const aisleId = productAisleId(p, productAisle);
    (byAisle.get(aisleId) || overig).push(row);
  }

  for (const x of extras) {
    overig.push({ id: x.id, nl: x.name, en: '', extra: true, ticked: !!x.ticked, label: '', price: 0 });
  }

  const sortTicked = rows => [...rows.filter(r => !r.ticked), ...rows.filter(r => r.ticked)];
  const groups = [];
  for (const a of aisles) {
    const rows = byAisle.get(a.id);
    if (rows.length) groups.push({ id: a.id, name: a.name, rows: sortTicked(rows) });
  }
  if (overig.length) groups.push({ ...OVERIG, rows: sortTicked(overig) });
  return groups;
}

export function totalPrice(groups) {
  return round2(groups.flatMap(g => g.rows).reduce((s, r) => s + (r.price || 0), 0));
}

/** One serving of a meal, resolved against the product list. */
export function perServing(meal, products) {
  const byId = new Map(products.map(p => [p.id, p]));
  return meal.ingredients.map(ing => {
    const p = byId.get(ing.product);
    return { id: p.id, nl: p.nl, en: p.en, amount: ing.amount, unit: servingUnit(p), url: p.url };
  });
}

/** Difference between repo data and the local route configuration. */
export function aisleDiff(repoAisles, repoProducts, localAisles, productAisle) {
  const diff = { changed: false, order: null, added: [], renamed: [], deleted: [], moved: [] };

  if (localAisles) {
    const repoById = new Map(repoAisles.map(a => [a.id, a]));
    const localById = new Map(localAisles.map(a => [a.id, a]));
    for (const a of localAisles) {
      const r = repoById.get(a.id);
      if (!r) diff.added.push({ id: a.id, name: a.name });
      else if (r.name !== a.name) diff.renamed.push({ id: a.id, from: r.name, to: a.name });
    }
    for (const a of repoAisles) {
      if (!localById.has(a.id)) diff.deleted.push({ id: a.id, name: a.name });
    }
    const repoOrder = repoAisles.map(a => a.id).join('|');
    const localOrder = localAisles.map(a => a.id).join('|');
    if (repoOrder !== localOrder) diff.order = localAisles.map(a => a.id);
  }

  const productsById = new Map(repoProducts.map(p => [p.id, p]));
  for (const [id, to] of Object.entries(productAisle || {})) {
    const p = productsById.get(id);
    if (p && p.aisle !== to) diff.moved.push({ id, nl: p.nl, from: p.aisle, to });
  }

  diff.changed = !!(diff.order || diff.added.length || diff.renamed.length || diff.deleted.length || diff.moved.length);
  return diff;
}
