(function () {
  const $ = s => document.querySelector(s);
  const PF = window.PF;
  const T = k => I18N.t(k);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nav */
  const nav = $('#nav');
  const hero = $('.hero');
  function navState() { nav.classList.toggle('solid', scrollY > hero.offsetHeight - 80); }
  addEventListener('scroll', navState, {passive: true});
  addEventListener('resize', navState);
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
      </li>`).join('');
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
  I18N.onChange(async () => {
    renderCards();
    grid.querySelectorAll('.card').forEach(c => c.classList.add('in'));
    if (V.slug) {
      fillInfo();
      const slug = V.slug;
      const cues = await loadCues(slug);
      if (V.slug === slug) { V.cues = cues; cap.textContent = ''; }
    }
  });
})();
