// Meridia National Statistics — page renderers (views.js).
// One job: turn data.js into the 8 pages. Every link, button and control here
// does something real: charts re-draw, tables sort and filter, files download.
import {
  META, YEARS, POPULATION, GDP, UNEMPLOYMENT, INFLATION, LIFE_EXPECTANCY,
  AGE_GROUPS, SECTORS, REGIONS, HEALTH, CAUSES_OF_DEATH, EDUCATION,
  ENROLMENT_BY_LEVEL, TRADE, TRADE_PARTNERS, RELEASES, DATASETS,
  totalPopulation, gdpPerCapita, fmt, fmtMoney,
} from './data.js';
import { lineChart, barChart, donutChart } from './charts.js';

const SRC = 'Source: Meridia National Statistics Office';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function kpi(label, value, sub, delta = '') {
  return `<div class="kpi"><div class="k-label">${label}</div><div class="k-value">${value}</div><div class="k-sub">${sub}</div>${delta ? `<div class="k-delta">${delta}</div>` : ''}</div>`;
}
function chartCard(title, sub, chartEl, note) {
  return `<section class="card"><h3 class="chart-title">${title}</h3><p class="chart-sub">${sub}</p><div class="chart-box"></div><p class="source-note">${note}</p></section>`;
}
function mountCharts(root, charts) {
  root.querySelectorAll('.chart-box').forEach((box, i) => { if (charts[i]) box.appendChild(charts[i]); });
}
function sourceLine(text) { return `<p class="source-note">${text}</p>`; }

