// NusaStat — router. Hash routes, one per theme, rendered into #app.
//   #/            Overview (headline indicators)
//   #/population  #/economy  #/employment  #/education  #/health  #/trade  #/regions  #/about
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { views } from './views.js';

const app = document.getElementById('app');
const NAV = [
  ['#/', 'Ringkasan'],
  ['#/population', 'Penduduk'],
  ['#/economy', 'Ekonomi'],
  ['#/employment', 'Ketenagakerjaan'],
  ['#/education', 'Pendidikan'],
  ['#/health', 'Kesehatan'],
  ['#/trade', 'Perdagangan'],
  ['#/regions', 'Daerah'],
  ['#/about', 'Tentang'],
];

function navLinks(current) {
  return NAV.map(([href, label]) => {
    const active = href === current ? ' aria-current="page"' : '';
    return `<a href="${href}"${active}>${label}</a>`;
  }).join('');
}

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([a-z]+)/) || [null, ''])[1];
  const view = views[route] || (route === '' ? views.overview : views.missing);
  const current = route === '' ? '#/' : `#/${route}`;
  document.getElementById('nav').innerHTML = navLinks(current);
  document.title = `${view.title} · NusaStat — Statistik Indonesia`;
  app.innerHTML = view.html();
  view.mount();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
