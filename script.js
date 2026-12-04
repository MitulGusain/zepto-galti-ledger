/* ============================================================
   ZEPTO GALTI LEDGER — demo app logic (vanilla JS)
   All data is simulated. Complaints persist in localStorage only.
   ============================================================ */
/* global Chart, Lenis */
'use strict';

/* ---------------- simulated store data ---------------- */
const STORES = {
  'delhi-ncr-sec18': {
    id: 'delhi-ncr-sec18', name: 'Zepto – Delhi NCR, Sector 18', city: 'Delhi NCR', code: 'DEL',
    orders: 12450, err: 18, reported: 224, resolved: 210, avgH: 4.2, score: 87,
    pakka: true, tier: 'GOLD TIER', errStart: 26,
    series: [26,25.6,25.1,25.4,24.8,24.2,24.5,23.8,23.2,23.5,22.8,22.3,22.6,21.9,21.4,21.7,21.0,20.6,20.9,20.2,19.8,20.1,19.5,19.1,19.3,18.8,18.5,18.6,18.2,18.0],
    breakdown: [['Missing items',78],['Wrong items delivered',52],['Damaged packaging',41],['Freshness concerns',31],['Delayed deliveries',22]],
    issues: [
      { cat: 'Missing items', title: 'Missing milk packet', time: 'Yesterday', status: 'FIXED', action: 'Refund initiated and store picking process reviewed.' },
      { cat: 'Damaged packaging', title: 'Damaged bread packaging', time: '2 days ago', status: 'FIXED', action: 'Packaging inspection process improved.' },
      { cat: 'Wrong items delivered', title: 'Wrong detergent delivered', time: 'Today', status: 'UNDER REVIEW', action: 'Product scanning procedure being reviewed.' },
      { cat: 'Delayed deliveries', title: 'Late-night order delay', time: '3 days ago', status: 'RECEIVED', action: 'Logged for the store supervisor’s evening audit.' }
    ]
  },
  'bengaluru-indiranagar': {
    id: 'bengaluru-indiranagar', name: 'Zepto – Bengaluru, Indiranagar', city: 'Bengaluru', code: 'BLR',
    orders: 9860, err: 14, reported: 138, resolved: 133, avgH: 3.6, score: 93,
    pakka: true, tier: 'PLATINUM TIER', errStart: 20,
    series: [20,19.5,19.1,18.6,18.2,17.8,17.3,17.5,16.9,16.4,16.6,16.1,15.7,15.9,15.4,15.0,15.2,14.8,14.5,14.7,14.3,14.1,14.4,14.2,13.9,14.1,13.8,14.0,14.1,14.0],
    breakdown: [['Missing items',46],['Wrong items delivered',34],['Freshness concerns',24],['Damaged packaging',21],['Delayed deliveries',13]],
    issues: [
      { cat: 'Missing items', title: 'Missing curd pack', time: 'Today', status: 'FIXED', action: 'Refund initiated; shelf-to-bag double check introduced.' },
      { cat: 'Freshness concerns', title: 'Bruised bananas', time: 'Yesterday', status: 'FIXED', action: 'Freshness spot-check added before dispatch.' },
      { cat: 'Delayed deliveries', title: 'Late morning delivery', time: '2 days ago', status: 'FIXED', action: 'Extra rider assigned to the 8–11 AM slot.' },
      { cat: 'Damaged packaging', title: 'Crushed egg tray', time: '4 days ago', status: 'UNDER REVIEW', action: 'Reviewing crate stacking rules for fragile items.' }
    ]
  },
  'mumbai-andheri': {
    id: 'mumbai-andheri', name: 'Zepto – Mumbai, Andheri', city: 'Mumbai', code: 'BOM',
    orders: 15320, err: 21, reported: 322, resolved: 296, avgH: 5.1, score: 79,
    pakka: false, tier: 'IN REVIEW', errStart: 29,
    series: [29,28.4,27.9,28.2,27.4,26.8,27.1,26.3,25.8,26.1,25.4,24.9,25.2,24.5,24.0,24.3,23.7,23.2,23.5,22.9,22.4,22.7,22.1,21.8,22.0,21.5,21.3,21.6,21.2,21.0],
    breakdown: [['Missing items',108],['Wrong items delivered',79],['Damaged packaging',58],['Freshness concerns',47],['Delayed deliveries',30]],
    issues: [
      { cat: 'Wrong items delivered', title: 'Wrong chips flavour', time: 'Today', status: 'UNDER REVIEW', action: 'Picker-versus-shelf audit running this week.' },
      { cat: 'Missing items', title: 'Missing toothbrush', time: 'Yesterday', status: 'FIXED', action: 'Refund initiated; final bag re-check step added.' },
      { cat: 'Damaged packaging', title: 'Dented juice carton', time: '2 days ago', status: 'FIXED', action: 'Fragile items now get padded sleeves.' },
      { cat: 'Freshness concerns', title: 'Wilted spinach', time: '3 days ago', status: 'RECEIVED', action: 'Logged for the quality team’s morning check.' }
    ]
  }
};