function downloadCsv(filename, header, rows) {
  const csv = [header, ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

// ---- Home / Overview -------------------------------------------------------
export function viewHome() {
  const pop = (totalPopulation() / 1e6).toFixed(1);
  const html = `
  <section class="hero"><div class="wrap">
    <h1>Meridia in numbers — 8 pages · 12 charts · 24 datasets</h1>
    <p>Population, economy, health, education and regions of Meridia, 2015–2025. Every figure names its source and year, and every chart, table and tool on this site works.</p>
    <div class="counts"><span class="count-pill">📊 12 charts</span><span class="count-pill">🗺️ 12 regions</span><span class="count-pill">📁 24 datasets</span><span class="count-pill">📅 11 years of series</span></div>
  </div></section>
  <div class="wrap">
  <div class="kpis">
    ${kpi('Population (2025)', pop + ' million', 'Census 2025 · +0.4% on 2024', '<span class="up">▲ 48.2m, up from 44.9m in 2015</span>')}
    ${kpi('GDP (2025)', fmtMoney(612) + ' billion', 'National Accounts 2025 · MCR', '<span class="up">▲ +3.4% real growth in 2025</span>')}
    ${kpi('GDP per person', fmtMoney(gdpPerCapita()), 'Computed from GDP ÷ population, 2025', '<span class="up">▲ $9,176 in 2015 → $12,693 in 2025</span>')}
    ${kpi('Unemployment', '4.1%', 'Labour Force Survey, Oct 2025', '<span class="up">▼ Lowest since records began</span>')}
    ${kpi('Life expectancy', '78.9 years', 'Vital Statistics 2025', '<span class="up">▲ 76.8 years in 2015</span>')}
    ${kpi('Inflation (2025)', '2.8%', 'CPI Release, Oct 2025', '<span class="down">▼ Down from 6.1% in 2022</span>')}
  </div>
  <div class="grid2" id="home-charts">
    ${chartCard('Population growth, 2015–2025', 'End-of-year population, millions', null, SRC + ', Annual Population Estimates 2025.')}
    ${chartCard('GDP, 2015–2025', 'Billion Meridian crowns, current prices', null, SRC + ', National Accounts 2025.')}
  </div>
  <div class="grid2">
    <section class="card"><h2>Latest releases</h2>
      <ul class="news-list">${RELEASES.map((r) => `<li><time>${r.date}</time><strong>${r.title}</strong> <span class="badge">${r.tag}</span></li>`).join('')}</ul>
      <p><a href="#/datasets">Browse all 24 datasets →</a></p>
    </section>
    <section class="card"><h2>Start exploring</h2>
      <p>Find the numbers you need in one click:</p>
      <ul class="link-list">
        <li>👥 <a href="#/population">Population</a> — age pyramid, growth and all 12 regions</li>
        <li>💹 <a href="#/economy">Economy</a> — GDP, sectors, trade and inflation</li>
        <li>❤️ <a href="#/health">Health</a> — life expectancy, hospitals, causes of death</li>
        <li>🎓 <a href="#/education">Education</a> — enrolment, literacy, graduates</li>
        <li>🗺️ <a href="#/regions">Regions</a> — compare any two regions side by side</li>
      </ul>
      <div class="callout"><strong>New here?</strong> The <a href="#/about">About &amp; Methods</a> page explains every definition, source and revision.</div>
    </section>
  </div>
  ${sourceLine('All figures: Meridia National Statistics Office, releases of 2025. Updated 14 November 2025.')}
  </div>`;
  return { html, mount(root) {
    mountCharts(root, [
      lineChart({ years: YEARS, values: POPULATION, label: 'Population 2015–2025', format: (v) => v.toFixed(1) + 'm' }),
      lineChart({ years: YEARS, values: GDP, label: 'GDP 2015–2025', format: (v) => '$' + v + 'bn', colour: '#0f2a4a' }),
    ]);
  } };
}

// ---- Population ------------------------------------------------------------
export function viewPopulation() {
  const rows = [...REGIONS].sort((a, b) => b.pop - a.pop);
  const maxPop = rows[0].pop;
  const html = `
  <h1>Population of Meridia</h1>
  <p class="lede">48.2 million people at the end of 2025, spread across 12 regions — from 6.9 million in Southport to 1.7 million in Ironhills. Meridia's population has grown every year since 2015.</p>
  <div class="kpis">
    ${kpi('Population (2025)', '48.2 million', 'Census 2025')}
    ${kpi('Growth since 2015', '+7.3%', '44.9m → 48.2m in 10 years')}
    ${kpi('Density', '154 per km²', '48.2m people ÷ 312,400 km²')}
  </div>
  <div class="grid2" id="pop-charts">
    ${chartCard('Population, 2015–2025', 'Millions, end of year', null, SRC + ', Annual Population Estimates 2025.')}
    ${chartCard('Age structure, 2025', 'Share of population by age group', null, SRC + ', Census 2025.')}
  </div>
  <section class="card"><h2>Population by region, 2025</h2>
    <p>Sort the table by clicking a column heading. Populations are in thousands.</p>
    <div class="table-wrap"><table id="region-table">
      <thead><tr><th><button data-sort="name">Region ↕</button></th><th class="num"><button data-sort="pop">Population (000s) ↕</button></th><th class="num"><button data-sort="density">Density /km² ↕</button></th><th>Share of Meridia</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td><a href="#/regions">${r.name}</a></td><td class="num">${fmt(r.pop)}</td><td class="num">${fmt(r.density)}</td><td><span class="bar-cell"><span class="bar" style="width:${Math.round((r.pop / maxPop) * 160)}px"></span>${((r.pop / 48214) * 100).toFixed(1)}%</span></td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine(SRC + ', Regional Population Estimates 2025. Regional figures sum to 48,214,000.')}
    <p><button class="btn" id="dl-pop">⬇ Download regional population (CSV)</button></p>
  </section>`;
  return { html, mount(root) {
    mountCharts(root, [
      lineChart({ years: YEARS, values: POPULATION, label: 'Population 2015–2025', format: (v) => v.toFixed(1) + 'm' }),
      barChart({ items: AGE_GROUPS.map((a) => ({ label: a.label, value: a.pct, colour: '#0e7c6b' })), format: (v) => v.toFixed(1) + '%' }),
    ]);
    sortTable(root.querySelector('#region-table'));
    root.querySelector('#dl-pop').addEventListener('click', () => {
      downloadCsv('meridia-regional-population-2025.csv', ['Region', 'Population', 'Density per km2'],
        REGIONS.map((r) => [r.name, r.pop * 1000, r.density]));
      toast('Downloaded meridia-regional-population-2025.csv');
    });
  } };
}

function sortTable(table) {
  let dir = 1;
  table.querySelectorAll('th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      const tbody = table.querySelector('tbody');
      const rows = [...tbody.querySelectorAll('tr')];
      const idx = [...table.querySelectorAll('th')].indexOf(btn.closest('th'));
      rows.sort((a, b) => {
        const av = a.children[idx].textContent.trim(), bv = b.children[idx].textContent.trim();
        const an = parseFloat(av.replace(/[^0-9.]/g, '')), bn = parseFloat(bv.replace(/[^0-9.]/g, ''));
        if (!Number.isNaN(an) && !Number.isNaN(bn)) return (an - bn) * dir;
        return av.localeCompare(bv) * dir;
      });
      dir *= -1;
      rows.forEach((r) => tbody.appendChild(r));
    });
  });
}

