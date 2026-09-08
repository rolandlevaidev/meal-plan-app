import { el, fmtQty } from '../dom.js';
import { SLOTS, SLOT_LABELS, perServing } from '../calc.js';

// Which meal is most likely being prepared right now: used as the initially expanded card.
function slotForNow(d = new Date()) {
  const h = d.getHours() + d.getMinutes() / 60;
  if (h < 10.5) return 'ontbijt';
  if (h < 14) return 'lunch';
  if (h < 17) return 'snack1';
  if (h < 20.5) return 'diner';
  return 'snack2';
}

let open = slotForNow();

export function todaySubtitle({ data }) {
  const n = SLOTS.filter(s => data.meals[s]).length;
  return `Elke dag hetzelfde · ${n} eetmomenten`;
}

export function renderToday({ data, rerender }) {
  const cards = SLOTS.map(slot => {
    const meal = data.meals[slot];
    const expanded = open === slot && !!meal;
    const head = el('button', { class: 'mhead', 'aria-expanded': expanded ? 'true' : 'false',
        onclick: () => { if (!meal) return; open = expanded ? null : slot; rerender(); } },
      el('div', {},
        el('div', { class: 'when' }, SLOT_LABELS[slot]),
        el('h3', {}, meal ? meal.name : 'Leeg'),
      ),
      meal ? el('span', { class: 'chev', 'aria-hidden': true }) : null,
    );
    const body = expanded ? el('div', { class: 'mbody' },
      ...perServing(meal, data.products).map(i => el('div', { class: 'ing' },
        el('div', { class: 'n' }, i.nl,
          el('a', { href: i.url, target: '_blank', rel: 'noopener' }, 'AH ↗'),
          el('span', {}, i.en)),
        el('div', { class: 'a' }, fmtQty(i.amount, i.unit)),
      )),
      ...(steps(meal.prep).length ? [
        el('h4', {}, 'Bereiding'),
        el('ol', { class: 'steps' }, ...steps(meal.prep).map((s, i) => el('li', {}, el('span', { class: 't' }, i + 1), el('span', { class: 'x' }, s)))),
      ] : [el('p', { class: 'note', style: 'margin-top:10px' }, 'Geen bereiding nodig.')]),
    ) : null;
    return el('section', { class: 'mcard' + (expanded ? ' open' : '') + (meal ? '' : ' empty') }, head, body);
  });
  return el('div', {}, ...cards);
}

function steps(prep) {
  if (Array.isArray(prep)) return prep.filter(Boolean);
  return prep ? [prep] : [];
}