const CAT_ICONS = {
  'Missing items': '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8v8a2 2 0 0 1-1 1.73l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.73l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  'Wrong items delivered': '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
  'Damaged packaging': '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8v8a2 2 0 0 1-1 1.73l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.73l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/><path d="m16.5 13.5 5 5"/><path d="m21.5 13.5-5 5"/></svg>',
  'Freshness concerns': '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
  'Delayed deliveries': '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>'
};

const LS_KEY = 'zgl_galti_reports_v1';
const PAKKA_THRESHOLD = 85;

const state = { storeId: 'delhi-ncr-sec18', filter: 'all', reports: [] };
let barChart = null, lineChart = null, chartsBuilt = false;

/* ---------------- helpers ---------------- */
const $ = (id) => document.getElementById(id);
const fmtInt = (n) => n.toLocaleString('en-IN');
const rateOf = (s) => (s.resolved / s.reported) * 100;
const rateStr = (s) => (rateOf(s)).toFixed(2).replace(/\.?0+$/, '');
const deltaPct = (s) => Math.round(((s.errStart - s.series[s.series.length - 1]) / s.errStart) * 100);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadReports() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); } catch (e) { return []; }
}
function saveReports() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state.reports)); } catch (e) { /* private mode */ }
}
function reportsFor(storeId) { return state.reports.filter((r) => r.storeId === storeId); }

function toast(msg) {
  const t = $('toast');
  t.innerHTML = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2800);
}

