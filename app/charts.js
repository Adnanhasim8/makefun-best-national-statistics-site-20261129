// Meridia National Statistics — chart builders (charts.js).
// One job: turn series from data.js into inline SVG charts. No libraries, no
// network: every chart is drawn from numbers already in the page's files.
const NS = 'http://www.w3.org/2000/svg';
const NAVY = '#0f2a4a', TEAL = '#0e7c6b', GOLD = '#c98a1b', GRID = '#d7e0e8';

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}
function text(x, y, s, attrs = {}) {
  const t = svgEl('text', { x, y, 'font-size': 11, fill: '#5a6b7c', ...attrs });
  t.textContent = s;
  return t;
}
function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  return Math.ceil(v / p) * p;
}

// Line chart: years on the x axis, values on the y axis.
export function lineChart({ years, values, label, format, colour = TEAL, height = 240 }) {
  const W = 640, H = height, L = 56, R = 14, T = 14, B = 30;
  const max = niceMax(Math.max(...values) * 1.08);
  const min = Math.min(0, Math.min(...values) * 0.9);
  const x = (i) => L + (i * (W - L - R)) / (years.length - 1);
  const y = (v) => T + ((max - v) * (H - T - B)) / (max - min);
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': label });
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    svg.appendChild(svgEl('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: GRID }));
    svg.appendChild(text(6, y(v) + 4, format(v)));
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('polyline', { points: pts, fill: 'none', stroke: colour, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }));
  values.forEach((v, i) => {
    svg.appendChild(svgEl('circle', { cx: x(i), cy: y(v), r: 3.5, fill: colour }));
    if (i % 2 === 0 || i === values.length - 1) svg.appendChild(text(x(i), H - 8, String(years[i]), { 'text-anchor': 'middle' }));
  });
  const last = values[values.length - 1];
  svg.appendChild(text(x(values.length - 1) - 4, y(last) - 10, format(last), { 'text-anchor': 'end', fill: NAVY, 'font-weight': 700, 'font-size': 13 }));
  return svg;
}

// Horizontal bar chart for labelled values.
export function barChart({ items, format, colour = TEAL, height = 260 }) {
  const W = 640, rowH = Math.max(30, (height - 20) / items.length);
  const H = Math.ceil(items.length * rowH + 20);
  const max = Math.max(...items.map((d) => d.value));
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Bar chart' });
  items.forEach((d, i) => {
    const y = 14 + i * rowH;
    svg.appendChild(text(4, y + 15, d.label, { fill: NAVY, 'font-size': 12 }));
    const bw = ((W - 200) * d.value) / max;
    svg.appendChild(svgEl('rect', { x: 150, y: y + 4, width: Math.max(2, bw), height: 18, rx: 4, fill: d.colour || colour }));
    const valText = format(d.value);
    const labelX = 158 + Math.max(2, bw);
    // Keep the value label inside the chart: if it would run past the right
    // edge, draw it inside the end of the bar in white instead.
    if (labelX + valText.length * 7.5 > W - 4) {
      svg.appendChild(text(150 + Math.max(2, bw) - 8, y + 18, valText, { 'text-anchor': 'end', fill: '#fff', 'font-weight': 700, 'font-size': 12 }));
    } else {
      svg.appendChild(text(labelX, y + 18, valText, { fill: NAVY, 'font-weight': 700, 'font-size': 12 }));
    }
  });
  return svg;
}

// Donut chart with a centre total.
export function donutChart({ items, centre }) {
  const W = 320, H = 320, cx = 160, cy = 160, r = 110, inner = 68;
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Donut chart' });
  const total = items.reduce((s, d) => s + d.pct, 0);
  let a0 = -Math.PI / 2;
  items.forEach((d) => {
    const a1 = a0 + (d.pct / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const p = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
    const [x0, y0] = p(a0, r), [x1, y1] = p(a1, r);
    const [xi1, yi1] = p(a1, inner), [xi0, yi0] = p(a0, inner);
    const path = svgEl('path', {
      d: `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z`,
      fill: d.colour,
    });
    svg.appendChild(path);
    const mid = (a0 + a1) / 2, [lx, ly] = p(mid, (r + inner) / 2);
    const lab = text(lx, ly + 4, d.pct.toFixed(1) + '%', { 'text-anchor': 'middle', fill: '#fff', 'font-weight': 700, 'font-size': 12 });
    svg.appendChild(lab);
    a0 = a1;
  });
  const c1 = text(cx, cy - 4, centre, { 'text-anchor': 'middle', fill: NAVY, 'font-weight': 800, 'font-size': 20 });
  const c2 = text(cx, cy + 16, 'of GDP', { 'text-anchor': 'middle', 'font-size': 11 });
  svg.appendChild(c1); svg.appendChild(c2);
  return svg;
}
