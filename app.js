'use strict';
(() => {
  const { ICONS, ORDER, autoKey, svg: iconSvgRaw, FACES, BADGES } = window.ICONSET;

  /* ============================================================
     Константы
     ============================================================ */
  const LS_KEY = 'progress_tracker_v1';
  const MOOD_NAMES = ['Грустно', 'Устал', 'Норм', 'Хорошо', 'Супер'];
  const DEFAULT_HABITS = [
    'Подъём вовремя', 'Зарядка / спорт', '10 000 шагов', 'Вода 2 л',
    'Код / AI 2 ч', 'Экран < 3 ч', 'Здоровая еда', 'Без сладкого',
    'Уборка', 'Подготовка к завтра', 'Душ', 'Без прокрастинации',
  ];
  const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const WD_FULL = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const WD_MON = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const THEMES = [
    { id: 'latte', name: 'Латте', bg: '#ece2d3', a: '#8a5a3b', b: '#c49a6c' },
    { id: 'sand', name: 'Песок', bg: '#e9e4da', a: '#7a6a4f', b: '#b5a27d' },
    { id: 'fog', name: 'Туман', bg: '#e4e6e5', a: '#5f736f', b: '#9fb0aa' },
    { id: 'clay', name: 'Глина', bg: '#1d1615', a: '#c78f7a', b: '#8c5f50' },
    { id: 'mocha', name: 'Мокка', bg: '#1e1914', a: '#c9a07a', b: '#8f6c4e' },
    { id: 'espresso', name: 'Эспрессо', bg: '#120f0d', a: '#b58a62', b: '#7d5a40' },
    { id: 'moss', name: 'Мох', bg: '#181c16', a: '#a8b58a', b: '#6f8460' },
    { id: 'graphite', name: 'Графит', bg: '#161617', a: '#c2b9a6', b: '#7f786b' },
  ];
  const QUOTES = [
    'Маленький шаг сегодня — большой результат через месяц.',
    'Не нужно быть идеальным. Нужно быть постоянным.',
    'Ты становишься тем, что делаешь каждый день.',
    '1% лучше, чем вчера.',
    'Дисциплина — это забота о будущем себе.',
    'Сделай сегодня то, за что скажешь себе спасибо.',
    'Прогресс — это не скорость, а направление.',
    'Привычки строят жизнь по кирпичику.',
    'Начни там, где стоишь. Используй то, что есть.',
    'Лучшее время начать — прямо сейчас.',
    'Тихая регулярность сильнее громких порывов.',
    'Каждый отмеченный день — голос за того, кем ты хочешь стать.',
  ];

  /* ============================================================
     Утилиты
     ============================================================ */
  const $ = (s, r = document) => r.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
  const fmtNum = (v, d = 1) => (v == null ? '—' : (Number.isInteger(v) ? String(v) : v.toFixed(d)).replace('.', ','));

  const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return keyOf(d); };
  const wdMon = d => (d.getDay() + 6) % 7;
  const fmtLong = k => { const d = parseKey(k); return WD_FULL[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS_GEN[d.getMonth()]; };
  const fmtShort = k => { const d = parseKey(k); return d.getDate() + ' ' + MONTHS_GEN[d.getMonth()].slice(0, 3); };

  const CHECK = '<svg class="mini" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CROSS = '<svg class="mini" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const ROT_ICON = '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.5-5.8L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.5 5.8L4 15.5M4 20v-4.5h4.5"/></svg>';
  const faceSvg = (v, cls) => '<svg class="' + (cls || 'fc') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="22" height="22">' + FACES[v - 1] + '</svg>';
  const badgeSvg = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + BADGES[k] + '</svg>';

  /* ============================================================
     Состояние
     ============================================================ */
  function freshState() {
    return {
      v: 2,
      habits: DEFAULT_HABITS.map(name => ({ id: uid(), name })),
      days: {},
      settings: { dayStart: 4, threshold: 70, sleepGoal: 8, theme: 'latte', anim: 1, splash: 1 },
    };
  }
  function normalize(s) {
    const f = freshState();
    return {
      v: 2,
      habits: Array.isArray(s && s.habits) ? s.habits.filter(h => h && h.id && h.name) : f.habits,
      days: s && s.days && typeof s.days === 'object' ? s.days : {},
      settings: Object.assign(f.settings, (s && s.settings) || {}),
    };
  }
  function load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (e) { /* повреждённые данные — начнём с нуля */ }
    return freshState();
  }
  let state = load();
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); }
    catch (e) { toast('Не удалось сохранить данные'); }
  }
  save();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  function applyTheme() {
    const root = document.documentElement;
    const th = THEMES.find(t => t.id === state.settings.theme) ? state.settings.theme : 'latte';
    root.dataset.theme = th;
    root.dataset.anim = state.settings.anim === 0 ? '0' : '1';
    root.dataset.splash = state.settings.splash === 0 ? '0' : '1';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = getComputedStyle(root).getPropertyValue('--bg').trim() || '#ece2d3';
  }

  function todayKey() {
    const d = new Date();
    d.setHours(d.getHours() - state.settings.dayStart);
    return keyOf(d);
  }

  const ui = {
    tab: 'today',
    dateKey: todayKey(),
    lastToday: todayKey(),
    month: (() => { const d = parseKey(todayKey()); return [d.getFullYear(), d.getMonth()]; })(),
    range: 30,
    rot: null,
    burst: null,
  };

  const iconKey = h => (h.icon && ICONS[h.icon] ? h.icon : autoKey(h.name));
  const iconSvg = (h, cls) => iconSvgRaw(iconKey(h), cls);

  /* ============================================================
     Подсчёты
     ============================================================ */
  const getMark = (k, hid) => (state.days[k] && state.days[k].h && state.days[k].h[hid]) || 0;
  function ensureDay(k) {
    if (!state.days[k]) state.days[k] = { h: {} };
    if (!state.days[k].h) state.days[k].h = {};
    return state.days[k];
  }
  function setMark(k, hid, val) {
    const d = ensureDay(k);
    if (!val) delete d.h[hid]; else d.h[hid] = val;
    save();
  }
  function dayScore(k) {
    const d = state.days[k];
    const hs = state.habits;
    if (!d || !d.h || !hs.length) return null;
    let marked = 0, done = 0;
    for (const h of hs) {
      const m = d.h[h.id];
      if (m) { marked++; if (m === 1) done++; }
    }
    return marked ? done / hs.length : null;
  }
  const isFilled = k => {
    const d = state.days[k];
    return !!d && (dayScore(k) != null || d.mood != null || d.sleep != null || !!d.note);
  };
  const thr = () => state.settings.threshold / 100;
  const isGood = k => { const s = dayScore(k); return s != null && s >= thr(); };

  function currentStreak() {
    let k = todayKey();
    if (!isGood(k)) k = addDays(k, -1);
    let n = 0;
    while (isGood(k)) { n++; k = addDays(k, -1); }
    return n;
  }
  const allKeys = () => Object.keys(state.days).sort();
  function bestStreak() {
    const keys = allKeys();
    if (!keys.length) return 0;
    let best = 0, cur = 0, k = keys[0];
    const end = todayKey();
    for (let i = 0; i < 4000 && k <= end; i++) {
      if (isGood(k)) { cur++; if (cur > best) best = cur; } else cur = 0;
      k = addDays(k, 1);
    }
    return best;
  }
  const goodDaysTotal = () => allKeys().filter(isGood).length;

  function rangeKeys(n) {
    const end = todayKey();
    const out = [];
    for (let i = n - 1; i >= 0; i--) out.push(addDays(end, -i));
    return out;
  }
  function statsFor(keys) {
    const scores = keys.map(dayScore).filter(v => v != null);
    const sleeps = keys.map(k => state.days[k] && state.days[k].sleep).filter(v => v != null);
    const moods = keys.map(k => state.days[k] && state.days[k].mood).filter(v => v != null);
    return { score: avg(scores), good: keys.filter(isGood).length, sleep: avg(sleeps), mood: avg(moods), filled: keys.filter(isFilled).length };
  }
  function habitStats(keys) {
    return state.habits.map(h => {
      let done = 0, marked = 0;
      for (const k of keys) { const m = getMark(k, h.id); if (m) { marked++; if (m === 1) done++; } }
      return { h, done, marked, pct: marked ? done / marked : null };
    });
  }

  /* ============================================================
     SVG-графики (без библиотек, работают офлайн)
     ============================================================ */
  const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<linearGradient id="g-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.34"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient>' +
    '</defs></svg>';

  function smoothPath(pts, yMin, yMax) {
    let d = 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const t = 0.17;
      const c1x = p1.x + (p2.x - p0.x) * t, c1y = clamp(p1.y + (p2.y - p0.y) * t, yMin, yMax);
      const c2x = p2.x - (p3.x - p1.x) * t, c2y = clamp(p2.y - (p3.y - p1.y) * t, yMin, yMax);
      d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return d;
  }
  function xLabels(keys, X, y) {
    const n = keys.length, step = n <= 8 ? 1 : Math.ceil(n / 6);
    let s = '';
    for (let i = 0; i < n; i += step) {
      const d = parseKey(keys[i]);
      s += `<text x="${X(i).toFixed(1)}" y="${y}" text-anchor="middle">${d.getDate()}.${pad(d.getMonth() + 1)}</text>`;
    }
    return s;
  }

  /* o: {keys, values, min, max, ticks, tickLabel, tickHtml, goal, goalLabel, tip, w, h} */
  function lineChart(o) {
    const W = o.w || 340, H = o.h || 176, L = 32, R = 12, T = 12, B = 24;
    const iw = W - L - R, ih = H - T - B, n = o.values.length;
    const X = i => (n === 1 ? L + iw / 2 : L + (iw * i) / (n - 1));
    const Y = v => T + ih * (1 - (v - o.min) / (o.max - o.min));
    const pts = [];
    o.values.forEach((v, i) => { if (v != null) pts.push({ x: X(i), y: Y(clamp(v, o.min, o.max)), v, i }); });
    if (!pts.length) return '<div class="empty">Пока нет данных за этот период</div>';

    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">`;
    for (const t of o.ticks) {
      const y = Y(t);
      s += `<line class="grid-l" x1="${L}" x2="${W - R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}"/>`;
      s += o.tickHtml ? o.tickHtml(t, L, y) : `<text x="${L - 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="end">${o.tickLabel ? o.tickLabel(t) : t}</text>`;
    }
    if (o.goal != null) {
      const y = Y(o.goal).toFixed(1);
      s += `<line class="goal" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="goal-t" x="${W - R}" y="${(+y - 4).toFixed(1)}" text-anchor="end">${esc(o.goalLabel || '')}</text>`;
    }
    s += xLabels(o.keys, X, H - 6);
    if (pts.length >= 2) {
      const d = smoothPath(pts, T, T + ih);
      s += `<path d="${d} L${pts[pts.length - 1].x.toFixed(1)},${T + ih} L${pts[0].x.toFixed(1)},${T + ih} Z" fill="url(#g-area)"/>`;
      s += `<path class="ln" d="${d}"/>`;
    }
    const dotR = n > 45 ? 1.6 : n > 20 ? 2.6 : 3.8;
    for (const p of pts) {
      s += `<circle class="dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${dotR}"/>`;
      if (n <= 31) s += `<circle class="hit" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="11" data-tip="${esc(o.tip(p.i, p.v))}"/>`;
    }
    return s + '</svg>';
  }

  /* o: {labels, values (0..1|null), tip, cls, w, h} */
  function barChart(o) {
    const W = o.w || 340, H = o.h || 150, L = 32, R = 12, T = 10, B = 24;
    const iw = W - L - R, ih = H - T - B, n = o.values.length;
    const slot = iw / n, bw = Math.max(2, Math.min(26, slot * 0.66));
    const Y = v => T + ih * (1 - v);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">`;
    for (const t of [0, 0.5, 1]) {
      const y = Y(t).toFixed(1);
      s += `<line class="grid-l" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text x="${L - 6}" y="${(+y + 3.5).toFixed(1)}" text-anchor="end">${Math.round(t * 100)}</text>`;
    }
    const step = n <= 8 ? 1 : Math.ceil(n / 6);
    o.values.forEach((v, i) => {
      const cx = L + slot * i + slot / 2, x = cx - bw / 2;
      if (v == null) {
        s += `<rect class="track" x="${x.toFixed(1)}" y="${(T + ih - 2).toFixed(1)}" width="${bw.toFixed(1)}" height="2" rx="1"/>`;
      } else {
        const h = Math.max(2, ih * v);
        s += `<rect class="bar ${o.cls(v)}" x="${x.toFixed(1)}" y="${(T + ih - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(4, bw / 2).toFixed(1)}"/>`;
      }
      if (o.tip) s += `<rect class="hit" x="${(cx - slot / 2).toFixed(1)}" y="${T}" width="${slot.toFixed(1)}" height="${ih}" data-tip="${esc(o.tip(i, v))}"/>`;
      if (i % step === 0) s += `<text x="${cx.toFixed(1)}" y="${H - 6}" text-anchor="middle">${esc(o.labels[i])}</text>`;
    });
    return s + '</svg>';
  }

  function heatmap(weeks) {
    const today = todayKey();
    const start = addDays(today, -wdMon(parseKey(today)) - (weeks - 1) * 7);
    const cs = 16, gap = 3, left = 22, top = 4;
    const W = left + weeks * (cs + gap), H = top + 7 * (cs + gap);
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">`;
    [0, 2, 4].forEach(r => { s += `<text x="0" y="${top + r * (cs + gap) + 12}">${WD_MON[r]}</text>`; });
    for (let w = 0; w < weeks; w++) {
      for (let r = 0; r < 7; r++) {
        const k = addDays(start, w * 7 + r);
        if (k > today) continue;
        const sc = dayScore(k);
        const x = left + w * (cs + gap), y = top + r * (cs + gap);
        const tip = fmtShort(k) + ' · ' + (sc == null ? 'нет данных' : Math.round(sc * 100) + '%');
        if (sc == null) s += `<rect class="track" x="${x}" y="${y}" width="${cs}" height="${cs}" rx="4" data-tip="${esc(tip)}"/>`;
        else s += `<rect x="${x}" y="${y}" width="${cs}" height="${cs}" rx="4" style="fill:var(--accent);fill-opacity:${(0.18 + 0.82 * sc).toFixed(2)}" data-tip="${esc(tip)}"/>`;
      }
    }
    return s + '</svg>';
  }

  /* Единая фабрика графиков: один код для обычного и "перевёрнутого" вида */
  function chartFor(kind, big) {
    const w = big ? 520 : 340, h = big ? 190 : 176;
    const th = thr();
    if (kind === 'today14') {
      const keys = rangeKeys(14);
      return {
        title: 'График за 14 дней',
        html: lineChart({
          keys, w, h, values: keys.map(k => { const s = dayScore(k); return s == null ? null : Math.round(s * 100); }),
          min: 0, max: 100, ticks: [0, 50, 100], goal: Math.round(th * 100), goalLabel: 'норма',
          tip: (i, v) => fmtShort(keys[i]) + ' · ' + v + '% привычек',
        }),
      };
    }
    const keys = rangeKeys(ui.range);
    if (kind === 'sleep') {
      const goal = state.settings.sleepGoal;
      return {
        title: 'Сон, часы',
        html: lineChart({
          keys, w, h, values: keys.map(k => (state.days[k] && state.days[k].sleep != null ? state.days[k].sleep : null)),
          min: 0, max: 12, ticks: [0, 3, 6, 9, 12], goal, goalLabel: 'цель ' + fmtNum(goal) + ' ч',
          tip: (i, v) => fmtShort(keys[i]) + ' · сон ' + fmtNum(v) + ' ч',
        }),
      };
    }
    if (kind === 'mood') {
      return {
        title: 'Настроение',
        html: lineChart({
          keys, w, h, values: keys.map(k => (state.days[k] && state.days[k].mood != null ? state.days[k].mood : null)),
          min: 1, max: 5, ticks: [1, 2, 3, 4, 5],
          tickHtml: (t, L, y) => `<g class="face" transform="translate(${L - 24},${(y - 8).toFixed(1)}) scale(.68)">${FACES[t - 1]}</g>`,
          tip: (i, v) => fmtShort(keys[i]) + ' · ' + MOOD_NAMES[v - 1],
        }),
      };
    }
    // 'done'
    return {
      title: 'Выполнение по дням, %',
      html: barChart({
        w, h, labels: keys.map(k => { const d = parseKey(k); return d.getDate() + '.' + pad(d.getMonth() + 1); }),
        values: keys.map(dayScore),
        cls: v => (v >= th ? 'good' : v >= 0.4 ? 'mid' : 'low'),
        tip: (i, v) => fmtShort(keys[i]) + ' · ' + (v == null ? 'нет данных' : Math.round(v * 100) + '% привычек'),
      }),
    };
  }
  const rotBtn = kind => `<button class="rotbtn" data-a="rot" data-k="${kind}" aria-label="Перевернуть экран">${ROT_ICON}</button>`;

  /* ============================================================
     Сегодня
     ============================================================ */
  function tileHtml(h, k) {
    const m = getMark(k, h.id);
    const cls = (m === 1 ? 'done' : m === -1 ? 'miss' : '') + (ui.burst === h.id && m === 1 ? ' burst' : '');
    return `<button class="tile ${cls}" data-a="mark" data-id="${h.id}" aria-label="${esc(h.name)}">
      <span class="tic">${iconSvg(h)}</span>
      <span class="tname">${esc(h.name)}</span>
      ${m ? `<span class="badge-s">${m === 1 ? CHECK : CROSS}</span>` : ''}
    </button>`;
  }

  function viewToday() {
    const k = ui.dateKey, t = todayKey(), isToday = k === t;
    const d = state.days[k] || { h: {} };
    const hs = state.habits;
    const score = dayScore(k);
    const done = hs.filter(h => getMark(k, h.id) === 1).length;
    const unmarked = hs.filter(h => !getMark(k, h.id)).length;
    const pct = score == null ? 0 : Math.round(score * 100);
    const C = 2 * Math.PI * 34;
    const st = currentStreak();
    const c14 = chartFor('today14', false);

    return `
    <div class="datenav">
      <button class="icon" data-a="prev-day" aria-label="Предыдущий день">‹</button>
      <div class="dt">
        <div class="dt-main">${isToday ? 'Сегодня' : esc(fmtLong(k))}</div>
        <div class="dt-sub">${isToday ? esc(fmtLong(k)) : ''}</div>
      </div>
      <button class="icon" data-a="next-day" ${isToday ? 'disabled' : ''} aria-label="Следующий день">›</button>
    </div>

    <section class="card hero">
      <svg class="ring" viewBox="0 0 80 80" aria-hidden="true">
        <circle class="ring-bg" cx="40" cy="40" r="34"/>
        <circle class="ring-fg" style="stroke:var(--accent)" cx="40" cy="40" r="34" transform="rotate(-90 40 40)" stroke-dasharray="${(C * pct / 100).toFixed(1)} ${C.toFixed(1)}"/>
        <text x="40" y="46">${pct}%</text>
      </svg>
      <div>
        <div class="hero-big">${done} из ${hs.length}<small>дел</small></div>
        <div class="chips">
          <span class="chip">${iconSvgRaw('heart')} серия ${st} дн.</span>
          ${score != null && score >= thr() ? `<span class="chip">${CHECK} хороший день</span>` : ''}
        </div>
      </div>
    </section>

    <section class="card">
      <h2>Дела <span class="sub">нажми: ✓ → ✕ → сброс</span></h2>
      ${hs.length ? `<div class="tiles2">${hs.map(h => tileHtml(h, k)).join('')}</div>` : '<div class="empty">Добавь дела в настройках</div>'}
      ${unmarked > 0 && unmarked < hs.length ? '<button class="linkbtn" data-a="fill-miss">Неотмеченные → ✕</button>' : ''}
    </section>

    <section class="card">
      <h2>Настроение</h2>
      <div class="moods">
        ${[1, 2, 3, 4, 5].map(v => `<button class="mood ${d.mood === v ? 'on' : ''}" data-a="mood" data-v="${v}"><svg viewBox="0 0 24 24">${FACES[v - 1]}</svg><span>${MOOD_NAMES[v - 1]}</span></button>`).join('')}
      </div>
    </section>

    <section class="card">
      <h2>Сколько спал</h2>
      <div class="sleep">
        <button class="icon" data-a="sleep-dec" aria-label="Меньше">−</button>
        <div class="sleepval"><span id="sleepLabel">${fmtNum(d.sleep)}</span><small>ч</small></div>
        <button class="icon" data-a="sleep-inc" aria-label="Больше">+</button>
      </div>
      <input type="range" id="sleepRange" min="0" max="12" step="0.5" value="${d.sleep != null ? d.sleep : 7.5}" class="${d.sleep == null ? 'unset' : ''}" aria-label="Часы сна">
      <div class="ticks"><span>0</span><span>3</span><span>6</span><span>9</span><span>12</span></div>
    </section>

    <section class="card">
      <h2>Итог дня</h2>
      <textarea id="note" maxlength="600" placeholder="Что было главным сегодня? Что получилось, что нет?">${esc(d.note || '')}</textarea>
    </section>

    <section class="card">
      <h2>${c14.title}${rotBtn('today14')}</h2>
      ${c14.html}
      <div class="tip">Нажми на точку</div>
    </section>`;
  }

  /* ============================================================
     Месяц: календарь-тепловая карта, умещается на экране
     ============================================================ */
  function viewMonth() {
    const [y, m] = ui.month;
    const nDays = new Date(y, m + 1, 0).getDate();
    const t = todayKey();
    const keys = Array.from({ length: nDays }, (_, i) => y + '-' + pad(m + 1) + '-' + pad(i + 1));
    const elapsed = keys.filter(k => k <= t);
    const td = parseKey(t);
    const canNext = y < td.getFullYear() || (y === td.getFullYear() && m < td.getMonth());
    const st = statsFor(elapsed);
    const lead = wdMon(new Date(y, m, 1));

    let cal = WD_MON.map(w => `<div class="wd">${w}</div>`).join('');
    for (let i = 0; i < lead; i++) cal += '<div class="d blank"></div>';
    keys.forEach((k, i) => {
      const fut = k > t, sc = fut ? null : dayScore(k);
      const style = sc == null ? '' : `background:color-mix(in srgb, var(--accent) ${Math.round(8 + sc * 92)}%, var(--card2));color:${sc > 0.5 ? 'var(--on-accent)' : 'var(--text)'}`;
      cal += `<button class="d ${fut ? 'fut' : ''} ${k === t ? 'today' : ''}" style="${style}" ${fut ? 'disabled' : `data-a="goto" data-k="${k}"`}>${i + 1}</button>`;
    });

    const hstats = state.habits.map(h => {
      let done = 0;
      for (const k of elapsed) if (getMark(k, h.id) === 1) done++;
      return { h, done, pct: elapsed.length ? done / elapsed.length : 0 };
    });

    return `
    <div class="monthnav">
      <button class="icon" data-a="prev-month" aria-label="Предыдущий месяц">‹</button>
      <div class="ttl">${MONTHS[m]} ${y}</div>
      <button class="icon" data-a="rot" data-k="table" aria-label="Перевернуть экран: таблица месяца">${ROT_ICON}</button>
      <button class="icon" data-a="next-month" ${canNext ? '' : 'disabled'} aria-label="Следующий месяц">›</button>
    </div>

    <section class="card">
      <h2>Дни месяца <span class="sub">чем темнее, тем лучше</span></h2>
      <div class="cal">${cal}</div>
      <div class="legend"><span>меньше</span>${[0.1, 0.35, 0.6, 0.85, 1].map(v => `<i style="background:color-mix(in srgb, var(--accent) ${Math.round(8 + v * 92)}%, var(--card2))"></i>`).join('')}<span>больше</span></div>
      <button class="btn block" style="margin-top:14px" data-a="rot" data-k="table">${ROT_ICON.replace('<svg', '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"')} Таблица по делам: перевернуть экран</button>
    </section>

    <section class="card">
      <h2>Итоги месяца</h2>
      <div class="tiles">
        <div class="tile-s"><div class="v">${st.score == null ? '—' : Math.round(st.score * 100) + '<small>%</small>'}</div><div class="l">среднее выполнение</div></div>
        <div class="tile-s"><div class="v">${st.good}<small> дн.</small></div><div class="l">хороших дней</div></div>
        <div class="tile-s"><div class="v">${fmtNum(st.sleep)}<small> ч</small></div><div class="l">средний сон</div></div>
        <div class="tile-s"><div class="v">${st.mood == null ? '—' : faceSvg(Math.round(st.mood))}</div><div class="l">среднее настроение</div></div>
      </div>
    </section>

    <section class="card">
      <h2>По делам <span class="sub">дней с ✓</span></h2>
      <div class="bars">${hstats.map(x => `<div class="hb"><div class="top">${iconSvg(x.h)}<span class="nm">${esc(x.h.name)}</span><span class="pc">${x.done}/${elapsed.length}</span></div><div class="bg"><div class="fg" style="width:${Math.round(x.pct * 100)}%"></div></div></div>`).join('')}</div>
    </section>`;
  }

  /* ============================================================
     Графики
     ============================================================ */
  function insights(keysAll) {
    const out = [];
    const pairs = keysAll.map(k => ({ k, d: state.days[k] })).filter(x => x.d);
    const hi = pairs.filter(x => x.d.sleep != null && x.d.sleep >= 7);
    const lo = pairs.filter(x => x.d.sleep != null && x.d.sleep < 7);
    const moodOf = arr => avg(arr.map(x => x.d.mood).filter(v => v != null));
    const scoreOf = arr => avg(arr.map(x => dayScore(x.k)).filter(v => v != null));
    if (hi.length >= 3 && lo.length >= 3) {
      const mh = moodOf(hi), ml = moodOf(lo), sh = scoreOf(hi), sl = scoreOf(lo);
      if (sh != null && sl != null) {
        const diff = Math.round((sh - sl) * 100);
        if (Math.abs(diff) >= 3) out.push(`Когда ты спишь 7+ ч, выполняешь дел на ${Math.abs(diff)}% ${diff > 0 ? 'больше' : 'меньше'}, чем после короткого сна.`);
      }
      if (mh != null && ml != null && Math.abs(mh - ml) >= 0.2) out.push(`Настроение после 7+ ч сна: ${fmtNum(mh)} из 5, после недосыпа: ${fmtNum(ml)}.`);
    }
    const byWd = Array.from({ length: 7 }, () => []);
    for (const x of pairs) { const s = dayScore(x.k); if (s != null) byWd[wdMon(parseKey(x.k))].push(s); }
    const valid = byWd.map((a, i) => ({ v: a.length >= 2 ? avg(a) : null, i })).filter(x => x.v != null);
    if (valid.length >= 4) {
      valid.sort((a, b) => b.v - a.v);
      out.push(`Лучший день недели — ${WD_MON[valid[0].i]} (${Math.round(valid[0].v * 100)}%), самый слабый — ${WD_MON[valid[valid.length - 1].i]} (${Math.round(valid[valid.length - 1].v * 100)}%).`);
    }
    const hsAll = habitStats(keysAll).filter(x => x.marked >= 5).sort((a, b) => b.pct - a.pct);
    if (hsAll.length >= 3) {
      out.push(`Лучше всего получается: «${hsAll[0].h.name}» (${Math.round(hsAll[0].pct * 100)}%).`);
      const w = hsAll[hsAll.length - 1];
      out.push(`Больше всего внимания нужно: «${w.h.name}» (${Math.round(w.pct * 100)}%).`);
    }
    return out;
  }

  function badges() {
    const best = bestStreak();
    const filled = allKeys().filter(isFilled).length;
    const perfect = allKeys().some(k => dayScore(k) === 1);
    const sleepy = allKeys().filter(k => state.days[k].sleep != null && state.days[k].sleep >= state.settings.sleepGoal).length;
    return [
      { i: 'sprout', t: 'Старт', d: '3 дня подряд', got: best >= 3 },
      { i: 'flame', t: 'Неделя', d: '7 дней подряд', got: best >= 7 },
      { i: 'bolt', t: 'Две недели', d: '14 дней подряд', got: best >= 14 },
      { i: 'trophy', t: 'Месяц', d: '30 дней подряд', got: best >= 30 },
      { i: 'target', t: 'Идеальный день', d: 'все дела ✓', got: perfect },
      { i: 'book', t: 'Дневник', d: '30 заполненных дней', got: filled >= 30 },
      { i: 'moon', t: 'Выспался', d: '7 ночей по цели', got: sleepy >= 7 },
      { i: 'repeat', t: 'Привычка', d: '66 хороших дней', got: goodDaysTotal() >= 66 },
      { i: 'up', t: '×2', d: 'эффект 1% > 100%', got: Math.pow(1.01, goodDaysTotal()) >= 2 },
    ];
  }

  function viewCharts() {
    const n = ui.range, keys = rangeKeys(n), st = statsFor(keys);
    const good = goodDaysTotal();
    const effect = Math.round((Math.pow(1.01, good) - 1) * 100);
    const th = thr();
    const sleep = chartFor('sleep'), mood = chartFor('mood'), done = chartFor('done');
    const byWd = Array.from({ length: 7 }, () => []);
    for (const k of keys) { const s = dayScore(k); if (s != null) byWd[wdMon(parseKey(k))].push(s); }
    const wdChart = barChart({
      labels: WD_MON, values: byWd.map(a => (a.length ? avg(a) : null)), cls: () => 'acc',
      tip: (i, v) => WD_FULL[(i + 1) % 7] + ' · ' + (v == null ? 'нет данных' : 'в среднем ' + Math.round(v * 100) + '%'),
    });
    const hstats = habitStats(keys).filter(x => x.marked > 0).sort((a, b) => b.pct - a.pct);
    const ins = insights(allKeys());

    return `
    <div class="seg" role="tablist">
      ${[7, 30, 90].map(r => `<button class="${n === r ? 'on' : ''}" data-a="range" data-v="${r}">${r} дн.</button>`).join('')}
    </div>

    <section class="card">
      <div class="tiles">
        <div class="tile-s"><div class="v">${currentStreak()}<small> дн.</small></div><div class="l">серия (рекорд ${bestStreak()})</div></div>
        <div class="tile-s"><div class="v">${st.score == null ? '—' : Math.round(st.score * 100) + '<small>%</small>'}</div><div class="l">среднее выполнение</div></div>
        <div class="tile-s"><div class="v">${fmtNum(st.sleep)}<small> ч</small></div><div class="l">средний сон</div></div>
        <div class="tile-s"><div class="v">${st.mood == null ? '—' : faceSvg(Math.round(st.mood)) + '<small>' + fmtNum(st.mood) + '</small>'}</div><div class="l">среднее настроение</div></div>
      </div>
      <div class="tile-s" style="margin-top:10px"><div class="v">+${effect}<small>% к тебе прежнему</small></div><div class="l">эффект 1%: ${good} хороших дней × 1,01</div></div>
    </section>

    <section class="card"><h2>${sleep.title}${rotBtn('sleep')}</h2>${sleep.html}<div class="tip">Нажми на точку</div></section>
    <section class="card"><h2>${mood.title}${rotBtn('mood')}</h2>${mood.html}<div class="tip">Нажми на точку</div></section>
    <section class="card"><h2>${done.title}${rotBtn('done')}</h2>${done.html}<div class="tip">Нажми на столбик</div></section>

    <section class="card"><h2>Дела <span class="sub">% дней с ✓</span></h2>
      ${hstats.length ? `<div class="bars">${hstats.map(x => `<div class="hb"><div class="top">${iconSvg(x.h)}<span class="nm">${esc(x.h.name)}</span><span class="pc">${Math.round(x.pct * 100)}% · ${x.done}/${x.marked}</span></div><div class="bg"><div class="fg" style="width:${Math.round(x.pct * 100)}%"></div></div></div>`).join('')}</div>` : '<div class="empty">Отмечай дела — здесь появится рейтинг</div>'}
    </section>

    <section class="card"><h2>По дням недели</h2>${wdChart}<div class="tip">Нажми на столбик</div></section>
    <section class="card"><h2>Карта дней <span class="sub">15 недель</span></h2>${heatmap(15)}<div class="tip">Чем темнее клетка, тем лучше день</div></section>

    <section class="card"><h2>Выводы</h2>
      ${ins.length ? `<div class="insights">${ins.map(t => `<p>${esc(t)}</p>`).join('')}</div>` : '<div class="empty">Заполни хотя бы пару недель — тут появятся закономерности: как сон влияет на настроение и дела.</div>'}
    </section>

    <section class="card"><h2>Достижения</h2>
      <div class="badges">${badges().map(b => `<div class="badge ${b.got ? 'got' : ''}"><div class="e">${badgeSvg(b.i)}</div><div class="t">${esc(b.t)}</div><div class="d">${esc(b.d)}</div></div>`).join('')}</div>
    </section>`;
  }

  /* ============================================================
     Настройки
     ============================================================ */
  function viewSettings() {
    const s = state.settings;
    const sel = (key, vals, fmt) => `<select data-set="${key}">${vals.map(v => `<option value="${v}" ${+s[key] === v ? 'selected' : ''}>${fmt(v)}</option>`).join('')}</select>`;
    return `
    <div class="dt-main" style="padding:0 2px">Настройки</div>

    <section class="card">
      <h2>Тема</h2>
      <div class="themes">
        ${THEMES.map(t => `<button class="theme ${s.theme === t.id ? 'on' : ''}" data-a="theme" data-id="${t.id}">
          <span class="sw" style="background:${t.bg}"><i style="width:46%;height:46%;left:14%;top:14%;background:${t.a}"></i><i style="width:34%;height:34%;right:12%;bottom:12%;background:${t.b}"></i></span>${t.name}</button>`).join('')}
      </div>
    </section>

    <section class="card">
      <h2>Дела <span class="sub">иконка подбирается по названию</span></h2>
      ${state.habits.map((h, i) => `
        <div class="hrow">
          <button class="icon icbtn" data-a="pick-icon" data-id="${h.id}" aria-label="Выбрать иконку">${iconSvg(h)}</button>
          <input type="text" value="${esc(h.name)}" data-a="rename" data-id="${h.id}" maxlength="40" aria-label="Название дела">
          <button class="icon" data-a="up" data-id="${h.id}" ${i === 0 ? 'disabled' : ''} aria-label="Выше">↑</button>
          <button class="icon" data-a="down" data-id="${h.id}" ${i === state.habits.length - 1 ? 'disabled' : ''} aria-label="Ниже">↓</button>
          <button class="icon" data-a="del-habit" data-id="${h.id}" aria-label="Удалить">✕</button>
        </div>`).join('')}
      <div class="hrow live" style="margin-top:14px">
        <span class="icon icbtn" id="newIc">${iconSvgRaw('star')}</span>
        <input type="text" id="newHabit" placeholder="Новое дело, например: Вода 2 л" maxlength="40">
        <button class="btn primary" data-a="add-habit">Добавить</button>
      </div>
      <div class="muted small" style="margin-top:6px">Иконка появляется сама, пока печатаешь. Нажми на иконку у дела, чтобы выбрать другую.</div>
    </section>

    <section class="card">
      <h2>Правила</h2>
      <div class="stack">
        <div class="field"><label>Новый день начинается в</label>${sel('dayStart', [0, 1, 2, 3, 4, 5, 6], v => pad(v) + ':00')}
          <div class="muted small">Если сидишь ночью, записи до этого часа считаются «вчерашними».</div></div>
        <div class="field"><label>«Хороший день» — не меньше</label>${sel('threshold', [50, 60, 70, 80, 90, 100], v => v + '% дел')}</div>
        <div class="field"><label>Цель по сну</label>${sel('sleepGoal', [6, 6.5, 7, 7.5, 8, 8.5, 9], v => fmtNum(v) + ' ч')}</div>
        <div class="field"><label>Анимация иконок</label>${sel('anim', [1, 0], v => (v ? 'Включена' : 'Выключена'))}</div>
        <div class="field"><label>Заставка при запуске</label>${sel('splash', [1, 0], v => (v ? 'Включена' : 'Выключена'))}</div>
      </div>
    </section>

    <section class="card">
      <h2>Данные</h2>
      <div class="stack">
        <div class="muted small">Все записи хранятся только на этом телефоне. Делай резервную копию время от времени.</div>
        <button class="btn block" data-a="export">Экспорт (файл)</button>
        <button class="btn block" data-a="copy-all">Скопировать данные</button>
        <button class="btn block" data-a="import">Импорт из файла</button>
        <button class="btn block danger" data-a="reset">Стереть всё</button>
      </div>
    </section>`;
  }

  /* ============================================================
     Рендер
     ============================================================ */
  function syncLock() { document.body.style.overflow = (ui.rot || !$('#sheet').hidden) ? 'hidden' : ''; }

  function render() {
    const sy = window.scrollY;
    document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === ui.tab));
    const view = { today: viewToday, month: viewMonth, charts: viewCharts, settings: viewSettings }[ui.tab]();
    $('#view').innerHTML = DEFS + view;
    window.scrollTo(0, ui.keepScroll ? sy : 0);
    ui.keepScroll = false;
    ui.burst = null;
  }
  const rerender = () => { ui.keepScroll = true; render(); };

  /* Перевёрнутый экран: только график/таблица, на весь экран */
  function renderRot() {
    const el = $('#rot');
    if (!ui.rot) { el.hidden = true; el.innerHTML = ''; syncLock(); return; }
    let title, body;
    if (ui.rot === 'table') {
      const [y, m] = ui.month;
      const nDays = new Date(y, m + 1, 0).getDate();
      const t = todayKey();
      const keys = Array.from({ length: nDays }, (_, i) => y + '-' + pad(m + 1) + '-' + pad(i + 1));
      const elapsed = keys.filter(k => k <= t);
      title = MONTHS[m] + ' ' + y;
      const head = keys.map((k, i) => `<th class="${k === t ? 'today' : ''}">${i + 1}</th>`).join('');
      const rows = state.habits.map(h => {
        let done = 0;
        const cells = keys.map(k => {
          const mk = getMark(k, h.id);
          if (mk === 1 && k <= t) done++;
          return `<td class="c ${mk === 1 ? 'ok' : mk === -1 ? 'no' : ''} ${k > t ? 'fut' : ''}">${mk === 1 ? '✓' : mk === -1 ? '✕' : ''}</td>`;
        }).join('');
        const pct = elapsed.length ? Math.round(done / elapsed.length * 100) : 0;
        return `<tr><td class="nm">${iconSvg(h)}${esc(h.name)}</td>${cells}<td class="pc">${pct}%</td></tr>`;
      }).join('');
      const sleepRow = keys.map(k => { const v = state.days[k] && state.days[k].sleep; return `<td class="c">${v != null ? fmtNum(v) : ''}</td>`; }).join('');
      const moodRow = keys.map(k => { const v = state.days[k] && state.days[k].mood; return `<td class="c">${v ? faceSvg(v, 'fc') .replace('width="22" height="22"', 'width="13" height="13"') : ''}</td>`; }).join('');
      body = `<div class="rot-tbl"><table class="rt"><colgroup><col style="width:20%">${keys.map(() => '<col>').join('')}<col style="width:4.6%"></colgroup>
        <thead><tr><th></th>${head}<th>%</th></tr></thead>
        <tbody>${rows}<tr class="ex"><td class="nm">Сон, ч</td>${sleepRow}<td></td></tr><tr class="ex"><td class="nm">Настроение</td>${moodRow}<td></td></tr></tbody></table></div>`;
    } else {
      const c = chartFor(ui.rot, true);
      title = c.title;
      body = `<div class="rot-chart">${c.html}</div><div class="tip">Нажми на точку</div>`;
    }
    el.innerHTML = DEFS + `<div class="rot-inner">
      <div class="rot-head">
        <button class="icon" data-a="rot-close" aria-label="Назад">←</button>
        <div class="ttl">${esc(title)}</div>
        <span style="width:34px"></span>
      </div>
      <div class="rot-body">${body}</div>
    </div>`;
    el.hidden = false;
    syncLock();
  }

  /* Выбор иконки для дела */
  function openSheet(hid) {
    const h = state.habits.find(x => x.id === hid);
    if (!h) return;
    const cur = h.icon && ICONS[h.icon] ? h.icon : null;
    const auto = autoKey(h.name);
    $('#sheet').innerHTML = `<div class="back" data-a="sheet-close"></div>
      <div class="panel live">
        <h3>Иконка для «${esc(h.name)}»</h3>
        <div class="picker">
          <button class="pick ${cur ? '' : 'on'}" data-a="set-icon" data-id="${h.id}" data-k="">${iconSvgRaw(auto)}<span>Авто</span></button>
          ${ORDER.map(k => `<button class="pick ${cur === k ? 'on' : ''}" data-a="set-icon" data-id="${h.id}" data-k="${k}">${iconSvgRaw(k)}<span>${esc(ICONS[k].label)}</span></button>`).join('')}
        </div>
      </div>`;
    $('#sheet').hidden = false;
    syncLock();
  }
  function closeSheet() { $('#sheet').hidden = true; $('#sheet').innerHTML = ''; syncLock(); }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
  }

  /* ============================================================
     Данные: буфер, экспорт, импорт
     ============================================================ */
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) { /* ignore */ }
      ta.remove();
      return ok;
    }
  }
  function exportData() {
    const json = JSON.stringify(state, null, 1);
    const name = 'progress-backup-' + todayKey() + '.json';
    const file = new File([json], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: name }).catch(() => {});
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    }
  }
  function importFromFile(file) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const data = JSON.parse(r.result);
        if (!data || !Array.isArray(data.habits) || typeof data.days !== 'object') throw new Error('формат не подходит');
        if (!confirm('Заменить текущие данные данными из файла?')) return;
        state = normalize(data); save(); applyTheme();
        ui.dateKey = todayKey(); rerender(); toast('Данные импортированы');
      } catch (e) { toast('Не удалось прочитать файл: ' + e.message); }
    };
    r.readAsText(file);
  }

  /* ============================================================
     События
     ============================================================ */
  let noteTimer;
  document.addEventListener('click', async e => {
    const tipEl = e.target.closest('[data-tip]');
    if (tipEl) {
      const box = tipEl.closest('.card, .rot-body'), tip = box && box.querySelector('.tip');
      if (tip) tip.textContent = tipEl.dataset.tip;
      return;
    }
    const tab = e.target.closest('#tabs [data-tab]');
    if (tab) {
      if (tab.dataset.tab === 'today') ui.dateKey = todayKey();
      ui.tab = tab.dataset.tab;
      render();
      return;
    }
    const el = e.target.closest('[data-a]');
    if (!el || el.tagName === 'INPUT') return;
    const a = el.dataset.a, k = ui.dateKey;

    switch (a) {
      case 'prev-day': ui.dateKey = addDays(k, -1); render(); break;
      case 'next-day': if (k < todayKey()) { ui.dateKey = addDays(k, 1); render(); } break;
      case 'mark': {
        const cur = getMark(k, el.dataset.id);
        const next = cur === 0 ? 1 : cur === 1 ? -1 : 0;
        setMark(k, el.dataset.id, next);
        ui.burst = next === 1 ? el.dataset.id : null;
        const keep = ui.burst;
        rerender();
        ui.burst = keep; ui.burst = null;
        break;
      }
      case 'fill-miss':
        for (const h of state.habits) if (!getMark(k, h.id)) ensureDay(k).h[h.id] = -1;
        save(); rerender(); break;
      case 'mood': {
        const d = ensureDay(k), v = +el.dataset.v;
        if (d.mood === v) delete d.mood; else d.mood = v;
        save(); rerender(); break;
      }
      case 'sleep-inc': case 'sleep-dec': {
        const d = ensureDay(k);
        d.sleep = d.sleep == null ? 7.5 : clamp(d.sleep + (a === 'sleep-inc' ? 0.5 : -0.5), 0, 12);
        save(); rerender(); break;
      }

      case 'prev-month': { let [y, m] = ui.month; m--; if (m < 0) { m = 11; y--; } ui.month = [y, m]; render(); break; }
      case 'next-month': { let [y, m] = ui.month; m++; if (m > 11) { m = 0; y++; } ui.month = [y, m]; render(); break; }
      case 'goto': if (el.dataset.k <= todayKey()) { ui.dateKey = el.dataset.k; ui.tab = 'today'; render(); } break;

      case 'rot': ui.rot = el.dataset.k; renderRot(); break;
      case 'rot-close': ui.rot = null; renderRot(); break;

      case 'range': ui.range = +el.dataset.v; rerender(); break;

      case 'theme': state.settings.theme = el.dataset.id; save(); applyTheme(); rerender(); break;

      case 'up': case 'down': {
        const i = state.habits.findIndex(h => h.id === el.dataset.id), j = a === 'up' ? i - 1 : i + 1;
        if (i < 0 || j < 0 || j >= state.habits.length) break;
        [state.habits[i], state.habits[j]] = [state.habits[j], state.habits[i]];
        save(); rerender(); break;
      }
      case 'del-habit': {
        const h = state.habits.find(x => x.id === el.dataset.id);
        if (h && confirm('Удалить «' + h.name + '»? История по этому делу исчезнет из графиков.')) {
          state.habits = state.habits.filter(x => x.id !== h.id); save(); rerender();
        }
        break;
      }
      case 'add-habit': addHabit(); break;
      case 'pick-icon': openSheet(el.dataset.id); break;
      case 'set-icon': {
        const h = state.habits.find(x => x.id === el.dataset.id);
        if (h) { if (el.dataset.k) h.icon = el.dataset.k; else delete h.icon; save(); }
        closeSheet(); rerender(); break;
      }
      case 'sheet-close': closeSheet(); break;

      case 'copy-all': toast((await copyText(JSON.stringify(state))) ? 'Данные скопированы' : 'Не удалось скопировать'); break;
      case 'export': exportData(); break;
      case 'import': $('#importFile').click(); break;
      case 'reset':
        if (confirm('Стереть ВСЕ данные на этом устройстве?') && confirm('Точно? Это нельзя отменить.')) {
          state = freshState(); save(); applyTheme(); ui.dateKey = todayKey(); rerender(); toast('Данные стёрты');
        }
        break;
      default: break;
    }
  });

  function addHabit() {
    const inp = $('#newHabit');
    const name = inp && inp.value.trim();
    if (!name) { toast('Введи название'); return; }
    state.habits.push({ id: uid(), name });
    save(); rerender(); toast('Добавлено');
  }

  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'sleepRange') {
      const d = ensureDay(ui.dateKey);
      d.sleep = +t.value;
      t.classList.remove('unset');
      const lb = $('#sleepLabel'); if (lb) lb.textContent = fmtNum(d.sleep);
      save();
    } else if (t.id === 'note') {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => { ensureDay(ui.dateKey).note = t.value; save(); }, 250);
    } else if (t.id === 'newHabit') {
      const ic = $('#newIc');
      if (ic) ic.innerHTML = iconSvgRaw(t.value.trim() ? autoKey(t.value) : 'star');
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset && t.dataset.a === 'rename') {
      const h = state.habits.find(x => x.id === t.dataset.id);
      const v = t.value.trim();
      if (h && v) { h.name = v; save(); rerender(); } else if (h) t.value = h.name;
    } else if (t.dataset && t.dataset.set) {
      state.settings[t.dataset.set] = +t.value; save();
      if (t.dataset.set === 'dayStart') { ui.dateKey = todayKey(); ui.lastToday = ui.dateKey; }
      applyTheme(); rerender();
    } else if (t.id === 'importFile') {
      if (t.files && t.files[0]) importFromFile(t.files[0]);
      t.value = '';
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'newHabit') { e.preventDefault(); addHabit(); }
    if (e.key === 'Escape') { if (ui.rot) { ui.rot = null; renderRot(); } else if (!$('#sheet').hidden) closeSheet(); }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      const n = $('#note');
      if (n) {
        const cur = state.days[ui.dateKey];
        if ((cur && (cur.note || '') !== n.value) || (!cur && n.value)) { ensureDay(ui.dateKey).note = n.value; save(); }
      }
    } else {
      const t = todayKey();
      if (t !== ui.lastToday) {
        if (ui.dateKey === ui.lastToday) ui.dateKey = t;
        ui.lastToday = t;
        const d = parseKey(t); ui.month = [d.getFullYear(), d.getMonth()];
        render();
      } else if (ui.tab === 'today') rerender();
    }
  });

  /* ============================================================
     Заставка
     ============================================================ */
  function runSplash() {
    const sp = $('#splash');
    if (!sp) return;
    if (state.settings.splash === 0) { sp.remove(); return; }
    const q = $('#spQuote');
    let i = Math.floor(Math.random() * QUOTES.length);
    q.textContent = QUOTES[i];
    setTimeout(() => {
      q.classList.add('out');
      setTimeout(() => { i = (i + 1) % QUOTES.length; q.textContent = QUOTES[i]; q.classList.remove('out'); }, 350);
    }, 1050);
    const hide = () => { sp.classList.add('hide'); setTimeout(() => sp.remove(), 700); };
    setTimeout(hide, 2300);
    sp.addEventListener('click', hide);
  }

  /* ============================================================
     Старт
     ============================================================ */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  applyTheme();
  render();
  runSplash();
  window.__tracker = { get state() { return state; }, ui, render, todayKey };
})();