function tween(el, to, { decimals = 0, suffix = '', prefix = '' } = {}) {
  const from = parseFloat(el.dataset.prev || '0');
  el.dataset.prev = to;
  if (reduced) { el.textContent = prefix + to.toFixed(decimals) + suffix; return; }
  const t0 = performance.now(), D = 700;
  const ease = (x) => 1 - Math.pow(1 - x, 3);
  (function step(now) {
    const p = Math.min((now - t0) / D, 1);
    const v = from + (to - from) * ease(p);
    el.textContent = prefix + (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('en-IN')) + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

/* ---------------- render: hero mini card ---------------- */
function renderHero() {
  const s = STORES[state.storeId];
  $('heroStoreName').textContent = s.name;
  tween($('heroErr'), s.err);
  tween($('heroResolved'), s.resolved);
  $('heroTrendVal').textContent = '−' + deltaPct(s) + '%';

  const chip = $('heroPakkaChip');
  chip.textContent = s.pakka ? 'PAKKA STORE' : 'IN REVIEW';
  chip.classList.toggle('is-review', !s.pakka);

  const pts = s.series.filter((_, i) => i % 3 === 0 || i === s.series.length - 1);
  const min = Math.min(...pts), max = Math.max(...pts);
  const X = 260, Y0 = 8, Y1 = 56;
  const coords = pts.map((v, i) => [ (i / (pts.length - 1)) * X, Y0 + (1 - (v - min) / ((max - min) || 1)) * (Y1 - Y0) ]);
  const line = $('heroSparkLine');
  line.setAttribute('points', coords.map((c) => c.map((n) => n.toFixed(1)).join(',')).join(' '));
  $('heroSparkArea').setAttribute('d', 'M' + coords.map((c) => c.map((n) => n.toFixed(1)).join(',')).join(' L') + ` L${X},${Y1 + 8} L0,${Y1 + 8} Z`);
  const dot = $('heroSparkDot');
  dot.setAttribute('cx', X); dot.setAttribute('cy', coords[coords.length - 1][1].toFixed(1));
  line.style.animation = 'none'; void line.getBoundingClientRect(); line.style.animation = '';
}

/* ---------------- render: store cards ---------------- */
function renderStoreCards() {
  document.querySelectorAll('.store-card').forEach((card) => {
    const s = STORES[card.dataset.store];
    card.querySelector('[data-store-meta]').textContent =
      `${fmtInt(s.orders)} orders · ${s.err} errors / 1,000`;
    const chip = card.querySelector('[data-store-chip]');
    chip.textContent = s.pakka ? 'PAKKA STORE · ' + s.tier.replace(' TIER', '') : 'IN REVIEW — SCORE ' + s.score;
    chip.className = 'store-chip ' + (s.pakka ? 'pakka' : 'review');
    card.setAttribute('aria-checked', String(card.dataset.store === state.storeId));
  });
}

/* ---------------- render: dashboard stats ---------------- */
function renderStats() {
  const s = STORES[state.storeId];
  const extra = reportsFor(s.id).length;
  tween($('statOrders'), s.orders);
  tween($('statErrors'), s.err);
  tween($('statReported'), s.reported + extra);
  tween($('statResolved'), s.resolved);
  tween($('statTime'), s.avgH, { decimals: 1, suffix: ' hrs' });
  tween($('statScore'), s.score, { suffix: '/100' });
  $('subErrors').textContent = `down ${deltaPct(s)}% in 30 days`;
  $('subReported').innerHTML = extra > 0
    ? `100% customer-logged · <b>+${extra} from your reports</b>`
    : '100% customer-logged';
  $('subResolved').textContent = `${fmtInt(s.resolved)} of ${fmtInt(s.reported + extra)} reported · ${rateStr(s)}% resolved`;
  $('scoreFill').style.width = s.score + '%';
  $('dashStoreName').textContent = s.name;
  $('reportStoreChip').textContent = s.name;
  $('mistakeTotal').textContent = `${fmtInt(s.reported + extra)} GALTIS REPORTED`;
}

/* ---------------- charts ---------------- */
function chartDefaults() {
  if (!window.Chart) return false;
  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.color = '#5F5B6B';
  return true;
}

function buildCharts() {
  if (!chartDefaults()) return;
  const s = STORES[state.storeId];
  const extra = reportsFor(s.id).length;

  if (barChart) barChart.destroy();
  if (lineChart) lineChart.destroy();

  const counts = s.breakdown.map((b) => b[1]);
  const maxIdx = counts.indexOf(Math.max(...counts));

  barChart = new Chart($('category-breakdown-chart'), {
    type: 'bar',
    data: {
      labels: s.breakdown.map((b) => b[0]),
      datasets: [{
        data: counts,
        backgroundColor: counts.map((_, i) => (i === maxIdx ? '#FFC72C' : '#8216D6')),
        hoverBackgroundColor: '#6813A8',
        borderRadius: 9, borderSkipped: false,
        maxBarThickness: 30, categoryPercentage: 0.72
      }]
    },
    options: {
      indexAxis: 'y', responsive: true, maintainAspectRatio: false,
      animation: reduced ? false : { duration: 900, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#18092B', padding: 12, cornerRadius: 10, displayColors: false,
          titleFont: { weight: 700 }, bodyFont: { weight: 600 },
          callbacks: {
            label: (ctx) => {
              const pct = Math.round((ctx.parsed.x / (s.reported + extra)) * 100);
              return `${ctx.parsed.x} galtis · ${pct}% of reported`;
            }
          }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(24,9,43,.06)' }, border: { display: false }, ticks: { precision: 0 } },
        y: { grid: { display: false }, border: { display: false }, ticks: { color: '#120B20', font: { weight: 600, size: 12.5 } } }
      }
    }
  });

  const labels = Array.from({ length: 30 }, (_, i) => 'D' + (i + 1));
  lineChart = new Chart($('journey-trend-chart'), {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data: s.series,
        borderColor: '#A26BFF', borderWidth: 3, tension: 0.35, fill: true,
        backgroundColor: (ctx) => {
          const { chartArea } = ctx.chart;
          if (!chartArea) return 'rgba(130,22,214,.12)';
          const g = ctx.chart.ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          g.addColorStop(0, 'rgba(162,107,255,.34)');
          g.addColorStop(1, 'rgba(162,107,255,0)');
          return g;
        },
        pointRadius: 0, pointHoverRadius: 5.5,
        pointHoverBackgroundColor: '#FFC72C', pointHoverBorderColor: '#18092B', pointHoverBorderWidth: 2
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: reduced ? false : { duration: 1100, easing: 'easeOutQuart' },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        annotation: { annotations: { dayLine: { type: 'line', xMin: 29, xMax: 29, borderColor: '#FFC72C', borderWidth: 1.5, borderDash: [5, 5] } } },
        tooltip: {
          backgroundColor: '#FFC72C', titleColor: '#18092B', bodyColor: '#18092B',
          padding: 12, cornerRadius: 10, displayColors: false,
          titleFont: { weight: 700 }, bodyFont: { weight: 600 },
          callbacks: {
            title: (items) => 'Day ' + (items[0].dataIndex + 1) + ' of 30',
            label: (ctx) => ctx.parsed.y + ' errors / 1,000 orders'
          }
        }
      },
      scales: {
        x: {
          grid: { display: false }, border: { display: false },
          ticks: { color: 'rgba(255,255,255,.5)', maxTicksLimit: 6, font: { family: "'JetBrains Mono', monospace", size: 10.5 } }
        },
        y: {
          grid: { color: 'rgba(255,255,255,.07)' }, border: { display: false },
          ticks: { color: 'rgba(255,255,255,.6)', precision: 0 }
        }
      }
    }
  });

  $('journeyDelta').textContent = `−${deltaPct(s)}% IN 30 DAYS`;
  const slider = $('journeyScrubSlider');
  if (slider) { slider.value = 29; updateScrub(29); }
  chartsBuilt = true;
}

function updateScrub(day) {
  const s = STORES[state.storeId];
  const d = Math.max(0, Math.min(29, day | 0));
  const val = s.series[d];
  $('scrubDayLabel').textContent = 'Day ' + (d + 1);
  $('scrubErrVal').textContent = val.toFixed(1) + ' / 1,000';
  $('scrubBarFill').style.width = ((d + 1) / 30 * 100) + '%';
  if (lineChart) {
    const an = lineChart.options.plugins.annotation && lineChart.options.plugins.annotation.annotations;
    if (an && an.dayLine) { an.dayLine.xMin = d; an.dayLine.xMax = d; }
    lineChart.setActiveElements([{ datasetIndex: 0, index: d }]);
    if (lineChart.tooltip && lineChart.tooltip.setActiveElements) {
      lineChart.tooltip.setActiveElements([{ datasetIndex: 0, index: d }], { x: 0, y: 0 });
    }
    lineChart.update('none');
  }
}

function ensureCharts() { if (!chartsBuilt) buildCharts(); }

/* ---------------- render: incidents ---------------- */
function renderIncidents() {
  const s = STORES[state.storeId];
  const mine = reportsFor(s.id).slice().reverse().map((r) => ({
    cat: r.category, title: r.ref, time: ago(r.ts), status: 'RECEIVED',
    action: r.orderId ? `“${r.description}” — Order ${r.orderId} · wanted ${r.resolution.toLowerCase()}.`
                      : `“${r.description}” · wanted ${r.resolution.toLowerCase()}.`
  }));
  const all = mine.concat(s.issues);
  const list = $('incidentList');
  const shown = state.filter === 'all' ? all : all.filter((i) => i.status === state.filter);

  if (!shown.length) {
    list.innerHTML = '<li class="inc-empty" data-testid="incident-empty">No incidents with this status at this store right now — a good sign.</li>';
    return;
  }
  list.innerHTML = shown.map((i) => {
    const badge = i.status === 'FIXED' ? 'badge-fixed' : i.status === 'UNDER REVIEW' ? 'badge-review' : 'badge-received';
    const label = i.status === 'UNDER REVIEW' ? 'UNDER REVIEW' : i.status;
    return `<li class="incident" data-status="${i.status}">
      <span class="inc-ic">${CAT_ICONS[i.cat] || CAT_ICONS['Missing items']}</span>
      <div class="inc-body">
        <div class="inc-top"><span class="inc-title">${esc(i.title)}</span><span class="badge ${badge}">${label}</span></div>
        <div class="inc-meta mono">${esc(i.cat.toUpperCase())} · ${esc(i.time.toUpperCase())}</div>
        <p class="inc-action"><b>Action:</b> ${esc(i.action)}</p>
      </div>
    </li>`;
  }).join('');
}

function ago(ts) {
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return 'Just now';
  if (m < 60) return m + ' mins ago';
  const h = Math.floor(m / 60);
  if (h < 24) return h + (h === 1 ? ' hour ago' : ' hours ago');
  return Math.floor(h / 24) + ' days ago';
}

/* ---------------- render: session ledger ---------------- */
function renderSession() {
  $('sessionCount').textContent = state.reports.length;
  $('sessionPlural').textContent = state.reports.length === 1 ? '' : 's';
  const list = $('sessionList');
  $('sessionEmpty').hidden = state.reports.length > 0;
  list.hidden = state.reports.length === 0;
  list.innerHTML = state.reports.slice(0, 6).map((r) =>
    `<li class="session-row" data-testid="session-row">
      <span class="sr-left"><span class="sr-ref">${esc(r.ref)}</span><span class="sr-cat">${esc(r.category)}</span></span>
      <span class="sr-time">${esc(ago(r.ts))}</span>
    </li>`).join('');
}

/* ---------------- render: pakka ---------------- */
function renderPakka() {
  const s = STORES[state.storeId];
  const C = 2 * Math.PI * 52;
  $('pakkaRing').style.strokeDashoffset = (C * (1 - s.score / 100)).toFixed(1);
  tween($('pakkaScore'), s.score, { suffix: '' });
  $('pakkaScore').innerHTML = s.score + '<span class="tile-unit">/100</span>';
  tween($('pakkaRate'), rateOf(s), { decimals: 2, suffix: '%' });
  $('pakkaRateSub').textContent = `${fmtInt(s.resolved)} of ${fmtInt(s.reported + reportsFor(s.id).length)} galtis closed`;
  $('pakkaDelta').textContent = '−' + deltaPct(s) + '%';
  $('pakkaTier').textContent = s.pakka ? s.tier : 'IN REVIEW — SILVER TIER';
  $('pakkaStatus').textContent = s.pakka
    ? 'Certified for consistent, visible improvement.'
    : `Not certified yet — the badge needs a score of ${PAKKA_THRESHOLD}+. Currently ${s.score}. Keep watching.`;
  $('pakkaStore').textContent = s.name.toUpperCase();
}

function renderAll() {
  renderHero();
  renderStoreCards();
  renderStats();
  renderIncidents();
  renderSession();
  renderPakka();
  if (chartsBuilt) buildCharts();
}

/* ---------------- report form ---------------- */
function genRef(store) {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let ref;
  do {
    ref = 'ZGL-' + store.code + '-' + Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  } while (state.reports.some((r) => r.ref === ref));
  return ref;
}

function bindForm() {
  const form = $('galtiReportForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = $('formCategory'), desc = $('formDesc');
    const res = form.querySelector('input[name="resolution"]:checked');
    let ok = true;

    const flag = (input, errEl, bad) => {
      $(errEl).hidden = !bad;
      if (input) input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) ok = false;
    };
    flag(cat, 'errCategory', !cat.value);
    flag(desc, 'errDesc', desc.value.trim().length < 20);
    flag(null, 'errRes', !res);

    if (!ok) {
      toast('Almost there — check the highlighted fields.');
      return;
    }

    const s = STORES[state.storeId];
    const report = {
      ref: genRef(s), storeId: s.id, category: cat.value,
      orderId: $('formOrder').value.trim(), description: desc.value.trim(),
      resolution: res.value, ts: Date.now()
    };
    state.reports.unshift(report);
    saveReports();

    $('confRef').textContent = report.ref;
    $('confStore').textContent = 'Logged against ' + s.name;
    $('confCategory').textContent = report.category;
    $('confResolution').textContent = report.resolution + ' requested';
    form.hidden = true;
    const conf = $('confirmation');
    conf.hidden = false;
    const svgs = conf.querySelectorAll('.conf-ring, .conf-tick');
    svgs.forEach((el) => { el.style.animation = 'none'; void el.getBoundingClientRect(); el.style.animation = ''; });
    conf.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    renderAll();
    toast('Galti&nbsp;<b>' + report.ref + '</b>&nbsp;recorded in this browser.');
  });

  $('confAgain').addEventListener('click', () => {
    $('confirmation').hidden = true;
    $('galtiReportForm').hidden = false;
    $('galtiReportForm').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  });
}

