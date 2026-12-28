(function () {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const PF = window.PF;
  const T = k => I18N.t(k);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nav */
  const nav = $('#nav');
  const hero = $('.hero');
  function navState() { nav.classList.toggle('solid', scrollY > hero.offsetHeight - 80); }
  addEventListener('scroll', navState, {passive: true});
  addEventListener('resize', navState);
  const menuBtn = $('#menuBtn');
  function setMenu(open) { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); }
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $('#navLinks').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !nav.contains(e.target)) setMenu(false); });
  navState();

  /* aparecer al hacer scroll */
  const io = 'IntersectionObserver' in window && !reduced
    ? new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), {rootMargin: '0px 0px -8% 0px'})
    : null;
  function watch(el) { io ? io.observe(el) : el.classList.add('in'); }
  document.querySelectorAll('.reveal').forEach(watch);

  /* tarjetas */
  const bySlug = Object.fromEntries(PF.videos.map(v => [v.slug, v]));
  let filter = 'all';
  function list() {
    const l = PF.videos.slice();
    if (PF.showDemoRepeats) PF.repeats.forEach(s => bySlug[s] && l.push(bySlug[s]));
    return filter === 'all' ? l : l.filter(v => v.group === filter);
  }
  const grid = $('#grid');
  function renderCards() {
    grid.innerHTML = list().map((v, i) => `
      <li class="card" style="transition-delay:${(i % 3) * 70}ms">
        <button type="button" data-slug="${v.slug}" aria-label="${T('watch')}: ${I18N.pick(v.title)}">
          <div class="cover">
            <img src="assets/poster/${v.slug}_mini.jpg" alt="" width="720" height="1280" loading="lazy" decoding="async">
            <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg></span>
          </div>
          <p class="card-cat">${I18N.pick(PF.cats[v.cat])}</p>
          <h3 class="card-title">${I18N.pick(v.short || v.title)}</h3>
        </button>
      </li>`).join('') + `
      <li class="card card-cta" style="transition-delay:${(list().length % 3) * 70}ms">
        <a href="#contact">
          <div class="cta-box">
            <span class="cta-plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>
            <p class="cta-k">${T('ctaK')}</p>
            <p class="cta-t">${T('ctaT')}</p>
            <span class="cta-go">${T('ctaGo')}</span>
          </div>
        </a>
      </li>`;
    grid.querySelectorAll('.card').forEach(watch);
  }
  const tabs = $('#tabs');
  tabs.addEventListener('click', e => {
    const b = e.target.closest('button[data-f]');
    if (!b || b.dataset.f === filter) return;
    filter = b.dataset.f;
    tabs.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    renderCards();
  });
  grid.addEventListener('click', e => {
    const b = e.target.closest('button[data-slug]');
    if (b) openViewer(b.dataset.slug, b);
  });

  /* visor */
  const V = {el: $('#viewer'), vid: $('#vPlayer'), slug: null, from: null, cues: [], cache: {}};
  function parseVTT(txt) {
    const out = [];
    const ts = s => { const p = s.trim().split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
    txt.replace(/\r/g, '').split('\n\n').forEach(b => {
      const lines = b.split('\n');
      const i = lines.findIndex(l => l.includes('-->'));
      if (i < 0) return;
      const [a, rest] = lines[i].split('-->');
      out.push({a: ts(a), z: ts(rest.trim().split(/\s+/)[0]), t: lines.slice(i + 1).join(' ')});
    });
    return out;
  }
  async function loadCues(slug) {
    if (I18N.lang !== 'en') return [];
    if (!V.cache[slug]) {
      V.cache[slug] = fetch(`assets/captions/${slug}.en.vtt`).then(r => r.ok ? r.text() : '').then(parseVTT).catch(() => []);
    }
    return V.cache[slug];
  }
  const cap = $('#vCap');
  V.vid.addEventListener('timeupdate', () => {
    const t = V.vid.currentTime;
    const c = V.cues.find(c => t >= c.a && t < c.z);
    const txt = c ? c.t : '';
    if (cap.textContent !== txt) cap.textContent = txt;
  });
  function fillInfo() {
    const v = bySlug[V.slug];
    if (!v) return;
    $('#vCat').textContent = I18N.pick(PF.cats[v.cat]);
    $('#vTitle').textContent = I18N.pick(v.title);
    $('#vSum').textContent = I18N.pick(v.sum);
  }
  async function openViewer(slug, from) {
    V.slug = slug; V.from = from || null;
    fillInfo();
    cap.textContent = '';
    V.vid.src = `assets/video/${slug}.mp4`;
    AN.vid.pause();
    V.el.classList.add('open');
    V.el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    $('.viewer-close').focus({preventScroll: true});
    V.vid.play().catch(() => {});
    V.cues = [];
    const cues = await loadCues(slug);
    if (V.slug === slug) V.cues = cues;
  }
  function closeViewer() {
    if (!V.el.classList.contains('open')) return;
    V.vid.pause();
    V.vid.removeAttribute('src');
    V.vid.load();
    V.el.classList.remove('open');
    V.el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    if (V.from) V.from.focus({preventScroll: true});
    V.slug = null;
    if (canPlay() && AN.data) AN.vid.play().catch(() => {});
  }
  V.el.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeViewer(); });
  addEventListener('keydown', e => {
    if (!V.el.classList.contains('open')) return;
    if (e.key === 'Escape') closeViewer();
    if (e.key === 'Tab') {
      const f = Array.from(V.el.querySelectorAll('button, video'));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* análisis */
  const AN = {
    sec: $('#analysis'), grid: $('.ana-grid'), pick: $('#anaPick'), vid: $('#anaVideo'), sound: $('#anaSound'),
    kpis: $('#anaKpis'), tl: $('#anaTl'), hit: $('#anaHit'), head: $('#anaHead'), hov: $('#anaHov'), tip: $('#anaTip'),
    strip: $('#anaStrip'), axis: $('#anaAxis'), stats: $$('#anaStats [data-k]'), faceRow: $('#anaTl [data-k="face"]'),
    data: null, slug: PF.featured || PF.videos[0].slug, img: null, inView: false, raf: 0, loading: null, drag: false
  };
  const cur = () => AN.data && AN.data.videos[AN.slug];
  const fix = (x, d) => Number(x).toFixed(d);
  const canPlay = () => AN.inView && !reduced && !V.el.classList.contains('open');

  function loadAna() {
    if (!AN.loading) {
      AN.loading = fetch('assets/anatomia/anatomia.json').then(r => r.json()).then(j => {
        AN.data = j;
        if (!j.videos[AN.slug]) AN.slug = Object.keys(j.videos)[0];
        renderPick(); renderAll(); selectAna(AN.slug);
      }).catch(() => { AN.loading = null; });
    }
    return AN.loading;
  }
  function renderPick() {
    if (!AN.data) return;
    AN.pick.innerHTML = ['tech', 'beauty'].map(g => `<span class="ana-gl">${I18N.text('tab.' + g)}</span><div class="ana-grp">` +
      PF.videos.filter(v => v.group === g && AN.data.videos[v.slug]).map(v =>
        `<button type="button" data-slug="${v.slug}" aria-pressed="${v.slug === AN.slug}">${I18N.pick(v.tag || v.short || v.title)}</button>`
      ).join('') + '</div>').join('');
  }
  function statVals() {
    const m = AN.data.meta, vs = Object.values(AN.data.videos);
    const dur = vs.reduce((a, v) => a + v.dur, 0);
    return {videos: m.videos, face_pct: m.face_pct, shot: m.shot, wpm: dur ? vs.reduce((a, v) => a + v.wpm * v.dur, 0) / dur : 0};
  }
  function renderAll() {
    if (!AN.data) return;
    const vals = statVals();
    AN.stats.forEach(el => {
      const v = vals[el.dataset.k];
      if (v == null) return;
      el.dataset.v = v;
      if (!AN.counting) el.textContent = fix(v, +el.dataset.d);
    });
  }
  function countStats() {
    if (reduced) return;
    const t0 = performance.now(), D = 1400;
    AN.stats.forEach(el => { if (!el.dataset.v) el.dataset.v = parseFloat(el.textContent) || 0; el.textContent = fix(0, +el.dataset.d); });
    AN.counting = true;
    const step = now => {
      const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3);
      AN.stats.forEach(el => { el.textContent = fix(+el.dataset.v * e, +el.dataset.d); });
      if (p < 1) requestAnimationFrame(step); else AN.counting = false;
    };
    requestAnimationFrame(step);
  }
  function renderKpis(animate) {
    const d = cur();
    if (!d) return;
    const rows = [[d.face_pct, 0, '%', 'kFace'], [d.shot, 1, 's', 'kShot'], [d.first, 1, 's', 'kFirst'], [d.wpm, 0, '', 'kWpm']];
    const go = animate && !reduced;
    AN.kpis.innerHTML = rows.map(([v, dec, u, k]) =>
      `<div><dt>${T(k)}</dt><dd><span data-v="${v == null ? '' : v}" data-d="${dec}">${v == null ? '–' : fix(go ? 0 : v, dec)}</span>${u && v != null ? `<small>${u}</small>` : ''}</dd></div>`).join('');
    if (!go) return;
    const els = Array.from(AN.kpis.querySelectorAll('[data-v]')).filter(n => n.dataset.v !== '');
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - p, 3);
      els.forEach(n => { n.textContent = fix(n.dataset.v * e, +n.dataset.d); });
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function areaPath(a, dt, dur, mirror) {
    const n = a.length, every = Math.max(1, Math.ceil(n / 500));
    const pts = [];
    for (let i = 0; i < n; i += every) {
      let v = 0;
      for (let j = i; j < Math.min(n, i + every); j++) v = Math.max(v, a[j]);
      pts.push([Math.min(1000, 1000 * (i + every / 2) * dt / dur), v / 99]);
    }
    if (mirror) {
      const top = pts.map(([x, v], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${(20 - Math.pow(v, .8) * 19).toFixed(1)}`).join('');
      const bot = pts.slice().reverse().map(([x, v]) => `L${x.toFixed(1)} ${(20 + Math.pow(v, .8) * 19).toFixed(1)}`).join('');
      return top + bot + 'Z';
    }
    const sm = pts.map((p, i) => [p[0], ((pts[i - 1] || p)[1] + 2 * p[1] + (pts[i + 1] || p)[1]) / 4]);
    return 'M0 40' + sm.map(([x, v]) => `L${x.toFixed(1)} ${(40 - v * 37).toFixed(1)}`).join('') + `L${sm[sm.length - 1][0].toFixed(1)} 40Z`;
  }
  function voiceBars(a, dt, dur) {
    const n = Math.round(Math.min(150, Math.max(70, (AN.axis.clientWidth || 560) / 4))), w = 1000 / n, per = dur / dt / n;
    let h = '';
    for (let k = 0; k < n; k++) {
      const i0 = Math.floor(k * per), i1 = Math.max(i0 + 1, Math.floor((k + 1) * per));
      let sum = 0, c = 0;
      for (let i = i0; i < Math.min(a.length, i1); i++) { sum += a[i]; c++; }
      const v = c ? sum / c / 99 : 0, hh = Math.max(1.2, Math.pow(v, 1.15) * 30);
      h += `<rect x="${(k * w + w * .2).toFixed(1)}" y="${(20 - hh / 2).toFixed(1)}" width="${(w * .6).toFixed(2)}" height="${hh.toFixed(1)}"/>`;
    }
    return `<g class="ana-v">${h}</g>`;
  }
  function renderTracks() {
    const d = cur(), dur = d.dur, X = t => (1000 * t / dur).toFixed(1);
    $('#anaFace').innerHTML = '<rect class="ana-f-bg" x="0" y="3" width="1000" height="4"/>' +
      d.face.map(([a, b]) => `<rect class="ana-f-on" x="${X(a)}" y="0" width="${Math.max(2.5, 1000 * (b - a) / dur).toFixed(1)}" height="10"/>`).join('');
    $('#anaCuts').innerHTML = d.cuts.map(t => `<line class="ana-c" x1="${X(t)}" x2="${X(t)}" y1="0" y2="10" vector-effect="non-scaling-stroke"/>`).join('');
    $('#anaVoice').innerHTML = voiceBars(d.voice, AN.data.meta.step.voice, dur);
    $('#anaMotion').innerHTML = `<path class="ana-m" d="${areaPath(d.motion, AN.data.meta.step.motion, dur, false)}"/>`;
  }
  function renderAxis() {
    const d = cur();
    if (!d) return;
    const w = AN.axis.clientWidth || 600;
    const st = w / d.dur * 10 < 36 ? 20 : 10;
    let h = '';
    for (let t = 0; t <= d.dur - 2; t += st) h += `<span style="left:${fix(100 * t / d.dur, 2)}%">${t}s</span>`;
    AN.axis.innerHTML = h;
  }
  function drawStrip() {
    const c = AN.strip, d = cur(), img = AN.img;
    if (!d || !img || !img.complete || !img.naturalWidth || img.dataset.slug !== AN.slug) return;
    const w = c.clientWidth, h = c.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (!w || !h) return;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    const [tw, th] = AN.data.meta.thumb;
    const n = Math.max(1, Math.round(w / (h * 9 / 16)));
    const sw = w / n, gap = 2;
    for (let i = 0; i < n; i++) {
      const k = Math.min(d.strip - 1, Math.round((i + .5) * d.dur / n));
      const ar = (sw - gap) / h;
      let sx = k * tw, sy = 0, sW = tw, sH = th;
      if (ar > tw / th) { sH = tw / ar; sy = (th - sH) / 2; } else { sW = th * ar; sx += (tw - sW) / 2; }
      ctx.drawImage(img, sx, sy, sW, sH, Math.round(i * sw * dpr), 0, Math.round((sw - gap) * dpr), c.height);
    }
  }
  function tickAna() {
    AN.raf = 0;
    const d = cur();
    if (!d) return;
    const t = AN.vid.currentTime || 0;
    const p = fix(Math.min(1, t / d.dur), 5);
    AN.head.style.left = 100 * p + '%';
    AN.tl.style.setProperty('--p', p);
    AN.faceRow.classList.toggle('is-on', d.face.some(([a, b]) => t >= a && t < b));
    if (!AN.vid.paused) AN.raf = requestAnimationFrame(tickAna);
  }
  function selectAna(slug) {
    AN.slug = slug;
    AN.pick.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.slug === slug)));
    AN.vid.poster = `assets/poster/${slug}_mini.jpg`;
    AN.vid.src = `assets/video/${slug}.mp4`;
    renderKpis(true); renderTracks(); renderAxis();
    const c = AN.strip;
    c.getContext('2d').clearRect(0, 0, c.width, c.height);
    AN.img = new Image();
    AN.img.dataset.slug = slug;
    AN.img.onload = drawStrip;
    AN.img.src = `assets/anatomia/${slug}.jpg`;
    AN.tl.classList.remove('wipe'); void AN.tl.offsetWidth; AN.tl.classList.add('wipe');
    tickAna();
    if (canPlay()) AN.vid.play().catch(() => {});
  }
  function soundLabel() {
    const on = !AN.vid.muted;
    AN.sound.setAttribute('aria-pressed', String(on));
    AN.sound.setAttribute('aria-label', T(on ? 'soundOff' : 'soundOn'));
  }
  AN.pick.addEventListener('click', e => {
    const b = e.target.closest('button[data-slug]');
    if (b && b.dataset.slug !== AN.slug) selectAna(b.dataset.slug);
  });
  AN.sound.addEventListener('click', () => {
    AN.vid.muted = !AN.vid.muted;
    soundLabel();
    if (AN.vid.paused) AN.vid.play().catch(() => {});
  });
  AN.vid.addEventListener('click', () => { AN.vid.paused ? AN.vid.play().catch(() => {}) : AN.vid.pause(); });
  AN.vid.addEventListener('play', () => { if (!AN.raf) AN.raf = requestAnimationFrame(tickAna); });
  AN.vid.addEventListener('seeked', tickAna);
  function tipAt(e) {
    const d = cur(), b = AN.hit.getBoundingClientRect();
    if (!d || !b.width) return null;
    const p = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), t = p * d.dur;
    const on = d.face.some(([a, z]) => t >= a && t < z);
    AN.tip.textContent = `${fix(t, 1)} s · ${T('shot')} ${d.cuts.filter(c => c <= t).length + 1}${on ? ' · ' + T('onCam') : ''}`;
    const hw = AN.tip.offsetWidth / 2;
    AN.tip.style.left = Math.min(Math.max(p * b.width, hw), b.width - hw) + 'px';
    AN.hov.style.left = fix(100 * p, 3) + '%';
    AN.hit.classList.add('hover');
    return t;
  }
  function seekAna(t) {
    if (t == null) return;
    AN.vid.currentTime = t;
    if (AN.vid.paused && !V.el.classList.contains('open')) AN.vid.play().catch(() => {});
    tickAna();
  }
  AN.hit.addEventListener('pointermove', e => { const t = tipAt(e); if (AN.drag) seekAna(t); });
  AN.hit.addEventListener('pointerleave', () => { if (!AN.touch) AN.hit.classList.remove('hover'); AN.drag = false; });
  AN.hit.addEventListener('pointerdown', e => {
    AN.drag = e.pointerType === 'mouse';
    AN.touch = e.pointerType !== 'mouse';
    seekAna(tipAt(e));
    clearTimeout(AN.tipT);
    if (AN.touch) AN.tipT = setTimeout(() => { AN.hit.classList.remove('hover'); AN.touch = false; }, 1600);
  });
  addEventListener('pointerup', () => { AN.drag = false; });
  if ('ResizeObserver' in window) {
    let rt = 0;
    new ResizeObserver(() => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => { if (cur()) renderTracks(); drawStrip(); renderAxis(); }); }).observe(AN.tl);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { if (es[0].isIntersecting) loadAna(); }, {rootMargin: '900px 0px'}).observe(AN.sec);
    const so = new IntersectionObserver(es => { if (es[0].isIntersecting) { so.disconnect(); countStats(); } }, {threshold: .6});
    so.observe($('#anaStats'));
    new IntersectionObserver(es => {
      AN.inView = es[0].isIntersecting;
      if (canPlay() && AN.data) AN.vid.play().catch(() => {}); else if (!AN.inView) AN.vid.pause();
    }, {threshold: .35}).observe(AN.grid);
  } else loadAna();

  /* correo */
  const copyBtn = $('#copyMail');
  copyBtn.addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(PF.email); ok = true; } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = PF.email; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (e2) {}
      ta.remove();
    }
    if (!ok) { location.href = `mailto:${PF.email}`; return; }
    copyBtn.textContent = T('copied');
    clearTimeout(copyBtn._t);
    copyBtn._t = setTimeout(() => { copyBtn.textContent = I18N.text('ct.copy'); }, 1800);
  });

  $('#year').textContent = new Date().getFullYear();

  I18N.apply(false);
  renderCards();
  soundLabel();
  I18N.onChange(async () => {
    renderCards();
    grid.querySelectorAll('.card').forEach(c => c.classList.add('in'));
    renderPick(); renderAll(); renderKpis(false); soundLabel();
    if (V.slug) {
      fillInfo();
      const slug = V.slug;
      const cues = await loadCues(slug);
      if (V.slug === slug) { V.cues = cues; cap.textContent = ''; }
    }
  });
})();