// ---- Economy ---------------------------------------------------------------
export function viewEconomy() {
  const html = `
  <h1>Economy of Meridia</h1>
  <p class="lede">GDP of $612 billion in 2025, $12,693 per person. Services produce 61.2% of value added, industry 27.4% and agriculture 11.4%. Choose a series below to redraw the main chart.</p>
  <div class="kpis">
    ${kpi('GDP (2025)', '$612 billion', 'National Accounts 2025', '<span class="up">▲ +3.4% real growth</span>')}
    ${kpi('Exports (2025)', '$148.6 billion', 'Trade Statistics 2025', '<span class="up">▲ Trade surplus $7.4bn</span>')}
    ${kpi('Unemployment', '4.1%', 'Labour Force Survey, Oct 2025', '<span class="up">▼ From 7.9% in 2020</span>')}
  </div>
  <section class="card"><h2>Main chart — pick a series</h2>
    <div class="controls" role="group" aria-label="Choose series">
      <button class="btn" data-series="gdp">GDP ($bn)</button>
      <button class="btn secondary" data-series="unemp">Unemployment (%)</button>
      <button class="btn secondary" data-series="infl">Inflation (%)</button>
    </div>
    <div class="chart-box" id="econ-chart"></div>
    <p class="source-note" id="econ-source">${SRC}, National Accounts 2025.</p>
  </section>
  <div class="grid2" id="econ-charts">
    ${chartCard('GDP by sector, 2025', 'Share of gross value added', null, SRC + ', National Accounts 2025.')}
    <section class="card"><h3 class="chart-title">Trade by partner, 2025</h3><p class="chart-sub">Exports and imports, $ billion</p>
      <div class="table-wrap"><table><thead><tr><th>Partner</th><th class="num">Exports</th><th class="num">Imports</th></tr></thead>
      <tbody>${TRADE_PARTNERS.map((t) => `<tr><td>${t.partner}</td><td class="num">$${t.exports.toFixed(1)}bn</td><td class="num">$${t.imports.toFixed(1)}bn</td></tr>`).join('')}</tbody></table></div>
      <p class="source-note">${SRC}, Trade Statistics 2025. Top export: ${TRADE.topExport}. Top partner: ${TRADE.topPartner}.</p>
    </section>
  </div>`;
  const SERIES = {
    gdp: { values: GDP, format: (v) => '$' + v + 'bn', colour: '#0f2a4a', src: SRC + ', National Accounts 2025.' },
    unemp: { values: UNEMPLOYMENT, format: (v) => v.toFixed(1) + '%', colour: '#b3402e', src: SRC + ', Labour Force Survey 2025.' },
    infl: { values: INFLATION, format: (v) => v.toFixed(1) + '%', colour: '#c98a1b', src: SRC + ', CPI Release, Oct 2025.' },
  };
  return { html, mount(root) {
    const box = root.querySelector('#econ-chart');
    const draw = (key) => {
      const s = SERIES[key];
      box.replaceChildren(lineChart({ years: YEARS, values: s.values, label: key, format: s.format, colour: s.colour }));
      root.querySelector('#econ-source').textContent = s.src;
      root.querySelectorAll('[data-series]').forEach((b) => {
        const on = b.dataset.series === key;
        b.classList.toggle('secondary', !on);
      });
    };
    root.querySelectorAll('[data-series]').forEach((b) => b.addEventListener('click', () => draw(b.dataset.series)));
    draw('gdp');
    mountCharts(root, [donutChart({ items: SECTORS, centre: '100%' })]);
    const legend = document.createElement('div');
    legend.className = 'legend';
    legend.innerHTML = SECTORS.map((s) => `<span><i style="background:${s.colour}"></i>${s.label} ${s.pct}%</span>`).join('');
    root.querySelector('#econ-charts .card .chart-box').after(legend);
  } };
}

