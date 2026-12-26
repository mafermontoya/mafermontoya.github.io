(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const T = k => I18N.t(k);
  const L = o => I18N.pick(o);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const A = 'assets/';
  const NS = 'http://www.w3.org/2000/svg';
  const VIDEOS = PF.videos;
  const BY = Object.fromEntries(VIDEOS.map(v => [v.slug, v]));
  const DATA = {}, WORDS = {}, VTT = {};
  let SUMMARY = null;

  const fmtT = s => { s = Math.max(0, s || 0); return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); };
  const num = (v, d = 1) => (v == null || isNaN(v)) ? '–' : Number(v).toFixed(d);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const getJSON = u => fetch(u).then(r => r.ok ? r.json() : null).catch(() => null);
  const getText = u => fetch(u).then(r => r.ok ? r.text() : null).catch(() => null);

  /* ---------- lectura tolerante de los datos medidos ---------- */
  function arr(x) {
    if (!x) return [];
    if (Array.isArray(x)) return x;
    if (Array.isArray(x.values)) return x.values;
    if (Array.isArray(x.v)) return x.v;
    if (Array.isArray(x.data)) return x.data;
    return [];
  }
  function step(x, dflt) { return (x && (x.step || x.dt || x.step_s)) || dflt; }
  function val(p) { return typeof p === 'number' ? p : (p && (p.v != null ? p.v : p.value != null ? p.value : p.y != null ? p.y : p[1])) || 0; }
  function cutsOf(d) {
    return arr(d && (d.cuts || d.cut_times || d.cuts_s)).map(c => typeof c === 'number' ? c : (c.t != null ? c.t : c.time != null ? c.time : c[0])).filter(t => t > 0.05);
  }
  function durOf(d, slug) {
    const v = d && (d.duration_s || d.duration || d.dur);
    if (v) return v;
    const vid = $('#vPlayer');
    return (vid && vid.dataset.slug === slug && vid.duration) || 40;
  }
  function lufsOf(d) {
    const l = d && d.loudness;
    if (l == null) return null;
    if (typeof l === 'number') return l;
    return l.integrated_lufs != null ? l.integrated_lufs : l.integrated != null ? l.integrated : l.I != null ? l.I : l.lufs != null ? l.lufs : l.input_i != null ? +l.input_i : null;
  }
  function facePct(d) {
    if (!d) return null;
    if (d.face_on_screen_pct != null) return d.face_on_screen_pct;
    const f = arr(d.face_timeline);
    return f.length ? 100 * f.reduce((a, b) => a + (val(b) > 0.5 ? 1 : 0), 0) / f.length : null;
  }
  function stat(k, slug) {
    const d = slug ? DATA[slug] : null;
    if (d) {
      if (k === 'cuts') return cutsOf(d).length;
      if (k === 'face') return facePct(d);
      if (k === 'lufs') return lufsOf(d);
      if (k === 'dur') return durOf(d, slug);
      if (k === 'wpm') return WORDS[slug] && WORDS[slug].wpm;
      return d[k];
    }
    return null;
  }
  function summaryStat(k) {
    const s = SUMMARY;
    const pools = s ? [s, s.mean, s.avg, s.average, s.overall, s.all, s.totals] : [];
    for (const p of pools) if (p && typeof p[k] === 'number') return p[k];
    if (s && typeof s['mean_' + k] === 'number') return s['mean_' + k];
    const vals = VIDEOS.map(v => DATA[v.slug] && DATA[v.slug][k]).filter(x => typeof x === 'number');
    if (!vals.length) return null;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  /* ---------- VTT ---------- */
  function parseVTT(txt) {
    if (!txt) return [];
    const ts = s => { const p = s.trim().split(':').map(parseFloat); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
    const out = [];
    txt.replace(/\r/g, '').split(/\n\n+/).forEach(b => {
      const lines = b.split('\n');
      const i = lines.findIndex(l => l.includes('-->'));
      if (i < 0) return;
      const [a, z] = lines[i].split('-->');
      const text = lines.slice(i + 1).join(' ').replace(/<[^>]+>/g, '').trim();
      if (text) out.push({s: ts(a), e: ts(z.split(' ').filter(Boolean)[0]), text});
    });
    return out;
  }
  async function cues(slug, lang) {
    const key = slug + '.' + lang;
    if (!(key in VTT)) VTT[key] = parseVTT(await getText(A + 'captions/' + key + '.vtt'));
    return VTT[key];
  }

  /* ---------- carga ---------- */
  async function load() {
    const [sum, ...rest] = await Promise.all([
      getJSON(A + 'data/summary.json'),
      ...VIDEOS.map(v => getJSON(A + 'data/' + v.slug + '.json')),
      ...VIDEOS.map(v => getJSON(A + 'data/' + v.slug + '_words.json'))
    ]);
    SUMMARY = sum;
    VIDEOS.forEach((v, i) => {
      if (rest[i]) DATA[v.slug] = rest[i];
      const w = rest[i + VIDEOS.length];
      if (w) {
        WORDS[v.slug] = w;
        if (w.title_es) v.title = {es: w.title_es, en: w.title_en || v.title.en};
        if (w.summary_es) v.sum = {es: w.summary_es, en: w.summary_en || v.sum.en};
      }
    });
  }

  /* ---------- KPIs del hero ---------- */
  function countUp(el, to, dec) {
    if (to == null) return;
    if (reduce) { el.textContent = num(to, dec); return; }
    const t0 = performance.now(), D = 1400;
    const tick = t => {
      const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 4);
      el.textContent = num(to * e, dec);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function heroStats() {
    $$('[data-stat]').forEach(el => {
      const v = summaryStat(el.dataset.stat);
      if (v == null) return;
      el.dataset.to = v;
      if (!el.closest('.kpis')) el.textContent = num(v, +el.dataset.dec || 0);
    });
    const k = $('.kpis');
    if (!k) return;
    const run = () => $$('[data-stat]', k).forEach(el => el.dataset.to && countUp(el, +el.dataset.to, +el.dataset.dec || 0));
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { run(); io.disconnect(); } }, {threshold: .4});
    io.observe(k);
  }

  /* ---------- tarjetas ---------- */
  let filter = 'all';
  const twoCols = matchMedia('(max-width:900px)');
  twoCols.addEventListener('change', () => { renderFilters(); renderCards(); });
  function cardList() {
    const list = VIDEOS.map((v, i) => ({v, n: i + 1, demo: false}));
    if (PF.showDemoRepeats) PF.repeats.forEach(s => BY[s] && list.push({v: BY[s], n: list.length + 1, demo: true}));
    // en 2 columnas, que la última fila no quede con una sola tarjeta de relleno
    if (list.length % 2 && list[list.length - 1].demo && twoCols.matches) list.pop();
    return list;
  }
  function renderFilters() {
    const box = $('#filters');
    const list = cardList();
    const cats = ['all', ...Object.keys(PF.cats).filter(c => list.some(x => x.v.cat === c))];
    box.innerHTML = cats.map(c => {
      const n = c === 'all' ? list.length : list.filter(x => x.v.cat === c).length;
      const lab = c === 'all' ? T('all') : L(PF.cats[c]);
      return `<button type="button" role="tab" data-f="${c}" aria-selected="${c === filter}">${esc(lab)}<span class="n">${n}</span></button>`;
    }).join('');
  }
  function renderCards() {
    const grid = $('#grid');
    const list = cardList();
    grid.classList.toggle('stagger', list.length >= 3);
    grid.innerHTML = list.map(({v, n, demo}) => {
      const d = DATA[v.slug];
      const dur = d ? fmtT(durOf(d, v.slug)) : '';
      const cpm = d && d.cuts_per_min != null ? `<span>${num(d.cuts_per_min, 0)} ${T('cpm')}</span>` : '';
      const shot = d && d.avg_shot_s != null ? `<span>${num(d.avg_shot_s, 1)} s ${T('avgShot')}</span>` : '';
      const poster = A + 'poster/' + v.slug + (demo ? '_mini' : '') + '.jpg';
      return `<article class="card" tabindex="0" role="button" data-slug="${v.slug}" data-cat="${v.cat}"${demo ? ' data-demo="1"' : ''} aria-label="${esc(T('watch') + ': ' + L(v.title))}">
        <div class="tile">
          <img src="${poster}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${A}poster/${v.slug}.jpg'">
          <video muted loop playsinline preload="none" data-src="${A}preview/${v.slug}.mp4"></video>
          <div class="tile-top"><span class="mono">${String(n).padStart(2, '0')}</span>${dur ? `<span class="mono">${dur}</span>` : ''}</div>
          <span class="play-dot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
          <div class="tile-bot">
            <p class="cat mono">${esc(L(PF.cats[v.cat]))}<span class="fmt"> · ${esc(L(v.fmt))}</span></p>
            <h3>${esc(L(v.title))}</h3>
            <p class="stats mono">${cpm}${shot}</p>
          </div>
          <div class="tile-bar"><img src="${A}img/${v.slug}_barcode_thin.png" alt="" loading="lazy" onerror="this.remove()"></div>
        </div>
      </article>`;
    }).join('');
    applyFilter(false);
    bindCards();
  }
  function applyFilter(anim = true) {
    let i = 0;
    $$('#grid .card').forEach(c => {
      const show = filter === 'all' || c.dataset.cat === filter;
      c.classList.toggle('hide', !show);
      c.classList.remove('enter');
      if (show && anim) { void c.offsetWidth; c.style.animationDelay = (i++ * 60) + 'ms'; c.classList.add('enter'); }
    });
    $('#grid').classList.toggle('stagger', $$('#grid .card:not(.hide)').length >= 3);
    $$('#filters button').forEach(b => b.setAttribute('aria-selected', b.dataset.f === filter));
  }
  function playPrev(card, on) {
    const v = $('video', card);
    if (!v) return;
    if (on) {
      if (!v.src) v.src = v.dataset.src;
      const p = v.play();
      if (p) p.then(() => card.classList.add('playing')).catch(() => {});
    } else {
      card.classList.remove('playing');
      v.pause();
    }
  }
  let touchIO = null;
  function bindCards() {
    $$('#grid .card').forEach(card => {
      card.addEventListener('click', () => openViewer(card.dataset.slug, card));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openViewer(card.dataset.slug, card); } });
      if (fine) {
        card.addEventListener('pointerenter', () => playPrev(card, true));
        card.addEventListener('pointerleave', () => playPrev(card, false));
        card.addEventListener('focus', () => playPrev(card, true));
        card.addEventListener('blur', () => playPrev(card, false));
      }
    });
    if (!fine && !reduce) {
      if (touchIO) touchIO.disconnect();
      touchIO = new IntersectionObserver(es => es.forEach(e => playPrev(e.target, e.intersectionRatio > .75)), {threshold: [0, .75, 1]});
      $$('#grid .card').forEach(c => touchIO.observe(c));
    }
  }
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button[data-f]');
    if (!b || b.dataset.f === filter) return;
    filter = b.dataset.f;
    applyFilter(true);
  });

  /* ---------- visor ---------- */
  const V = {
    el: $('#viewer'), vid: $('#vPlayer'), big: $('#vBig'), play: $('#vPlay'), scrub: $('#vScrub'),
    fill: $('#vFill'), head: $('#vHead'), time: $('#vTime'), cap: $('#vCap'), cuts: $('#vCuts'),
    bar: $('#vBarcode'), tr: $('#vTranscript'), slug: null, cues: [], last: null, raf: 0
  };
  async function fillTranscript() {
    const slug = V.slug;
    const lang = I18N.lang;
    const cs = await cues(slug, lang);
    if (slug !== V.slug) return;
    V.cues = cs;
    V.tr.innerHTML = cs.length
      ? cs.map((c, i) => `<li data-i="${i}"><span>${fmtT(c.s)}</span>${esc(c.text)}</li>`).join('')
      : `<li><span></span>${esc(T('noTranscript'))}</li>`;
    V.cap.textContent = '';
    V.last = null;
    syncViewer();
  }
  function fillViewerText() {
    const v = BY[V.slug];
    if (!v) return;
    const d = DATA[V.slug];
    $('#vKicker').textContent = L(PF.cats[v.cat]) + ' · ' + L(v.fmt);
    $('#vTitle').textContent = L(v.title);
    $('#vSum').textContent = L(v.sum);
    const rows = [
      [T('firstCut'), d && d.first_cut_s != null ? num(d.first_cut_s, 1) + ' s' : null],
      [T('cpm'), d && d.cuts_per_min != null ? num(d.cuts_per_min, 0) : null],
      [T('avgShot'), d && d.avg_shot_s != null ? num(d.avg_shot_s, 1) + ' s' : null],
      [T('wpm'), stat('wpm', V.slug) != null ? num(stat('wpm', V.slug), 0) : null]
    ].filter(r => r[1] != null);
    $('#vStats').innerHTML = rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('');
    $('#vStats').hidden = !rows.length;
    V.big.setAttribute('aria-label', T('play'));
    $('.viewer-close').setAttribute('aria-label', T('close'));
  }
  function drawCutTicks() {
    const d = DATA[V.slug];
    const dur = V.vid.duration || durOf(d, V.slug);
    V.cuts.innerHTML = cutsOf(d).map(t => `<span style="left:${(100 * t / dur).toFixed(3)}%"></span>`).join('');
  }
  function syncViewer() {
    const v = V.vid, dur = v.duration || 0, t = v.currentTime || 0;
    const p = dur ? t / dur : 0;
    V.fill.style.width = (p * 100) + '%';
    V.head.style.left = `calc(${(p * 100).toFixed(3)}% - 1px)`;
    V.time.textContent = fmtT(t) + ' / ' + fmtT(dur);
    let idx = -1;
    for (let i = 0; i < V.cues.length; i++) if (t >= V.cues[i].s - 0.05 && t < V.cues[i].e + 0.05) { idx = i; break; }
    if (idx !== V.last) {
      V.last = idx;
      $$('li.on', V.tr).forEach(l => l.classList.remove('on'));
      const li = idx >= 0 && V.tr.children[idx];
      if (li) {
        li.classList.add('on');
        const box = V.tr;
        const top = li.offsetTop - box.clientHeight / 2 + li.clientHeight / 2;
        box.scrollTo({top, behavior: reduce ? 'auto' : 'smooth'});
      }
      V.cap.textContent = I18N.lang === 'en' && idx >= 0 ? V.cues[idx].text : '';
    }
  }
  function vLoop() { syncViewer(); V.raf = V.vid.paused ? 0 : requestAnimationFrame(vLoop); }
  let opener = null;
  function openViewer(slug, from) {
    const v = BY[slug];
    if (!v) return;
    opener = from || document.activeElement;
    $$('#grid .card.playing').forEach(c => playPrev(c, false));
    pauseAna();
    V.slug = slug;
    V.vid.dataset.slug = slug;
    V.vid.poster = A + 'poster/' + slug + '.jpg';
    V.vid.src = A + 'video/' + slug + '.mp4';
    V.vid.muted = false;
    V.bar.src = A + 'img/' + slug + '_barcode.png';
    V.cues = []; V.last = null; V.tr.innerHTML = ''; V.tr.scrollTop = 0; V.cap.textContent = '';
    V.big.classList.remove('hide');
    V.play.classList.remove('on');
    fillViewerText();
    const vi = VIDEOS.findIndex(x => x.slug === slug);
    $('#vIdx').textContent = String(vi + 1).padStart(2, '0') + ' / ' + String(VIDEOS.length).padStart(2, '0');
    drawCutTicks();
    fillTranscript();
    V.el.classList.add('open');
    V.el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    $('.viewer-close').focus({preventScroll: true});
    const p = V.vid.play();
    if (p) p.catch(() => { V.big.classList.remove('hide'); });
  }
  function closeViewer() {
    if (!V.el.classList.contains('open')) return;
    V.vid.pause();
    V.el.classList.remove('open');
    V.el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
    setTimeout(() => { if (!V.el.classList.contains('open')) { V.vid.removeAttribute('src'); V.vid.load(); } }, 400);
    if (opener && opener.focus) opener.focus({preventScroll: true});
    resumeAna();
  }
  function stepViewer(d, btn) {
    const i = VIDEOS.findIndex(x => x.slug === V.slug);
    const n = VIDEOS[(i + d + VIDEOS.length) % VIDEOS.length];
    openViewer(n.slug, opener);
    if (btn) btn.focus({preventScroll: true});
  }
  $('#vPrev').addEventListener('click', e => stepViewer(-1, e.currentTarget));
  $('#vNext').addEventListener('click', e => stepViewer(1, e.currentTarget));
  function togglePlay() { V.vid.paused ? V.vid.play() : V.vid.pause(); }
  V.vid.addEventListener('play', () => { V.big.classList.add('hide'); V.play.classList.add('on'); if (!V.raf) V.raf = requestAnimationFrame(vLoop); });
  V.vid.addEventListener('pause', () => { V.play.classList.remove('on'); syncViewer(); });
  V.vid.addEventListener('ended', () => { V.big.classList.remove('hide'); });
  V.vid.addEventListener('loadedmetadata', () => { drawCutTicks(); syncViewer(); });
  V.vid.addEventListener('timeupdate', () => { if (V.vid.paused) syncViewer(); });
  V.vid.addEventListener('click', togglePlay);
  V.big.addEventListener('click', () => V.vid.play());
  V.play.addEventListener('click', togglePlay);
  $$('[data-close]', V.el).forEach(b => b.addEventListener('click', closeViewer));
  V.tr.addEventListener('click', e => {
    const li = e.target.closest('li[data-i]');
    if (!li) return;
    V.vid.currentTime = V.cues[+li.dataset.i].s + 0.02;
    if (V.vid.paused) V.vid.play();
  });
  (function scrubbing() {
    let drag = false;
    const seek = e => {
      const b = V.scrub.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width));
      if (V.vid.duration) V.vid.currentTime = p * V.vid.duration;
      syncViewer();
    };
    V.scrub.addEventListener('pointerdown', e => { drag = true; V.scrub.setPointerCapture(e.pointerId); seek(e); });
    V.scrub.addEventListener('pointermove', e => drag && seek(e));
    V.scrub.addEventListener('pointerup', () => { drag = false; });
    V.scrub.addEventListener('pointercancel', () => { drag = false; });
  })();
  document.addEventListener('keydown', e => {
    if (!V.el.classList.contains('open')) return;
    if (e.key === 'Escape') closeViewer();
    else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); togglePlay(); }
    else if (e.key === 'ArrowRight' && e.shiftKey) stepViewer(1);
    else if (e.key === 'ArrowLeft' && e.shiftKey) stepViewer(-1);
    else if (e.key === 'ArrowRight') V.vid.currentTime += 3;
    else if (e.key === 'ArrowLeft') V.vid.currentTime -= 3;
    else if (e.key === 'Tab') {
      const f = $$('button, [href], li[data-i], [tabindex]:not([tabindex="-1"])', V.el).filter(x => x.offsetParent);
      if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- anatomía ---------- */
  const AN = {svg: $('#anaSvg'), vid: $('#anaVideo'), tip: $('#anaTip'), labels: $('#anaLabels'), axis: $('#anaAxis'),
    kpis: $('#anaKpis'), tabs: $('#anaTabs'), sound: $('#anaSound'), slug: null, dur: 40, raf: 0, inView: false, head: null, hover: null};
  const TR = {cuts: [6, 50], motion: [72, 132], voice: [152, 236], face: [258, 284], color: [298, 330]};
  function el(tag, at, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in at) n.setAttribute(k, at[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function series(x, dflt) {
    const a = arr(x).map(val);
    return {a, dt: step(x, dflt)};
  }
  function areaPath(a, dt, dur, y0, y1, mirror) {
    if (!a.length) return '';
    const mx = Math.max(...a, 1e-6);
    const n = a.length;
    const X = i => Math.min(1000, (i * dt / dur) * 1000);
    if (mirror) {
      const mid = (y0 + y1) / 2, h = (y1 - y0) / 2;
      let top = '', bot = '';
      for (let i = 0; i < n; i++) {
        const v = Math.pow(a[i] / mx, 0.8) * h;
        top += (i ? 'L' : 'M') + X(i).toFixed(2) + ' ' + (mid - v).toFixed(2);
        bot = 'L' + X(i).toFixed(2) + ' ' + (mid + v).toFixed(2) + bot;
      }
      return top + bot + 'Z';
    }
    let p = 'M0 ' + y1;
    for (let i = 0; i < n; i++) p += 'L' + X(i).toFixed(2) + ' ' + (y1 - (a[i] / mx) * (y1 - y0)).toFixed(2);
    return p + 'L' + X(n - 1).toFixed(2) + ' ' + y1 + 'Z';
  }
  function renderTabs() {
    AN.tabs.innerHTML = VIDEOS.map(v => `<button type="button" role="tab" data-slug="${v.slug}" aria-selected="${v.slug === AN.slug}"><img src="${A}poster/${v.slug}_mini.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='${A}poster/${v.slug}.jpg'">${esc(L(PF.cats[v.cat]))}</button>`).join('');
  }
  function renderAnaKpis() {
    const s = AN.slug, d = DATA[s];
    const rows = [
      [T('firstCut'), d && d.first_cut_s, 1, 's'],
      [T('cpm'), d && d.cuts_per_min, 0, ''],
      [T('avgShot'), d && d.avg_shot_s, 1, 's'],
      [T('faceOn'), facePct(d), 0, '%'],
      [T('wpm'), stat('wpm', s), 0, ''],
      [T('loud'), lufsOf(d), 1, 'LUFS']
    ];
    AN.kpis.innerHTML = rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${num(r[1], r[2])}${r[3] ? `<small>${r[3]}</small>` : ''}</dd></div>`).join('');
  }
  function renderLabels() {
    const d = DATA[AN.slug];
    const H = 330;
    const lab = [
      ['cuts', T('cuts'), d ? cutsOf(d).length : ''],
      ['motion', T('motion'), 'Δ px'],
      ['voice', T('voice'), 'RMS'],
      ['face', T('face'), 'YuNet'],
      ['color', T('color'), 'μ RGB']
    ];
    AN.labels.innerHTML = lab.map(([k, t, b]) => `<span style="top:${(100 * (TR[k][0] + TR[k][1]) / 2 / H).toFixed(2)}%;--t:${(100 * TR[k][0] / H).toFixed(2)}%">${esc(t)}<b>${esc(b)}</b></span>`).join('');
  }
  function renderAxis() {
    const dur = AN.dur;
    const stepS = dur > 50 ? 10 : 5;
    let h = '';
    for (let t = 0; t <= dur + 0.01; t += stepS) h += `<span style="left:${(100 * t / dur).toFixed(2)}%">${t}s</span>`;
    AN.axis.innerHTML = h;
  }
  function renderChart() {
    const s = AN.slug, d = DATA[s], svg = AN.svg;
    svg.innerHTML = '';
    AN.dur = durOf(d, s);
    const dur = AN.dur;
    const defs = el('defs', {}, svg);
    const g1 = el('linearGradient', {id: 'gMot', x1: 0, x2: 0, y1: 0, y2: 1}, defs);
    el('stop', {offset: 0, 'stop-color': '#B9A6FF', 'stop-opacity': .75}, g1);
    el('stop', {offset: 1, 'stop-color': '#B9A6FF', 'stop-opacity': .04}, g1);
    const g2 = el('linearGradient', {id: 'gVoz', x1: 0, x2: 1, y1: 0, y2: 0}, defs);
    el('stop', {offset: 0, 'stop-color': '#F7B9CF'}, g2);
    el('stop', {offset: .6, 'stop-color': '#F2A7C3'}, g2);
    el('stop', {offset: 1, 'stop-color': '#C9B2FF'}, g2);
    for (const k in TR) el('line', {x1: 0, x2: 1000, y1: TR[k][1] + 3, y2: TR[k][1] + 3, stroke: 'rgba(246,239,234,.07)', 'vector-effect': 'non-scaling-stroke'}, svg);
    if (!d) return;
    const cuts = cutsOf(d);
    const gc = el('g', {}, svg);
    cuts.forEach((t, i) => el('line', {x1: 1000 * t / dur, x2: 1000 * t / dur, y1: TR.cuts[0] + (i % 2 ? 10 : 0), y2: TR.cuts[1], stroke: '#7FE3FF', 'stroke-width': 1.4, 'stroke-opacity': .85, 'vector-effect': 'non-scaling-stroke'}, gc));
    const m = series(d.motion, 0.2);
    el('path', {d: areaPath(m.a, m.dt, dur, TR.motion[0], TR.motion[1]), fill: 'url(#gMot)'}, svg);
    const vz = series(d.voice_env || d.voice, 0.1);
    el('path', {d: areaPath(vz.a, vz.dt, dur, TR.voice[0], TR.voice[1], true), fill: 'url(#gVoz)', 'fill-opacity': .72}, svg);
    const f = series(d.face_timeline || d.face, 0.2);
    const gf = el('g', {}, svg);
    let st = -1;
    for (let i = 0; i <= f.a.length; i++) {
      const on = i < f.a.length && f.a[i] > 0.5;
      if (on && st < 0) st = i;
      if (!on && st >= 0) {
        el('rect', {x: 1000 * st * f.dt / dur, y: TR.face[0], width: Math.max(1, 1000 * (i - st) * f.dt / dur), height: TR.face[1] - TR.face[0], rx: 3, fill: '#EAC98F', 'fill-opacity': .82}, gf);
        st = -1;
      }
    }
    el('image', {href: A + 'img/' + s + '_barcode.png', x: 0, y: TR.color[0], width: 1000, height: TR.color[1] - TR.color[0], preserveAspectRatio: 'none'}, svg);
    AN.hover = el('line', {x1: 0, x2: 0, y1: 0, y2: 330, stroke: 'rgba(246,239,234,.35)', 'stroke-dasharray': '3 4', 'vector-effect': 'non-scaling-stroke', opacity: 0}, svg);
    AN.head = el('line', {x1: 0, x2: 0, y1: 0, y2: 330, stroke: '#F6EFEA', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke'}, svg);
    AN.series = {m, vz, f, cuts};
  }
  function selectAna(slug, autoplay) {
    AN.slug = slug;
    $$('button', AN.tabs).forEach(b => b.setAttribute('aria-selected', b.dataset.slug === slug));
    AN.vid.poster = A + 'poster/' + slug + '.jpg';
    AN.vid.src = A + 'video/' + slug + '.mp4';
    renderAnaKpis(); renderLabels(); renderChart(); renderAxis();
    if (autoplay !== false && AN.inView) AN.vid.play().catch(() => {});
  }
  function anaLoop() {
    AN.raf = 0;
    if (AN.head && AN.vid.duration) {
      const x = 1000 * AN.vid.currentTime / (AN.dur || AN.vid.duration);
      AN.head.setAttribute('x1', x); AN.head.setAttribute('x2', x);
    }
    if (!AN.vid.paused && AN.inView) AN.raf = requestAnimationFrame(anaLoop);
  }
  AN.vid.addEventListener('play', () => { if (!AN.raf) AN.raf = requestAnimationFrame(anaLoop); });
  AN.vid.addEventListener('seeked', anaLoop);
  AN.vid.addEventListener('loadedmetadata', () => {
    if (!DATA[AN.slug] || !(DATA[AN.slug].duration_s || DATA[AN.slug].duration)) { AN.dur = AN.vid.duration; renderChart(); renderAxis(); }
  });
  AN.tabs.addEventListener('click', e => { const b = e.target.closest('button[data-slug]'); if (b) selectAna(b.dataset.slug); });
  AN.sound.addEventListener('click', () => {
    AN.vid.muted = !AN.vid.muted;
    AN.sound.classList.toggle('on', !AN.vid.muted);
    if (AN.vid.paused) AN.vid.play().catch(() => {});
  });
  function svgT(e) {
    const b = AN.svg.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width));
    return {p, t: p * AN.dur, b};
  }
  function tipFor(t) {
    const S = AN.series || {};
    const shot = S.cuts ? S.cuts.filter(c => c <= t).length + 1 : null;
    const fv = S.f && S.f.a.length ? S.f.a[Math.min(S.f.a.length - 1, Math.floor(t / S.f.dt))] > 0.5 : null;
    let s = t.toFixed(1) + ' s';
    if (shot) s += ` · #${shot}`;
    if (fv != null) s += fv ? ` · ${T('face')} ✓` : '';
    return s;
  }
  (function anaPointer() {
    let drag = false;
    const show = e => {
      const {p, t, b} = svgT(e);
      AN.tip.textContent = tipFor(t);
      const cb = AN.svg.parentNode.getBoundingClientRect();
      const hw = AN.tip.offsetWidth / 2;
      AN.tip.style.left = Math.min(Math.max(b.left - cb.left + p * b.width, hw), cb.width - hw) + 'px';
      AN.tip.style.opacity = 1;
      if (AN.hover) { AN.hover.setAttribute('x1', p * 1000); AN.hover.setAttribute('x2', p * 1000); AN.hover.setAttribute('opacity', 1); }
      if (drag) { AN.vid.currentTime = t; anaLoop(); }
    };
    AN.svg.addEventListener('pointermove', show);
    AN.svg.addEventListener('pointerleave', () => { AN.tip.style.opacity = 0; if (AN.hover) AN.hover.setAttribute('opacity', 0); drag = false; });
    AN.svg.addEventListener('pointerdown', e => {
      drag = e.pointerType === 'mouse';
      const {t} = svgT(e);
      AN.vid.currentTime = t;
      if (AN.vid.paused) AN.vid.play().catch(() => {});
      show(e);
    });
    addEventListener('pointerup', () => { drag = false; });
  })();
  function pauseAna() { AN.vid.pause(); }
  function resumeAna() { if (AN.inView) AN.vid.play().catch(() => {}); }
  new IntersectionObserver(es => {
    AN.inView = es[0].isIntersecting;
    if (AN.inView && !V.el.classList.contains('open')) AN.vid.play().catch(() => {}); else AN.vid.pause();
  }, {threshold: .25}).observe($('#anatomy .ana-grid'));

  /* ---------- sobre mí: retrato y código ---------- */
  function code() {
    const en = I18N.lang === 'en';
    const k = s => `<span class="k">${s}</span>`, q = s => `<span class="s">"${s}"</span>`, c = s => `<span class="c"># ${s}</span>`,
      f = s => `<span class="f">${s}</span>`, p = s => `<span class="p">${s}</span>`;
    const lines = en ? [
      c('creator.py — n = 1'),
      `${k('from')} tec ${k('import')} ${f('DataScience')}, ${f('Mathematics')}`,
      '',
      `mafer = ${f('Creator')}(`,
      `    name=${q('Mafer Montoya')},`,
      `    studies=${q('Data Science & Mathematics @ Tec de Monterrey')},`,
      `    niche=[${q('apps')}, ${q('AI')}, ${q('smartphones')}, ${q('fintech')}],`,
      `    language=${q('es-MX')},`,
      `    superpower=${q('explaining tech without the jargon')},`,
      `)`,
      '',
      `mafer.${f('make')}(video, hooks=${p('3')}, captions=${p('True')})  ${c('ships tested')}`
    ] : [
      c('creadora.py — n = 1'),
      `${k('from')} tec ${k('import')} ${f('CienciaDeDatos')}, ${f('Matematicas')}`,
      '',
      `mafer = ${f('Creadora')}(`,
      `    nombre=${q('Mafer Montoya')},`,
      `    estudia=${q('Ciencia de Datos y Matemáticas @ Tec de Monterrey')},`,
      `    nicho=[${q('apps')}, ${q('IA')}, ${q('smartphones')}, ${q('fintech')}],`,
      `    idioma=${q('es-MX')},`,
      `    superpoder=${q('explicar tecnología sin tecnicismos')},`,
      `)`,
      '',
      `mafer.${f('crear')}(video, ganchos=${p('3')}, subtitulos=${p('True')})  ${c('probado antes de grabar')}`
    ];
    $('#codeBlock').innerHTML = lines.join('\n');
  }
  (function portrait() {
    const v = $('#portraitLoop');
    if (!v) return;
    new IntersectionObserver(es => {
      if (es[0].isIntersecting) {
        if (!v.src) v.src = A + 'img/portrait_loop.mp4';
        if (!reduce) v.play().catch(() => {});
      } else v.pause();
    }, {threshold: .2}).observe(v);
  })();

  /* ---------- hero reel ---------- */
  (function reel() {
    const v = $('#heroReel');
    if (!v) return;
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); return; }
    new IntersectionObserver(es => { es[0].isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe(v);
  })();

  /* ---------- nav, progreso, aparición ---------- */
  (function chrome() {
    const nav = $('#nav'), bar = $('.progress span');
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      nav.classList.toggle('scrolled', y > 30);
      if (bar) bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
    onScroll();
    const links = $$('.nav-links a[href^="#"]');
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const a = map.get(e.target.id);
      links.forEach(l => l.classList.remove('on'));
      if (a) a.classList.add('on');
    }), {rootMargin: '-45% 0px -50% 0px'});
    $$('section[id]').forEach(s => io.observe(s));
    const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), {threshold: .12, rootMargin: '0px 0px -6% 0px'});
    $$('.reveal').forEach(r => reduce ? r.classList.add('in') : rv.observe(r));
    const co = $('#coords');
    if (co && fine) {
      addEventListener('pointermove', e => {
        co.textContent = `(x, y) = (${(e.clientX / innerWidth).toFixed(3)}, ${(1 - e.clientY / innerHeight).toFixed(3)})`;
        co.classList.add('on');
      }, {passive: true});
      document.addEventListener('pointerleave', () => co.classList.remove('on'));
    }
    const yr = $('#year');
    if (yr) yr.textContent = new Date().getFullYear();
  })();

  /* ---------- correo ---------- */
  (function mail() {
    const b = $('#copyMail');
    if (!b) return;
    b.addEventListener('click', async () => {
      const txt = PF.email;
      let ok = false;
      try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand('copy'); } catch (e2) {}
        ta.remove();
      }
      if (!ok) return;
      const sp = $('span', b);
      sp.textContent = T('copied');
      b.classList.add('copied');
      clearTimeout(b._t);
      b._t = setTimeout(() => { b.classList.remove('copied'); sp.innerHTML = I18N.text('ct.copy'); }, 1800);
    });
    const ml = $('#mailLink');
    const subj = () => ml.href = `mailto:${PF.email}?subject=${encodeURIComponent(I18N.lang === 'en' ? 'UGC collaboration' : 'Colaboración UGC')}`;
    subj();
    I18N.onChange(subj);
  })();

  /* ---------- idioma ---------- */
  I18N.onChange(() => {
    renderFilters(); renderCards();
    renderTabs(); if (AN.slug) { renderAnaKpis(); renderLabels(); }
    code();
    if (V.el.classList.contains('open')) { fillViewerText(); fillTranscript(); }
    AN.sound.setAttribute('aria-label', T('sound'));
  });

  /* ---------- arranque ---------- */
  I18N.apply(false);
  AN.slug = PF.featured;
  renderTabs();
  load().then(() => {
    heroStats();
    renderFilters(); renderCards();
    renderTabs();
    selectAna(AN.slug, false);
    code();
  });
  code();
  renderFilters(); renderCards();
})();
