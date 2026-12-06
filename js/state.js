// Per-device state in localStorage. Everything else comes from the repo JSON.

const KEY = 'mealplan.v1';

const defaults = () => ({
  days: 7,
  startDay: null,    // null = start shopping on the device's current weekday
  ticks: {},          // { productId: true }
  extras: [],         // [{ id, name, ticked }]
  aisles: null,       // null = use repo route; otherwise [{ id, name }] is authoritative
  productAisle: {},   // { productId: aisleId } overrides
  tab: 'lijst',
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults();
    return { ...defaults(), ...JSON.parse(raw) };
  } catch {
    return defaults();
  }
}

export const state = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode etc. */ }
}

export function setDays(n) {
  state.days = Math.min(31, Math.max(1, Math.round(n) || 1));
  save();
}

export function setStartDay(day) {
  state.startDay = day;
  save();
}

export function setTab(tab) { state.tab = tab; save(); }

export function toggleTick(id) {
  if (state.ticks[id]) delete state.ticks[id]; else state.ticks[id] = true;
  save();
}

export function addExtra(name) {
  const n = name.trim();
  if (!n) return;
  state.extras.push({ id: 'x' + Date.now().toString(36), name: n, ticked: false });
  save();
}

export function toggleExtra(id) {
  const x = state.extras.find(e => e.id === id);
  if (x) { x.ticked = !x.ticked; save(); }
}

export function removeExtra(id) {
  state.extras = state.extras.filter(e => e.id !== id);
  save();
}

export function newWeek() {
  state.ticks = {};
  state.extras = [];
  save();
}

export function setAisles(list) {
  state.aisles = list ? list.map(a => ({ id: a.id, name: a.name })) : null;
  save();
}

/** Set an override; passing the product's repo aisle removes the override instead. */
export function setProductAisle(productId, aisleId, repoAisleId) {
  if (aisleId === repoAisleId) delete state.productAisle[productId];
  else state.productAisle[productId] = aisleId;
  save();
}

export function resetRoute() {
  state.aisles = null;
  state.productAisle = {};
  save();
}