// ---- Health ----------------------------------------------------------------
export function viewHealth() {
  const h = HEALTH;
  const html = `
  <h1>Health in Meridia</h1>
  <p class="lede">Life expectancy is 78.9 years — 81.5 for women and 76.4 for men — the highest ever recorded. Health spending is 8.4% of GDP, and 96.8% of children are fully immunised by age two.</p>
  <div class="kpis">
    ${kpi('Life expectancy', '78.9 years', 'Vital Statistics 2025', '<span class="up">▲ 76.8 in 2015</span>')}
    ${kpi('Infant mortality', '4.2 per 1,000', 'Live births, 2025', '<span class="up">▼ 6.8 per 1,000 in 2015</span>')}
    ${kpi('Doctors', '3.6 per 1,000', 'Health Statistics 2025 · 4.8 hospital beds per 1,000')}
  </div>
  <div class="grid2" id="health-charts">
    ${chartCard('Life expectancy, 2015–2025', 'Years at birth', null, SRC + ', Vital Statistics 2025.')}
    ${chartCard('Causes of death, 2025', 'Share of all deaths', null, SRC + ', Vital Statistics 2025.')}
  </div>
  <section class="card"><h2>Health in one table</h2>
    <div class="table-wrap"><table><thead><tr><th>Indicator</th><th class="num">2025</th><th class="num">2015</th><th>Source</th></tr></thead><tbody>
      <tr><td>Life expectancy, women</td><td class="num">81.5 years</td><td class="num">79.4</td><td>Vital Statistics</td></tr>
      <tr><td>Life expectancy, men</td><td class="num">76.4 years</td><td class="num">74.2</td><td>Vital Statistics</td></tr>
      <tr><td>Infant mortality</td><td class="num">4.2 / 1,000</td><td class="num">6.8</td><td>Vital Statistics</td></tr>
      <tr><td>Health spending</td><td class="num">8.4% of GDP</td><td class="num">7.1%</td><td>Health Accounts</td></tr>
      <tr><td>Childhood immunisation</td><td class="num">${h.vaccination}%</td><td class="num">93.1%</td><td>Health Statistics</td></tr>
      <tr><td>Adult smoking</td><td class="num">${h.smoking}%</td><td class="num">24.9%</td><td>Health Survey</td></tr>
      <tr><td>Adult obesity</td><td class="num">${h.obesity}%</td><td class="num">19.8%</td><td>Health Survey</td></tr>
    </tbody></table></div>
    ${sourceLine(SRC + ', Health Statistics 2025 and Vital Statistics 2025.')}
  </section>`;
  return { html, mount(root) {
    mountCharts(root, [
      lineChart({ years: YEARS, values: LIFE_EXPECTANCY, label: 'Life expectancy 2015–2025', format: (v) => v.toFixed(1) + ' yrs', colour: '#b3402e' }),
      barChart({ items: CAUSES_OF_DEATH.map((c) => ({ label: c.label, value: c.pct, colour: '#0e7c6b' })), format: (v) => v.toFixed(1) + '%' }),
    ]);
  } };
}

