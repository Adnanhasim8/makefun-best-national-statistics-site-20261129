// Meridia National Statistics — router and shell (main.js).
// One job: hash routing for the 8 pages, the dark-mode toggle, and the global
// search box that jumps to the datasets page with the query applied.
import { ROUTES } from './views.js';

const main = document.querySelector('#main');
const navLinks = [...document.querySelectorAll('[data-nav]')];

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '').split('/')[0];
  return ROUTES[hash] ? hash : 'home';
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route]();
  main.innerHTML = view.html;
  view.mount(main);
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === route));
  document.title = route === 'home'
    ? 'Meridia National Statistics — 8 pages · 12 charts · 24 datasets'
    : `Meridia National Statistics — ${route[0].toUpperCase() + route.slice(1)}`;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);

// Dark mode, remembered for this browser only.
const themeBtn = document.querySelector('#theme-toggle');
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? '☀ Light' : '☾ Dark';
  themeBtn.setAttribute('aria-pressed', String(dark));
  try { localStorage.setItem('meridia-theme', dark ? 'dark' : 'light'); } catch { /* private mode */ }
}
let savedTheme = null;
try { savedTheme = localStorage.getItem('meridia-theme'); } catch { /* private mode */ }
applyTheme(savedTheme === 'dark');
themeBtn.addEventListener('click', () => applyTheme(!document.body.classList.contains('dark')));

// Global search: jump to Datasets with the query filled in.
const searchInput = document.querySelector('#global-search');
searchInput.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const q = searchInput.value.trim();
  if (!q) return;
  try { sessionStorage.setItem('meridia-search', q); } catch { /* storage unavailable */ }
  location.hash = '#/datasets';
  if (currentRoute() === 'datasets') render();
});
window.addEventListener('hashchange', () => {
  if (currentRoute() !== 'datasets') return;
  let q = null;
  try { q = sessionStorage.getItem('meridia-search'); sessionStorage.removeItem('meridia-search'); } catch { /* storage unavailable */ }
  if (!q) return;
  const box = document.querySelector('#ds-search');
  if (box) {
    box.value = q;
    box.dispatchEvent(new Event('input'));
  }
});

render();
