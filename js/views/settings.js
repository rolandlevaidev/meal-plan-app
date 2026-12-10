import { el } from '../dom.js';
import { effectiveAisles, productAisleId, aisleDiff, slugify } from '../calc.js';
import { buildPrompt } from '../prompt.js';
import { state, setAisles, setProductAisle, resetRoute } from '../state.js';

export const APP_VERSION = '0.6.0';

let deleting = null;        // aisle id whose delete confirmation is open
let confirmingReset = false;
let promptText = null;      // last generated prompt, shown in a textarea
let promptStatus = '';

function localCopy(data) {
  return effectiveAisles(data.aisles, state.aisles).map(a => ({ ...a }));
}

function productsIn(data, aisleId) {
  return data.products.filter(p => productAisleId(p, state.productAisle) === aisleId);
}

export function settingsSubtitle({ data }) {
  return `Versie ${APP_VERSION} · data geladen ${data.loadedAt.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })}`;
}

export function renderSettings({ data, rerender }) {
  const aisles = effectiveAisles(data.aisles, state.aisles);
  const repoAisleOf = Object.fromEntries(data.products.map(p => [p.id, p.aisle]));

  // ---- route editor -------------------------------------------------------
  const move = (i, dir) => {
    const list = localCopy(data);
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    setAisles(list); rerender();
  };
  const rename = (i, name) => {
    const list = localCopy(data);
    const n = name.trim();
    if (!n || n === list[i].name) return;
    list[i].name = n;
    setAisles(list); rerender();
  };
  const remove = (id, targetId) => {
    for (const p of productsIn(data, id)) setProductAisle(p.id, targetId, repoAisleOf[p.id]);
    setAisles(localCopy(data).filter(a => a.id !== id));
    deleting = null; rerender();
  };

  const routeRows = aisles.map((a, i) => {
    const count = productsIn(data, a.id).length;
    const nameInput = el('input', { type: 'text', value: a.name, 'aria-label': 'Naam gangpad',
      onchange: e => rename(i, e.target.value) });
    const row = el('div', { class: 'aisle' },
      el('div', { class: 'mv' },
        el('button', { class: 'icon sm', disabled: i === 0, 'aria-label': 'Omhoog', onclick: () => move(i, -1) }, '▲'),
        el('button', { class: 'icon sm', disabled: i === aisles.length - 1, 'aria-label': 'Omlaag', onclick: () => move(i, 1) }, '▼'),
      ),
      nameInput,
      el('span', { class: 'count' }, count),
      el('button', { class: 'icon', 'aria-label': 'Verwijderen', onclick: () => { deleting = deleting === a.id ? null : a.id; rerender(); } }, '🗑'),
    );
    if (deleting !== a.id) return row;
    const others = aisles.filter(o => o.id !== a.id);
    if (count === 0 || others.length === 0) {
      return el('div', {}, row, el('div', { class: 'confirm' },
        el('span', {}, count ? 'Kan niet verwijderen: laatste gangpad.' : `"${a.name}" verwijderen?`),
        count ? null : el('button', { class: 'btn danger', onclick: () => remove(a.id, null) }, 'Verwijderen'),
        el('button', { class: 'btn', onclick: () => { deleting = null; rerender(); } }, 'Annuleren'),
      ));
    }
    const target = el('select', {}, ...others.map(o => el('option', { value: o.id }, o.name)));
    return el('div', {}, row, el('div', { class: 'confirm' },
      el('span', {}, `Verplaats ${count} product${count === 1 ? '' : 'en'} naar`),
      target,
      el('button', { class: 'btn danger', onclick: () => remove(a.id, target.value) }, 'Verwijderen'),
      el('button', { class: 'btn', onclick: () => { deleting = null; rerender(); } }, 'Annuleren'),
    ));
  });

  const addInput = el('input', { type: 'text', placeholder: 'Nieuw gangpad…', enterkeyhint: 'done', autocomplete: 'off',
    onkeydown: e => { if (e.key === 'Enter') addAisle(); } });
  const addAisle = () => {
    const name = addInput.value.trim();
    if (!name) return;
    const list = localCopy(data);
    let id = slugify(name) || 'gangpad', base = id, n = 2;
    while (list.some(a => a.id === id) || id === 'overig') id = `${base}-${n++}`;
    list.push({ id, name });
    setAisles(list); rerender();
  };

  const route = [
    el('h2', { class: 'sec' }, el('span', {}, 'Looproute')),
    el('div', { class: 'card' },
      el('p', { class: 'note', style: 'margin-bottom:8px' }, 'De volgorde waarin je door de winkel loopt. Producten zonder gangpad komen onder "Overig".'),
      ...routeRows,
      el('div', { class: 'form', style: 'margin-top:10px' }, addInput, el('button', { class: 'btn', onclick: addAisle }, 'Toevoegen')),
    ),
  ];

  // ---- product -> aisle ---------------------------------------------------
  const productRows = data.products.map(p => {
    const current = productAisleId(p, state.productAisle);
    const known = aisles.some(a => a.id === current);
    const select = el('select', { 'aria-label': `Gangpad voor ${p.nl}`,
        onchange: e => { setProductAisle(p.id, e.target.value, repoAisleOf[p.id]); rerender(); } },
      known ? null : el('option', { value: current, selected: true }, 'Overig'),
      ...aisles.map(a => el('option', { value: a.id, selected: a.id === current }, a.name)),
    );
    return el('div', { class: 'row' + (state.productAisle[p.id] ? ' changed' : '') },
      el('div', { class: 'rm' }, el('div', { class: 'ttl' }, p.nl), el('div', { class: 'sub' }, p.en)),
      select,
    );
  });
  const products = [
    el('h2', { class: 'sec' }, el('span', {}, 'Producten per gangpad')),
    el('div', { class: 'card tight' }, ...productRows),
  ];

  // ---- prompt for Claude --------------------------------------------------
  const diff = aisleDiff(data.aisles, data.products, state.aisles, state.productAisle);
  const copyPrompt = async () => {
    const text = buildPrompt(diff, aisles);
    if (!text) { promptText = null; promptStatus = 'Geen wijzigingen ten opzichte van de repo.'; rerender(); return; }
    promptText = text;
    try { await navigator.clipboard.writeText(text); promptStatus = 'Gekopieerd naar klembord.'; }
    catch { promptStatus = 'Kopiëren mislukt; selecteer de tekst hieronder.'; }
    rerender();
  };
  const resetBlock = confirmingReset
    ? el('div', { class: 'confirm' },
        el('span', {}, 'Lokale route-wijzigingen wissen en de repo-route gebruiken?'),
        el('button', { class: 'btn danger', onclick: () => { resetRoute(); confirmingReset = false; promptText = null; promptStatus = ''; rerender(); } }, 'Ja, wissen'),
        el('button', { class: 'btn', onclick: () => { confirmingReset = false; rerender(); } }, 'Nee'),
      )
    : el('button', { class: 'btn wide', disabled: !diff.changed, onclick: () => { confirmingReset = true; rerender(); } }, 'Wis lokale route-wijzigingen');

  const sync = [
    el('h2', { class: 'sec' }, el('span', {}, 'Wijzigingen naar de repo')),
    el('div', { class: 'card' },
      el('p', { class: 'note' }, diff.changed
        ? 'Er zijn lokale wijzigingen aan de route. Kopieer de prompt en plak hem bij Claude.'
        : 'De route komt overeen met de repo.'),
      el('button', { class: 'btn wide primary', disabled: !diff.changed, onclick: copyPrompt }, 'Kopieer prompt voor Claude'),
      promptStatus ? el('p', { class: 'status' + (promptStatus.startsWith('Gekopieerd') ? ' ok' : '') }, promptStatus) : null,
      promptText ? el('textarea', { class: 'prompt', readonly: true, rows: 8, onclick: e => e.target.select() }, promptText) : null,
      resetBlock,
    ),
  ];

  // ---- about --------------------------------------------------------------
  const checkUpdate = async () => {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) await reg.update();
    location.reload();
  };
  const about = [
    el('h2', { class: 'sec' }, el('span', {}, 'App')),
    el('div', { class: 'card' },
      el('p', { class: 'note' }, `Versie ${APP_VERSION} · data geladen ${data.loadedAt.toLocaleString('nl-NL')}. De app werkt offline; na een wijziging in de repo haalt hij bij de volgende start de nieuwe versie op.`),
      el('button', { class: 'btn wide', onclick: checkUpdate }, 'Controleer op update'),
    ),
  ];

  return el('div', {}, ...route, ...products, ...sync, ...about);
}