// ---- Education -------------------------------------------------------------
export function viewEducation() {
  const e = EDUCATION;
  const html = `
  <h1>Education in Meridia</h1>
  <p class="lede">98.2% of adults can read and write. 99.1% of primary-age children are in school, 94.6% at secondary level and 58.3% go on to tertiary education. Meridia spends 5.1% of GDP on education.</p>
  <div class="kpis">
    ${kpi('Adult literacy', '98.2%', 'Education Statistics 2025')}
    ${kpi('Tertiary enrolment', '58.3%', 'Ages 19–24, 2025', '<span class="up">▲ 41.2% in 2015</span>')}
    ${kpi('Graduates (2025)', '148,200', 'Universities and colleges', '<span class="up">▲ +6,400 on 2024</span>')}
  </div>
  <div class="grid2" id="edu-charts">
    ${chartCard('Enrolment by level, 2025', 'Net enrolment rate, %', null, SRC + ', Education Statistics 2025.')}
    ${chartCard('Pupils by level, 2025', 'Thousands of pupils in each level', null, SRC + ', Education Statistics 2025.')}
  </div>
  <section class="card"><h2>Pupils by level, 2025</h2>
      <div class="table-wrap"><table><thead><tr><th>Level</th><th class="num">Pupils</th><th class="num">Enrolment</th></tr></thead>
      <tbody>${ENROLMENT_BY_LEVEL.map((r) => `<tr><td>${r.level}</td><td class="num">${fmt(r.pupils)}</td><td class="num">${r.enrol}%</td></tr>`).join('')}</tbody></table></div>
      <p class="source-note">${SRC}, Education Statistics 2025. ${fmt(e.schools)} schools; ${e.pupilsPerTeacher} pupils per teacher.</p>
  </section>`;
  return { html, mount(root) {
    mountCharts(root, [
      barChart({ items: ENROLMENT_BY_LEVEL.map((r) => ({ label: r.level.split(' (')[0], value: r.enrol, colour: '#0f2a4a' })), format: (v) => v.toFixed(1) + '%' }),
      barChart({ items: ENROLMENT_BY_LEVEL.map((r) => ({ label: r.level.split(' (')[0], value: r.pupils, colour: '#0e7c6b' })), format: (v) => fmt(v) }),
    ]);
  } };
}

// ---- Regions ---------------------------------------------------------------
export function viewRegions() {
  const html = `
  <h1>Regions of Meridia</h1>
  <p class="lede">Twelve regions, one country. Aldergate Capital has the highest GDP per person ($21,400) and the longest life expectancy (80.1 years); Highland has the highest unemployment (6.1%). Compare any two regions below.</p>
  <section class="card" id="regions-chart"><h3 class="chart-title">Population by region, 2025</h3><p class="chart-sub">Thousands of people — Southport is the largest region, Ironhills the smallest</p><div class="chart-box"></div><p class="source-note">${SRC}, Regional Population Estimates 2025.</p></section>
  <div class="region-grid">
    ${REGIONS.map((r) => `<article class="region-card"><h3>${r.name}</h3><div class="big">${fmt(r.pop * 1000)}</div><div>people · ${((r.pop / 48214) * 100).toFixed(1)}% of Meridia</div>
      <dl><dt>Density</dt><dd>${fmt(r.density)} / km²</dd><dt>GDP per person</dt><dd>${fmtMoney(r.gdpPc)}</dd><dt>Unemployment</dt><dd>${r.unemp}%</dd><dt>Life expectancy</dt><dd>${r.lifeExp} years</dd></dl></article>`).join('')}
  </div>
  <section class="card"><h2>Compare two regions</h2>
    <div class="controls">
      <label>Region A <select id="cmp-a">${REGIONS.map((r, i) => `<option value="${i}"${i === 0 ? ' selected' : ''}>${r.name}</option>`).join('')}</select></label>
      <label>Region B <select id="cmp-b">${REGIONS.map((r, i) => `<option value="${i}"${i === 1 ? ' selected' : ''}>${r.name}</option>`).join('')}</select></label>
      <button class="btn" id="cmp-go">Compare</button>
    </div>
    <div id="cmp-out" aria-live="polite"></div>
    ${sourceLine(SRC + ', Regional Population Estimates 2025, Regional Accounts 2025 and Vital Statistics 2025.')}
  </section>`;
  const renderCompare = (root) => {
    const a = REGIONS[+root.querySelector('#cmp-a').value];
    const b = REGIONS[+root.querySelector('#cmp-b').value];
    const row = (label, va, vb, fmtFn, max) => `<div><strong>${label}</strong><br>${a.name}: ${fmtFn(va)} · ${b.name}: ${fmtFn(vb)}
      <div class="vs-bar"><i style="width:${Math.round((va / max) * 100)}%"></i></div>
      <div class="vs-bar"><i class="b" style="width:${Math.round((vb / max) * 100)}%"></i></div></div>`;
    root.querySelector('#cmp-out').innerHTML = `<div class="compare-result">
      <div><h3>${a.name}</h3>${row('Population', a.pop, b.pop, (v) => fmt(v * 1000), Math.max(a.pop, b.pop))}${row('GDP per person', a.gdpPc, b.gdpPc, fmtMoney, Math.max(a.gdpPc, b.gdpPc))}${row('Life expectancy', a.lifeExp, b.lifeExp, (v) => v + ' years', 82)}</div>
      <div><h3>${b.name}</h3><p>${a.name === b.name ? 'You picked the same region twice — pick two different regions to compare.' : `${a.name} has ${a.pop > b.pop ? 'more people' : 'fewer people'} and ${a.gdpPc > b.gdpPc ? 'higher' : 'lower'} GDP per person than ${b.name}.`}</p>
      <p><strong>Unemployment:</strong> ${a.name} ${a.unemp}% vs ${b.name} ${b.unemp}%.</p>
      <p><strong>Density:</strong> ${a.name} ${fmt(a.density)}/km² vs ${b.name} ${fmt(b.density)}/km².</p></div></div>`;
  };
  return { html, mount(root) {
    root.querySelector('#regions-chart .chart-box').appendChild(
      barChart({ items: [...REGIONS].sort((a, b) => b.pop - a.pop).map((r) => ({ label: r.name, value: r.pop, colour: '#0f2a4a' })), format: (v) => fmt(v) + 'k', height: 380 }),
    );
    root.querySelector('#cmp-go').addEventListener('click', () => renderCompare(root));
    renderCompare(root);
  } };
}