/* ---------------- reset ---------------- */
function resetDemo() {
  state.reports = [];
  try { localStorage.removeItem(LS_KEY); } catch (e) { /* noop */ }
  const form = $('galtiReportForm');
  form.reset();
  form.hidden = false;
  $('confirmation').hidden = true;
  ['errCategory', 'errDesc', 'errRes'].forEach((id) => { $(id).hidden = true; });
  ['formCategory', 'formDesc', 'formOrder'].forEach((id) => { $(id).setAttribute('aria-invalid', 'false'); });
  state.filter = 'all';
  document.querySelectorAll('.filter').forEach((b) => b.classList.toggle('is-active', b.dataset.filter === 'all'));
  renderAll();
  toast('Demo reset — sample data restored.');
}

/* ---------------- navigation / motion ---------------- */
function bindNav() {
  const burger = $('navBurger'), menu = $('mobileMenu');
  const close = () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (window.lenis) window.lenis.start();
  };
  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (window.lenis) open ? window.lenis.stop() : window.lenis.start();
  });

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      close();
      if (window.lenis && !reduced) window.lenis.scrollTo(target, { offset: -76, duration: 1.2 });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    });
  });

  window.addEventListener('resize', () => { if (window.innerWidth >= 1100) close(); });
}

function initLenis() {
  if (reduced || !window.Lenis) return;
  try {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.lenis = lenis;
    document.documentElement.classList.add('has-lenis');
    (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(performance.now());
  } catch (e) { /* native scroll fallback */ }
}

function initReveals() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduced) {
    els.forEach((el) => el.classList.add('revealed'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    let batch = 0;
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      if (!el.style.getPropertyValue('--rd')) el.style.transitionDelay = Math.min(batch * 80, 400) + 'ms';
      el.classList.add('revealed');
      el.style.setProperty('--rd', el.style.getPropertyValue('--rd') || '0s');
      io.unobserve(el);
      batch++;
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((el) => io.observe(el));
}

function initParallax() {
  if (reduced) return;
  const els = Array.from(document.querySelectorAll('[data-parallax]'));
  if (!els.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      const speed = parseFloat(el.dataset.parallax) || 0.08;
      const offset = (r.top + r.height / 2 - vh / 2) * speed;
      const isHero = el.classList.contains('hero-photo');
      el.style.transform = isHero
        ? `translateY(${(-offset).toFixed(1)}px) rotate(-5deg)`
        : `translateY(${(-offset).toFixed(1)}px)`;
    });
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ---------------- boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  state.reports = loadReports();
  bindNav();
  bindForm();
  document.querySelectorAll('[data-reset]').forEach(() => {});
  ['resetDemo', 'resetDemoMenu', 'resetDemoCard', 'resetDemoFooter'].forEach((id) => {
    const el = $(id);
    if (el) el.addEventListener('click', resetDemo);
  });

  document.querySelectorAll('.store-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (state.storeId === card.dataset.store) return;
      state.storeId = card.dataset.store;
      renderAll();
      toast('Now viewing&nbsp;<b>' + esc(STORES[state.storeId].name) + '</b>');
    });
  });

  document.querySelectorAll('.filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll('.filter').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderIncidents();
    });
  });

  const scrub = $('journeyScrubSlider');
  if (scrub) scrub.addEventListener('input', () => updateScrub(parseInt(scrub.value, 10)));

  renderAll();
  initReveals();
  initLenis();
  initParallax();

  const chartIO = ('IntersectionObserver' in window)
    ? new IntersectionObserver((entries, obs) => {
        if (entries.some((en) => en.isIntersecting)) { buildCharts(); obs.disconnect(); }
      }, { threshold: 0.2 })
    : null;
  if (chartIO) {
    chartIO.observe($('mistakes'));
    chartIO.observe($('journey'));
    setTimeout(ensureCharts, 3000);
  } else {
    buildCharts();
  }
});
