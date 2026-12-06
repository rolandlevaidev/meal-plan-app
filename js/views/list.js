import { el, fmtPrice, fmtQty } from '../dom.js';
import { listRows, totalPrice, effectiveAisles, weekdayIndex, WEEKDAYS } from '../calc.js';
import { state, toggleTick, addExtra, toggleExtra, removeExtra, newWeek, setStartDay } from '../state.js';

let confirmingNewWeek = false;

function groupsFor(data, now) {
  const aisles = effectiveAisles(data.aisles, state.aisles);
  return listRows({
    products: data.products, meals: data.meals, days: state.days,
    startDay: state.startDay ?? weekdayIndex(now),
    aisles, productAisle: state.productAisle, ticks: state.ticks, extras: state.extras,
  });
}

export function listSubtitle({ data, now }) {
  const groups = groupsFor(data, now);
  const rows = groups.flatMap(g => g.rows);
  const done = rows.filter(r => r.ticked).length;
  return `${rows.length} items · ${done} in de kar · ${fmtPrice(totalPrice(groups))}`;
}

export function renderList({ data, now, rerender }) {
  const groups = groupsFor(data, now);
  const rows = groups.flatMap(g => g.rows);
  const done = rows.filter(r => r.ticked).length;
  const pct = rows.length ? Math.round(done / rows.length * 100) : 0;

  const start = data.meals.diner?.rotation ? el('label', { class: 'weekday-control' },
    'Startdag',
    el('select', { onchange: e => {
      const { value } = e.target;
      setStartDay(value === '' ? null : Number(value));
      rerender();
    } },
    el('option', { value: '', selected: state.startDay === null }, `Vandaag · ${WEEKDAYS[weekdayIndex(now)]}`),
    ...WEEKDAYS.map((day, i) => el('option', { value: i, selected: state.startDay === i }, day))),
  ) : null;

  const progress = el('div', { class: 'bar2' },
    el('div', { class: 'prog' }, el('i', { style: `width:${pct}%` })),
    el('span', { class: 'cnt' }, `${done}/${rows.length}`),
    el('button', { class: 'btn link', onclick: () => { confirmingNewWeek = !confirmingNewWeek; rerender(); } }, 'Nieuwe week'),
  );
  const confirm = confirmingNewWeek ? el('div', { class: 'confirm', style: 'margin:0 0 12px' },
    el('span', {}, 'Alle vinkjes en extra items wissen?'),
    el('button', { class: 'btn danger', onclick: () => { newWeek(); confirmingNewWeek = false; rerender(); } }, 'Ja, wissen'),
    el('button', { class: 'btn', onclick: () => { confirmingNewWeek = false; rerender(); } }, 'Nee'),
  ) : null;

  const sections = groups.flatMap(g => {
    const allDone = g.rows.every(r => r.ticked);
    return [
      el('h2', { class: 'sec' + (allDone ? ' cleared' : '') }, el('span', {}, g.name), el('span', { class: 'secr' }, fmtPrice(totalPrice([g])))),
      el('div', { class: 'card tight' }, ...g.rows.map(r => renderItem(r, rerender))),
    ];
  });

  const extraInput = el('input', {
    type: 'text', placeholder: 'Extra item, bijv. afwasmiddel', enterkeyhint: 'done', autocomplete: 'off',
    onkeydown: e => { if (e.key === 'Enter') { addExtra(extraInput.value); rerender(); } },
  });
  const extras = el('div', { class: 'card', style: 'margin-top:16px' },
    el('div', { class: 'form' }, extraInput, el('button', { class: 'btn', onclick: () => { addExtra(extraInput.value); rerender(); } }, 'Toevoegen')),
  );

  const total = el('div', { class: 'tot' },
    el('span', {}, 'Totaal ', el('small', {}, `${state.days} ${state.days === 1 ? 'dag' : 'dagen'}`)),
    el('span', { class: 'tnum' }, fmtPrice(totalPrice(groups))),
  );

  return el('div', {}, start, progress, confirm,
    groups.length ? sections : el('p', { class: 'note' }, 'Geen producten in het maaltijdplan.'),
    total, extras);
}

function renderItem(r, rerender) {
  const onTick = () => { r.extra ? toggleExtra(r.id) : toggleTick(r.id); rerender(); };
  const sub = r.extra ? null : el('span', { class: 'is' }, r.en, ' · nodig ', el('b', {}, fmtQty(r.need, r.unit)));
  const right = r.extra
    ? el('button', { class: 'ix', 'aria-label': 'Verwijderen', onclick: e => { e.stopPropagation(); removeExtra(r.id); rerender(); } }, '×')
    : el('span', { class: 'ip' }, fmtPrice(r.price), el('i', {}, r.label));
  return el('div', { class: 'item', role: 'checkbox', 'aria-checked': r.ticked ? 'true' : 'false', tabindex: 0,
      onclick: onTick, onkeydown: e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); onTick(); } } },
    el('span', { class: 'bx', 'aria-hidden': true }, r.ticked ? '✓' : ''),
    el('span', { class: 'im' }, el('span', { class: 'ib' }, r.nl), sub),
    right,
  );
}