// ---- Datasets --------------------------------------------------------------
export function viewDatasets() {
  const topics = [...new Set(DATASETS.map((d) => d.topic))];
  const html = `
  <h1>Datasets — all 24</h1>
  <p class="lede">Every dataset behind this site, free to download as CSV. Search by name or ID, filter by topic, or sort by year. ${DATASETS.length} datasets · ${fmt(DATASETS.reduce((s, d) => s + d.rows, 0))} rows in total.</p>
  <div class="controls">
    <label>Search <input type="search" id="ds-search" placeholder="e.g. trade, POP-01, literacy…"></label>
    <label>Topic <select id="ds-topic"><option value="">All topics</option>${topics.map((t) => `<option>${t}</option>`).join('')}</select></label>
    <button class="btn secondary" id="ds-sort">Sort: newest first</button>
  </div>
  <div class="chip-row" id="ds-chips">${topics.map((t) => `<button class="chip" data-topic="${t}">${t}</button>`).join('')}</div>
  <section class="card"><h2>Datasets by topic</h2>
    <div class="chart-box" id="ds-chart"></div>
    <p class="source-note">${SRC}, Meridia Open Data Catalogue, November 2025.</p>
  </section>
  <section class="card"><div class="table-wrap"><table id="ds-table">
    <thead><tr><th>ID</th><th>Dataset</th><th>Topic</th><th class="num">Year</th><th class="num">Rows</th><th></th></tr></thead>
    <tbody id="ds-body"></tbody>
  </table></div>
  <p class="source-note" id="ds-count"></p>
  <p><button class="btn" id="ds-all">⬇ Download full catalogue (CSV)</button></p></section>
  ${sourceLine(SRC + ', Meridia Open Data Catalogue, November 2025. All datasets are free to use with attribution.')}`;
  let sortNewest = true;
  const render = (root) => {
    const q = (root.querySelector('#ds-search').value || '').toLowerCase();
    const topic = root.querySelector('#ds-topic').value;
    let list = DATASETS.filter((d) => (!topic || d.topic === topic) && (!q || (d.name + d.id + d.topic).toLowerCase().includes(q)));
    list = [...list].sort((a, b) => (sortNewest ? b.year - a.year || a.id.localeCompare(b.id) : a.id.localeCompare(b.id)));
    root.querySelector('#ds-body').innerHTML = list.map((d) => `<tr><td>${d.id}</td><td>${esc(d.name)}</td><td>${d.topic}</td><td class="num">${d.year}</td><td class="num">${fmt(d.rows)}</td><td><button class="btn secondary" data-dl="${d.id}">CSV ↓</button></td></tr>`).join('')
      || `<tr><td colspan="6">No datasets match — try a different search or topic.</td></tr>`;
    root.querySelector('#ds-count').textContent = `Showing ${list.length} of 24 datasets.`;
    root.querySelectorAll('[data-dl]').forEach((btn) => btn.addEventListener('click', () => {
      const d = DATASETS.find((x) => x.id === btn.dataset.dl);
      downloadCsv(`meridia-${d.id.toLowerCase()}.csv`, ['Dataset', 'Topic', 'Year', 'Rows'], [[d.name, d.topic, d.year, d.rows]]);
      toast(`Downloaded meridia-${d.id.toLowerCase()}.csv`);
    }));
  };
  return { html, mount(root) {
    const topicCounts = topics.map((t) => ({ label: t, value: DATASETS.filter((d) => d.topic === t).length, colour: '#0e7c6b' }));
    root.querySelector('#ds-chart').appendChild(barChart({ items: topicCounts, format: (v) => v + ' datasets', height: 240 }));
    render(root);
    root.querySelector('#ds-search').addEventListener('input', () => render(root));
    root.querySelector('#ds-topic').addEventListener('change', (e) => {
      root.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.dataset.topic === e.target.value));
      render(root);
    });
    root.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
      const sel = root.querySelector('#ds-topic');
      sel.value = sel.value === c.dataset.topic ? '' : c.dataset.topic;
      sel.dispatchEvent(new Event('change'));
    }));
    root.querySelector('#ds-sort').addEventListener('click', (e) => {
      sortNewest = !sortNewest;
      e.target.textContent = sortNewest ? 'Sort: newest first' : 'Sort: by ID';
      render(root);
    });
    root.querySelector('#ds-all').addEventListener('click', () => {
      downloadCsv('meridia-dataset-catalogue.csv', ['ID', 'Dataset', 'Topic', 'Year', 'Rows'],
        DATASETS.map((d) => [d.id, d.name, d.topic, d.year, d.rows]));
      toast('Downloaded meridia-dataset-catalogue.csv');
    });
  } };
}

