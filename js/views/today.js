import { el, fmtQty } from '../dom.js';
import { SLOTS, SLOT_LABELS, WEEKDAYS, mealsForDay, weekdayIndex, perServing } from '../calc.js';

// Which meal is most likely being prepared right now: used as the initially expanded card.
function slotForNow(d = new Date()) {
  const h = d.getHours() + d.getMinutes() / 60;
  if (h < 10) return 'ontbijt';
  if (h < 12) return 'ochtend';
  if (h < 14) return 'lunch';
  if (h < 17) return 'snack1';
  if (h < 20.5) return 'diner';
  return 'snack2';
}

let open;
let previewDay = null;

export function todaySubtitle({ data, now }) {
  const day = previewDay ?? weekdayIndex(now);
  const meals = mealsForDay(data.meals, day);
  const n = SLOTS.filter(s => meals[s]).length;
  return `${WEEKDAYS[day]} · ${n} eetmomenten`;
}

export function renderToday({ data, now, rerender }) {
  const today = weekdayIndex(now);
  const meals = mealsForDay(data.meals, previewDay ?? today);
  const currentSlot = slotForNow(now);
  const initialSlot = meals[currentSlot] ? currentSlot : 'lunch';
  const cards = SLOTS.filter(slot => slot in meals).map(slot => {
    const meal = meals[slot];
    const expanded = (open === undefined ? initialSlot : open) === slot && !!meal;
    const head = el('button', { class: 'mhead', 'aria-expanded': expanded ? 'true' : 'false',
        onclick: () => { if (!meal) return; open = expanded ? null : slot; rerender(); } },
      el('div', {},
        el('div', { class: 'when' }, meal?.time ? `${SLOT_LABELS[slot]} · ${meal.time}` : SLOT_LABELS[slot]),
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
  const picker = data.meals.diner?.rotation ? el('label', { class: 'weekday-control' },
    'Menu voor',
    el('select', { onchange: e => {
      const { value } = e.target;
      previewDay = value === '' ? null : Number(value);
      open = previewDay === null ? undefined : 'diner';
      rerender();
    } },
    el('option', { value: '', selected: previewDay === null }, `Vandaag · ${WEEKDAYS[today]}`),
    ...WEEKDAYS.map((day, i) => el('option', { value: i, selected: previewDay === i }, day))),
  ) : null;
  return el('div', {}, picker, ...cards);
}

function steps(prep) {
  if (Array.isArray(prep)) return prep.filter(Boolean);
  return prep ? [prep] : [];
}
