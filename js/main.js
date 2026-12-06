import { loadData } from './data.js';
import { state, setTab, setDays } from './state.js';
import { el } from './dom.js';
import { renderList, listSubtitle } from './views/list.js';
import { renderToday, todaySubtitle } from './views/today.js';
import { renderSettings, settingsSubtitle } from './views/settings.js';

const VIEWS = {
  lijst: { title: 'Boodschappen', render: renderList, subtitle: listSubtitle, days: true },
  vandaag: { title: 'Vandaag', render: renderToday, subtitle: todaySubtitle, days: false },
  instellingen: { title: 'Instellingen', render: renderSettings, subtitle: settingsSubtitle, days: true },
};

const root = document.getElementById('view');
const title = document.getElementById('title');
const subtitle = document.getElementById('subtitle');
const daysSeg = document.getElementById('days');
const tabs = document.querySelectorAll('nav.tabs button');
let data = null;
let renderedDay;

function renderDays() {
  daysSeg.replaceChildren(
    el('button', { 'aria-label': 'Minder dagen', onclick: () => { setDays(state.days - 1); render(); } }, '−'),
    el('span', { class: 'segv' }, `${state.days} ${state.days === 1 ? 'dag' : 'dagen'}`),
    el('button', { 'aria-label': 'Meer dagen', onclick: () => { setDays(state.days + 1); render(); } }, '+'),
  );
}

function render() {
  const tab = VIEWS[state.tab] ? state.tab : 'lijst';
  const v = VIEWS[tab];
  title.textContent = v.title;
  daysSeg.hidden = !v.days;
  if (v.days) renderDays();
  for (const b of tabs) {
    if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  }
  const ctx = { data, now: new Date(), rerender: render };
  renderedDay = ctx.now.toDateString();
  subtitle.textContent = v.subtitle(ctx);
  root.replaceChildren(v.render(ctx));
}

function refreshDate() {
  if (data && new Date().toDateString() !== renderedDay) render();
}

// Home-screen apps can resume after midnight without reloading the document.
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshDate();
});
window.addEventListener('focus', refreshDate);
window.setInterval(refreshDate, 60_000);

function showError(err) {
  subtitle.textContent = '';
  daysSeg.hidden = true;
  root.replaceChildren(el('div', { class: 'error' },
    el('strong', {}, 'De app kan de data niet laden.'),
    el('pre', {}, err.message || String(err)),
  ));
}

for (const b of tabs) {
  b.addEventListener('click', () => {
    setTab(b.dataset.tab);
    render();
    window.scrollTo(0, 0);
  });
}

loadData().then(d => { data = d; render(); }).catch(showError);

if ('serviceWorker' in navigator) {
  let controller = navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    const next = navigator.serviceWorker.controller;
    if (controller && next && next !== controller) location.reload();
    controller = next;
  });
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