// ---- About & Methods -------------------------------------------------------
export function viewAbout() {
  return { html: `
  <h1>About &amp; Methods</h1>
  <p class="lede">The Meridia National Statistics Office publishes the country's official statistics: population, economy, health, education, regions and the open datasets behind them.</p>
  <section class="card"><h2>How the figures are made</h2>
    <ul>
      <li><strong>Population</strong> — Census 2025, updated yearly from births, deaths and migration registers.</li>
      <li><strong>Economy</strong> — National Accounts 2025, following the System of National Accounts; GDP is in current prices unless marked "real".</li>
      <li><strong>Labour</strong> — Labour Force Survey, a quarterly survey of 24,000 households, October 2025 wave.</li>
      <li><strong>Health</strong> — Vital Statistics 2025 from death registrations; Health Statistics 2025 from hospitals and clinics.</li>
      <li><strong>Education</strong> — Education Statistics 2025 from school and university administrative records.</li>
    </ul>
  </section>
  <section class="card"><h2>Revisions &amp; quality</h2>
    <p>Figures are revised when better data arrive; the latest release always replaces earlier ones. Every number on this site comes from a release dated 2025 and is checked so regional figures sum to the national total — for example, the 12 regional populations add to exactly 48,214,000.</p>
    <p>Contact: statistics office, 1 Census Square, Aldergate. Data requests are answered within 10 working days.</p>
  </section>
  <section class="card"><h2>What this site is</h2>
    <p>Meridia is a fictional country created for this site, with a complete, internally consistent dataset. No real country's statistics office brand, text or images are copied. The site is 8 pages, 12 charts and 24 datasets, built as static files that run offline in any browser.</p>
    <p><a href="#/">Back to the overview →</a></p>
  </section>
  ${sourceLine('Meridia National Statistics Office — methods note, November 2025.')}`, mount() {} };
}

export const ROUTES = {
  home: viewHome, population: viewPopulation, economy: viewEconomy, health: viewHealth,
  education: viewEducation, regions: viewRegions, datasets: viewDatasets, about: viewAbout,
};
